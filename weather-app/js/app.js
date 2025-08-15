// Main Application Module
class WeatherApp {
    constructor() {
        this.currentCity = null;
        this.init();
    }

    async init() {
        // Initialize UI
        UI.initTheme();
        UI.initEventListeners({
            onSearch: () => this.handleSearch(),
            onLocation: () => this.handleLocation()
        });

        // Check for API key
        this.checkAPIKey();
        
        // Load saved city if exists
        this.loadSavedCity();
    }

    checkAPIKey() {
        if (API_CONFIG.apiKey === 'YOUR_API_KEY_HERE') {
            const message = 'Please add your OpenWeatherMap API key in js/api.js';
            UI.showError(message);
            console.error(message);
        }
    }

    async handleSearch() {
        const city = UI.getInputValue();
        
        if (!city) {
            UI.showError('Please enter a city name');
            return;
        }

        await this.fetchWeatherData(city);
    }

    async handleLocation() {
        try {
            UI.showLoading();
            const coords = await WeatherAPI.getCurrentLocation();
            const weatherData = await WeatherAPI.getWeatherByCoords(coords.lat, coords.lon);
            const forecastData = await WeatherAPI.getForecastByCoords(coords.lat, coords.lon);
            
            this.displayWeatherData(weatherData, forecastData);
            this.currentCity = weatherData.name;
            UI.setInputValue(weatherData.name);
            this.saveCity(weatherData.name);
            
        } catch (error) {
            UI.showError(error.message);
            console.error('Location error:', error);
        }
    }

    async fetchWeatherData(city) {
        try {
            UI.showLoading();
            
            const [currentWeather, forecastData] = await Promise.all([
                WeatherAPI.getCurrentWeather(city),
                WeatherAPI.getForecast(city)
            ]);
            
            this.displayWeatherData(currentWeather, forecastData);
            this.currentCity = city;
            this.saveCity(city);
            
        } catch (error) {
            UI.showError(error.message);
            console.error('Weather fetch error:', error);
        }
    }

    displayWeatherData(currentWeather, forecastData) {
        UI.updateCurrentWeather(currentWeather);
        UI.updateForecast(forecastData);
        UI.hideLoading();
        UI.showWeatherWithAnimation();
        
        // Update background based on weather
        UI.updateBackground(currentWeather.weather[0].main);
    }

    saveCity(city) {
        localStorage.setItem('lastCity', city);
    }

    loadSavedCity() {
        const savedCity = localStorage.getItem('lastCity');
        if (savedCity && API_CONFIG.apiKey !== 'YOUR_API_KEY_HERE') {
            UI.setInputValue(savedCity);
            this.fetchWeatherData(savedCity);
        }
    }

    // Utility method to refresh weather data
    async refreshWeather() {
        if (this.currentCity) {
            await this.fetchWeatherData(this.currentCity);
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.weatherApp = new WeatherApp();
});

// Handle visibility change to refresh data when tab becomes active
document.addEventListener('visibilitychange', () => {
    if (!document.hidden && window.weatherApp) {
        // Optional: Refresh data when user returns to the tab
        // window.weatherApp.refreshWeather();
    }
});

// Service Worker registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Error handling for unhandled promises
window.addEventListener('unhandledrejection', event => {
    console.error('Unhandled promise rejection:', event.reason);
    UI.showError('An unexpected error occurred. Please try again.');
});

// Network status monitoring
window.addEventListener('online', () => {
    UI.hideError();
    if (window.weatherApp && window.weatherApp.currentCity) {
        window.weatherApp.refreshWeather();
    }
});

window.addEventListener('offline', () => {
    UI.showError('You are currently offline. Please check your internet connection.');
});
