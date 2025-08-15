# Weather App - Real-time Weather & Forecast

A responsive weather web application that allows users to search for any city and view real-time weather updates along with a 5-day forecast. Built using HTML, CSS, and JavaScript with OpenWeatherMap API integration.

## Features

- **Real-time Weather Data**: Current weather conditions for any city
- **5-Day Forecast**: Detailed weather forecast for the next 5 days
- **Geolocation Support**: Get weather for current location
- **Responsive Design**: Works on all devices (mobile, tablet, desktop)
- **Dark/Light Theme**: Toggle between themes with local storage
- **Error Handling**: User-friendly error messages
- **Weather Icons**: Dynamic weather icons and visuals
- **Offline Support**: Basic offline functionality
- **Local Storage**: Saves last searched city

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Modern JavaScript features
- **OpenWeatherMap API**: Weather data provider
- **Font Awesome**: Icons for UI elements
- **Local Storage**: Data persistence

## API Integration

The app uses the OpenWeatherMap API to fetch weather data. You need to sign up for a free API key at [OpenWeatherMap](https://openweathermap.org/api).

## Setup Instructions

1. **Clone or download the project**
2. **Get an API key**:
   - Visit [OpenWeatherMap API](https://openweathermap.org/api)
   - Sign up for a free account
   - Get your API key from your account dashboard

3. **Add your API key**:
   - Open `js/api.js`
   - Replace `YOUR_API_KEY_HERE` with your actual API key:
   ```javascript
   const API_CONFIG = {
       baseURL: 'https://api.openweathermap.org/data/2.5',
       apiKey: 'your-actual-api-key-here',
       units: 'metric'
   };
   ```

4. **Run the application**:
   - Simply open `index.html` in your web browser
   - Or serve it using a local server (recommended):
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

## Usage

1. **Search for a city**:
   - Type a city name in the search box
   - Press Enter or click the search button

2. **Use current location**:
   - Click the location button to get weather for your current location

3. **Toggle theme**:
   - Click the theme toggle button to switch between dark and light themes

4. **View forecast**:
   - Scroll down to see the 5-day forecast

## File Structure

```
weather-app/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Styling and responsive design
├── js/
│   ├── api.js          # API configuration and service
│   ├── ui.js           # UI management and updates
│   └── app.js          # Main application logic
└── README.md           # Project documentation
```

## API Endpoints Used

- **Current Weather**: `/weather?q={city}&appid={key}&units=metric`
- **5-Day Forecast**: `/forecast?q={city}&appid={key}&units=metric`
- **By Coordinates**: `/weather?lat={lat}&lon={lon}&appid={key}&units=metric`

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Features

- **Lazy loading**: Images and data are loaded efficiently
- **Caching**: API responses are cached appropriately
- **Responsive images**: Weather icons are optimized
- **Minimal dependencies**: Only essential libraries used

## Future Enhancements

- [ ] PWA support (installable app)
- [ ] Weather alerts and notifications
- [ ] Multiple location bookmarks
- [ ] Weather maps integration
- [ ] Historical weather data
- [ ] Weather widgets for home screen

## Contributing

Feel free to contribute by:
- Reporting bugs
- Suggesting new features
- Improving code quality
- Enhancing UI/UX

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support or questions, please open an issue on the project repository.
