// API Configuration
const API_CONFIG = {
    baseURL: 'https://api.openweathermap.org/data/2.5',
    apiKey: 'YOUR_API_KEY_HERE', // Replace with your OpenWeatherMap API key
    units: 'metric'
};

// API Service Object
const WeatherAPI = {
    // Get current weather by city name
    async getCurrentWeather(city) {
        try {
            const response = await fetch(
                `${API_CONFIG.baseURL}/weather?q=${city}&appid=${API_CONFIG.apiKey}&units=${API_CONFIG.units}`
            );
            
            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error('City not found');
                } else if (response.status === 401) {
                    throw new Error('Invalid API key');
                } else {
                    throw new Error('Failed to fetch weather data');
                }
            }
            
            return await response.json();
        } catch (error) {
            throw error;
        }
    },

    // Get 5-day forecast by city name
    async getForecast(city) {
        try {
            const response = await fetch(
                `${API_CONFIG.baseURL}/forecast?q=${city}&appid=${API_CONFIG.apiKey}&units=${API_CONFIG.units}`
            );
            
            if (!response.ok) {
                throw new Error('Failed to fetch forecast data');
            }
            
            const data = await response.json();
            return this.processForecastData(data);
        } catch (error) {
            throw error;
        }
    },

    // Get current weather by coordinates
    async getWeatherByCoords(lat, lon) {
        try {
            const response = await fetch(
                `${API_CONFIG.baseURL}/weather?lat=${lat}&lon=${lon}&appid=${API_CONFIG.apiKey}&units=${API_CONFIG.units}`
            );
            
            if (!response.ok) {
                throw new Error('Failed to fetch weather data');
            }
            
            return await response.json();
        } catch (error) {
            throw error;
        }
    },

    // Get 5-day forecast by coordinates
    async getForecastByCoords(lat, lon) {
        try {
            const response = await fetch(
                `${API_CONFIG.baseURL}/forecast?lat=${lat}&lon=${lon}&appid=${API_CONFIG.apiKey}&units=${API_CONFIG.units}`
            );
            
            if (!response.ok) {
                throw new Error('Failed to fetch forecast data');
            }
            
            const data = await response.json();
            return this.processForecastData(data);
        } catch (error) {
            throw error;
        }
    },

    // Process forecast data to get daily forecasts
    processForecastData(data) {
        const dailyForecasts = {};
        
        data.list.forEach(item => {
            const date = new Date(item.dt * 1000);
            const day = date.toISOString().split('T')[0];
            
            if (!dailyForecasts[day]) {
                dailyForecasts[day] = {
                    date: date,
                    temps: [],
                    icons: [],
                    descriptions: [],
                    humidity: [],
                    windSpeed: []
                };
            }
            
            dailyForecasts[day].temps.push(item.main.temp);
            dailyForecasts[day].icons.push(item.weather[0].icon);
            dailyForecasts[day].descriptions.push(item.weather[0].description);
            dailyForecasts[day].humidity.push(item.main.humidity);
            dailyForecasts[day].windSpeed.push(item.wind.speed);
        });
        
        // Process daily data
        return Object.values(dailyForecasts).slice(0, 5).map(day => ({
            date: day.date,
            temp: Math.round(day.temps.reduce((a, b) => a + b) / day.temps.length),
            tempMin: Math.round(Math.min(...day.temps)),
            tempMax: Math.round(Math.max(...day.temps)),
            icon: day.icons[Math.floor(day.icons.length / 2)],
            description: day.descriptions[0],
            humidity: Math.round(day.humidity.reduce((a, b) => a + b) / day.humidity.length),
            windSpeed: Math.round(day.windSpeed.reduce((a, b) => a + b) / day.windSpeed.length)
        }));
    },

    // Get user's current location
    async getCurrentLocation() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation is not supported by this browser'));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    resolve({
                        lat: position.coords.latitude,
                        lon: position.coords.longitude
                    });
                },
                (error) => {
                    switch (error.code) {
                        case error.PERMISSION_DENIED:
                            reject(new Error('Location access denied by user'));
                            break;
                        case error.POSITION_UNAVAILABLE:
                            reject(new Error('Location information unavailable'));
                            break;
                        case error.TIMEOUT:
                            reject(new Error('Location request timeout'));
                            break;
                        default:
                            reject(new Error('An unknown error occurred'));
                    }
                }
            );
        });
    }
};

// Utility functions
const Utils = {
    // Format date to readable string
    formatDate(date) {
        const options = { weekday: 'long', month: 'short', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    },

    // Format time to 12-hour format
    formatTime(date) {
        return date.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit',
            hour12: true 
        });
    },

    // Convert wind speed from m/s to km/h
    msToKmh(ms) {
        return Math.round(ms * 3.6);
    },

    // Convert meters to kilometers
    metersToKm(meters) {
        return (meters / 1000).toFixed(1);
    },

    // Get weather icon URL
    getWeatherIcon(iconCode) {
        return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    },

    // Capitalize first letter of each word
    capitalizeWords(str) {
        return str.replace(/\w\S*/g, (txt) => 
            txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
        );
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { WeatherAPI, Utils };
}
