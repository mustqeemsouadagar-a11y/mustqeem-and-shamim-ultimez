// UI Management Module
const UI = {
    // DOM Elements
    elements: {
        cityInput: document.getElementById('city-input'),
        searchBtn: document.getElementById('search-btn'),
        locationBtn: document.getElementById('location-btn'),
        themeToggleBtn: document.getElementById('theme-toggle-btn'),
        loading: document.getElementById('loading'),
        currentWeather: document.getElementById('current-weather'),
        forecast: document.getElementById('forecast'),
        errorMessage: document.getElementById('error-message'),
        cityName: document.getElementById('city-name'),
        currentDate: document.getElementById('current-date'),
        temperature: document.getElementById('temperature'),
        feelsLike: document.getElementById('feels-like'),
        weatherDescription: document.getElementById('weather-description'),
        weatherIcon: document.getElementById('weather-icon'),
        humidity: document.getElementById('humidity'),
        windSpeed: document.getElementById('wind-speed'),
        pressure: document.getElementById('pressure'),
        visibility: document.getElementById('visibility'),
        forecastContainer: document.getElementById('forecast-container')
    },

    // Show loading state
    showLoading() {
        this.elements.loading.classList.remove('hidden');
        this.elements.currentWeather.classList.add('hidden');
        this.elements.forecast.classList.add('hidden');
        this.hideError();
    },

    // Hide loading state
    hideLoading() {
        this.elements.loading.classList.add('hidden');
    },

    // Show error message
    showError(message) {
        this.elements.errorMessage.textContent = message;
        this.elements.errorMessage.style.display = 'block';
        this.hideLoading();
    },

    // Hide error message
    hideError() {
        this.elements.errorMessage.style.display = 'none';
    },

    // Update current weather display
    updateCurrentWeather(data) {
        this.elements.cityName.textContent = `${data.name}, ${data.sys.country}`;
        this.elements.currentDate.textContent = Utils.formatDate(new Date());
        this.elements.temperature.textContent = `${Math.round(data.main.temp)}°C`;
        this.elements.feelsLike.textContent = `Feels like ${Math.round(data.main.feels_like)}°C`;
        this.elements.weatherDescription.textContent = Utils.capitalizeWords(data.weather[0].description);
        this.elements.weatherIcon.src = Utils.getWeatherIcon(data.weather[0].icon);
        this.elements.weatherIcon.alt = data.weather[0].description;
        this.elements.humidity.textContent = `${data.main.humidity}%`;
        this.elements.windSpeed.textContent = `${Utils.msToKmh(data.wind.speed)} km/h`;
        this.elements.pressure.textContent = `${data.main.pressure} hPa`;
        this.elements.visibility.textContent = `${Utils.metersToKm(data.visibility)} km`;
        
        this.elements.currentWeather.classList.remove('hidden');
    },

    // Update forecast display
    updateForecast(forecastData) {
        this.elements.forecastContainer.innerHTML = '';
        
        forecastData.forEach(day => {
            const forecastCard = this.createForecastCard(day);
            this.elements.forecastContainer.appendChild(forecastCard);
        });
        
        this.elements.forecast.classList.remove('hidden');
    },

    // Create forecast card element
    createForecastCard(day) {
        const card = document.createElement('div');
        card.className = 'forecast-card';
        
        card.innerHTML = `
            <h4>${Utils.formatDate(day.date)}</h4>
            <img src="${Utils.getWeatherIcon(day.icon)}" alt="${day.description}">
            <p class="temp">${Math.round(day.temp)}°C</p>
            <p class="temp-range">${Math.round(day.tempMin)}° / ${Math.round(day.tempMax)}°</p>
            <p class="description">${day.description}</p>
            <div class="forecast-details">
                <small><i class="fas fa-tint"></i> ${day.humidity}%</small>
                <small><i class="fas fa-wind"></i> ${day.windSpeed} km/h</small>
            </div>
        `;
        
        return card;
    },

    // Clear input field
    clearInput() {
        this.elements.cityInput.value = '';
    },

    // Get input value
    getInputValue() {
        return this.elements.cityInput.value.trim();
    },

    // Set input value
    setInputValue(value) {
        this.elements.cityInput.value = value;
    },

    // Theme management
    initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        this.setTheme(savedTheme);
    },

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        const icon = this.elements.themeToggleBtn.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    },

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    },

    // Initialize event listeners
    initEventListeners(callbacks) {
        // Search functionality
        this.elements.searchBtn.addEventListener('click', callbacks.onSearch);
        this.elements.cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                callbacks.onSearch();
            }
        });

        // Location functionality
        this.elements.locationBtn.addEventListener('click', callbacks.onLocation);

        // Theme toggle
        this.elements.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
    },

    // Show weather data with animation
    showWeatherWithAnimation() {
        const elements = [this.elements.currentWeather, this.elements.forecast];
        elements.forEach((element, index) => {
            if (!element.classList.contains('hidden')) {
                element.style.opacity = '0';
                element.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    },

    // Update background based on weather
    updateBackground(weatherMain) {
        const body = document.body;
        const weatherClass = weatherMain.toLowerCase();
        
        // Remove previous weather classes
        body.className = body.className.replace(/\bweather-\w+\b/g, '');
        
        // Add new weather class
        body.classList.add(`weather-${weatherClass}`);
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UI;
}
