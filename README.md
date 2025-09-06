# Modern Weather App

A simple, clean weather app built with vanilla JavaScript, HTML, and CSS.  
**It now utilizes OpenWeatherMap’s official weather icons directly, eliminating the need to host custom images.!**

---

## Features

- Search for any city worldwide and get current weather data
- Displays temperature, location, weather description, humidity, "feels like", wind speed
- Weather icons are fetched live from OpenWeatherMap for perfect compatibility
- Responsive and modern UI

---

## How It Works

- **Weather data** is fetched from [OpenWeatherMap API](https://openweathermap.org/current).
- **Icons** are loaded via [OpenWeatherMap's icon URL](https://openweathermap.org/weather-conditions), 
---

## Setup & Usage

1. **Clone this repository**
   ```bash
   git clone https://github.com/your-username/your-weather-app.git
   ```
2. **Get a free API key from [OpenWeatherMap](https://home.openweathermap.org/users/sign_up)**
3. **Add your API key**
   - Open `script.js` and set your API key:
     ```js
     const API_KEY = 'YOUR_API_KEY_HERE';
     ```
4. **Run locally**
   - You can use [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code or simply open `index.html` in your browser.

---

## Example Weather Card

<img src="https://openweathermap.org/img/wn/10d@2x.png" width="64" alt="Weather Icon" />
  
**America, MX**
- Temperature: 24°C
- Description: Moderate rain
- Humidity: 87%
- Wind: 2.69 m/s

---

## Project Structure

```
your-weather-app/
├── index.html
├── script.js
├── style.css
└── README.md
```

---

## No Custom Icons Needed!

All weather icons are loaded directly from OpenWeatherMap, so  don't need to manage any icon assets.

---

## License

This project is open source and available under the [MIT License](LICENSE).