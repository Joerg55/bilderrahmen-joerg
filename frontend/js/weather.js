//<div>${day.weather_code}</div>

function getWeatherIcon(code) {
    let icon;

    if (code === 0) {
        icon = "sun";
    } else if ([1, 2].includes(code)) {
        icon = "partly-cloudy";
    } else if ([3, 45, 48].includes(code)) {
        icon = code === 3 ? "cloud" : "fog";
    } else if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        icon = "rain";
    } else if ([71, 73, 75, 77, 85, 86].includes(code)) {
        icon = "snow";
    } else if ([95, 96, 99].includes(code)) {
        icon = "thunderstorm";
    } else {
        icon = "cloud";
    }

    return `<svg aria-hidden="true"><use href="/assets/weather-icons.svg#${icon}"></use></svg>`;
}

//-----------------------------------------------------------------------------
function getWindDirection(degrees) {
    const directions = ["N", "NO", "O", "SO", "S", "SW", "W", "NW"];
    return directions[Math.round(degrees / 45) % 8];
}

//-----------------------------------------------------------------------------
function formatForecastDate(dateString, index) {
    if (index === 0) return "Heute";
    if (index === 1) return "Morgen";

    return new Intl.DateTimeFormat("de-DE", {
        weekday: "long"
    }).format(new Date(`${dateString}T12:00:00`));
}

//-----------------------------------------------------------------------------
async function loadWeather() {
    if (loadingWeather) return;

    loadingWeather = true;

    const weatherElement = document.getElementById("weather");
    const weatherHeading = document.querySelector(".weather-panel h2");

    try {
        const response = await fetch("/api/weather");

        if (!response.ok) {
            throw new Error(`HTTP-Fehler: ${response.status}`);
        }

        const weather = await response.json();
        const current = weather.current;

        // Aktuelles Wetter
        weatherElement.querySelector(".current-weather").innerHTML = `
            <div class="temperature">
                ${current.temperature.toLocaleString("de-DE")}°
            </div>
            <div class="weather-details">
                <div>
                    <strong>${current.humidity} %</strong>
                    <span>Luftfeuchtigkeit</span>
                </div>
                <div>
                    <strong>${current.wind_speed.toLocaleString("de-DE")} km/h</strong>
                    <span>Wind ${getWindDirection(current.wind_direction)}</span>
                </div>
            </div>
        `;

        // Drei-Tage-Vorschau
        const forecastElement = document.getElementById("forecast");

        forecastElement.innerHTML = weather.forecast.map((day, index) => {
            return `
                <div class="forecast-day ${index === 0 ? "forecast-today" : ""}">
                    <div class="forecast-heading">
                        <strong>${formatForecastDate(day.date, index)}</strong>
                    </div>
                    <div class="forecast-temperatures">
                        <strong>${Math.round(day.temperature_max)}°</strong>
                        <span>${Math.round(day.temperature_min)}°</span>
                    </div>
                    <div class="forecast-icon">
                        ${getWeatherIcon(day.weather_code)}
                    </div>
                    <div class="forecast-sun">
                        ☀ ${day.sunshine_hours.toLocaleString("de-DE")} h
                    </div>
                    <div class="forecast-rain">
                        💧 ${day.precipitation_probability} %
                    </div>
                </div>
            `;
        }).join("");

        // Warnsymbol entfernen und normales Intervall setzen
        weatherHeading.querySelector(".weather-warning")?.remove();
        setWeatherInterval(NORMAL_INTERVAL);

    } catch (error) {
        console.error("Wetterdaten konnten nicht geladen werden:", error);

        // Warnsymbol ergänzen
        if (!weatherHeading.querySelector(".weather-warning")) {
            weatherHeading.insertAdjacentHTML(
                "beforeend",
                ' <span class="weather-warning" title="Wetterserver nicht erreichbar">⚠️</span>'
            );
        }

        // Bei Fehler jede Minute erneut versuchen
        setWeatherInterval(RETRY_INTERVAL);

    } finally {
        loadingWeather = false;
    }
}

//-----------------------------------------------------------------------------
function setWeatherInterval(interval) {
    if (weatherInterval) {
        clearInterval(weatherInterval);
    }

    weatherInterval = setInterval(loadWeather, interval);
}

//-----------------------------------------------------------------------------
const NORMAL_INTERVAL = 15 * 60 * 1000;
const RETRY_INTERVAL = 60 * 1000;

let weatherInterval = null;
let loadingWeather = false;

loadWeather();
