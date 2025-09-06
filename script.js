const API_KEY = '227e8fe8fdf65ed2b6448f48d7f34c0f';

const weatherForm = document.getElementById('weatherForm');
const cityInput = document.getElementById('cityInput');
const weatherResult = document.getElementById('weatherResult');

weatherForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (!city) return;

    weatherResult.innerHTML = "<p>Loading...</p>";

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("City not found");
        const data = await response.json();

        const iconCode = data.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        const desc = data.weather[0].description;
        const temp = data.main.temp;
        const feels_like = data.main.feels_like;
        const humidity = data.main.humidity;
        const wind = data.wind.speed;

        weatherResult.innerHTML = `
        <div class="weather-info">
            <img class="weather-icon" src="${iconUrl}" alt="${desc}">
            <div>
                <div class="temp">${Math.round(temp)}°C</div>
                <div class="details">
                    <strong>${data.name}, ${data.sys.country}</strong><br>
                    ${desc.charAt(0).toUpperCase() + desc.slice(1)}<br>
                    Feels like: ${Math.round(feels_like)}°C<br>
                    Humidity: ${humidity}%<br>
                    Wind: ${wind} m/s
                </div>
            </div>
        </div>
        `;
    } catch (err) {
        weatherResult.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
    }
});