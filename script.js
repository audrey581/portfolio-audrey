const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const errorMessage = document.getElementById("errorMessage");

const cityName = document.getElementById("cityName");
const countryName = document.getElementById("countryName");

const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const feelsLike = document.getElementById("feelsLike");

const weatherDescription =
    document.getElementById("weatherDescription");

const weatherIcon =
    document.getElementById("weatherIcon");

const updatedTime =
    document.getElementById("updatedTime");


// Search button
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        showError("Please enter a city name.");
        return;
    }

    getWeather(city);
});


// Press Enter
cityInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        const city = cityInput.value.trim();

        if (city === "") {
            showError("Please enter a city name.");
            return;
        }

        getWeather(city);
    }
});


// Main weather function
async function getWeather(city) {

    try {

        clearError();

        searchBtn.textContent = "Loading...";
        searchBtn.disabled = true;

        /*
         * STEP 1:
         * Get geographical coordinates
         * from the city name.
         */

        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error(
                "Unable to connect to the geocoding service."
            );
        }

        const geoData = await geoResponse.json();

        if (!geoData.results ||
            geoData.results.length === 0) {

            throw new Error(
                "City not found. Please check the city name."
            );
        }

        /*
         * Nested JSON data
         */

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        /*
         * STEP 2:
         * Get weather information
         */

        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse =
            await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error(
                "Unable to retrieve weather data."
            );
        }

        const weatherData =
            await weatherResponse.json();

        /*
         * STEP 3:
         * Extract nested JSON data
         */

        const current = weatherData.current;

        /*
         * STEP 4:
         * Display data
         */

        cityName.textContent = location.name;

        countryName.textContent =
            `${location.country}`;

        temperature.textContent =
            Math.round(current.temperature_2m);

        humidity.textContent =
            current.relative_humidity_2m;

        windSpeed.textContent =
            current.wind_speed_10m;

        feelsLike.textContent =
            Math.round(current.apparent_temperature);

        const weatherInfo =
            getWeatherDescription(current.weather_code);

        weatherDescription.textContent =
            weatherInfo.description;

        weatherIcon.textContent =
            weatherInfo.icon;

        updatedTime.textContent =
            new Date().toLocaleTimeString();

        weatherCard.classList.remove("hidden");

    }

    catch (error) {

        console.error(error);

        weatherCard.classList.add("hidden");

        showError(error.message);

    }

    finally {

        searchBtn.textContent = "Search";

        searchBtn.disabled = false;

    }
}


// Weather code interpretation
function getWeatherDescription(code) {

    const weatherCodes = {

        0: {
            description: "Clear sky",
            icon: "☀️"
        },

        1: {
            description: "Mainly clear",
            icon: "🌤️"
        },

        2: {
            description: "Partly cloudy",
            icon: "⛅"
        },

        3: {
            description: "Overcast",
            icon: "☁️"
        },

        45: {
            description: "Fog",
            icon: "🌫️"
        },

        48: {
            description: "Depositing rime fog",
            icon: "🌫️"
        },

        51: {
            description: "Light drizzle",
            icon: "🌦️"
        },

        53: {
            description: "Moderate drizzle",
            icon: "🌦️"
        },

        55: {
            description: "Dense drizzle",
            icon: "🌧️"
        },

        61: {
            description: "Slight rain",
            icon: "🌧️"
        },

        63: {
            description: "Moderate rain",
            icon: "🌧️"
        },

        65: {
            description: "Heavy rain",
            icon: "🌧️"
        },

        71: {
            description: "Slight snow",
            icon: "❄️"
        },

        73: {
            description: "Moderate snow",
            icon: "❄️"
        },

        75: {
            description: "Heavy snow",
            icon: "❄️"
        },

        80: {
            description: "Slight rain showers",
            icon: "🌦️"
        },

        81: {
            description: "Moderate rain showers",
            icon: "🌧️"
        },

        82: {
            description: "Violent rain showers",
            icon: "⛈️"
        },

        95: {
            description: "Thunderstorm",
            icon: "⛈️"
        },

        96: {
            description: "Thunderstorm with hail",
            icon: "⛈️"
        },

        99: {
            description: "Thunderstorm with heavy hail",
            icon: "⛈️"
        }

    };

    return weatherCodes[code] || {
        description: "Unknown weather",
        icon: "🌍"
    };
}


// Display errors
function showError(message) {

    errorMessage.textContent = message;
}


// Clear errors
function clearError() {

    errorMessage.textContent = "";
}


// Load default city
getWeather("Vijayawada");