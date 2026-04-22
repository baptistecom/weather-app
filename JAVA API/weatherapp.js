const apiKey = "c0f116eda3010efc7f72a8735d76cbe8";

// Get weather by city
async function getWeather(city) {
    const input = document.getElementById("cityInput");
    const cityName = city || input.value;

    const loading = document.getElementById("loading");
    const error = document.getElementById("error");
    const result = document.getElementById("weatherResult");

    if (!cityName) {
        error.textContent = "Please enter a city";
        return;
    }

    loading.classList.remove("hidden");
    error.textContent = "";
    result.classList.add("hidden");

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) throw new Error("City not found");

        const data = await response.json();

        // Weather emoji
        let emoji = "☀️";
        const condition = data.weather[0].main.toLowerCase();

        if (condition.includes("cloud")) emoji = "☁️";
        if (condition.includes("rain")) emoji = "🌧️";
        if (condition.includes("snow")) emoji = "❄️";

        document.getElementById("cityName").textContent = data.name;
        document.getElementById("temp").textContent = `🌡 Temperature: ${data.main.temp}°C`;
        document.getElementById("condition").textContent = `${emoji} ${data.weather[0].description}`;
        document.getElementById("humidity").textContent = `💧 Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").textContent = `🌬 Wind: ${data.wind.speed} m/s`;
        document.getElementById("feelsLike").textContent = `🥵 Feels like: ${data.main.feels_like}°C`;

        result.classList.remove("hidden");

        // Save last city
        localStorage.setItem("lastCity", cityName);

    } catch (err) {
        error.textContent = "Location not found – please try again";
    }

    loading.classList.add("hidden");
}

// Load last city
window.onload = () => {
    const lastCity = localStorage.getItem("lastCity");
    if (lastCity) getWeather(lastCity);
};

// Geolocation
function getLocationWeather() {
    navigator.geolocation.getCurrentPosition(async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        document.getElementById("cityName").textContent = data.name;
        document.getElementById("temp").textContent = `🌡 Temperature: ${data.main.temp}°C`;
        document.getElementById("condition").textContent = `☁️ ${data.weather[0].description}`;
        document.getElementById("humidity").textContent = `💧 Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").textContent = `🌬 Wind: ${data.wind.speed} m/s`;
        document.getElementById("feelsLike").textContent = `🥵 Feels like: ${data.main.feels_like}°C`;

        document.getElementById("weatherResult").classList.remove("hidden");
    });
}