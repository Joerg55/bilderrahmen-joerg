
function getWeatherIcon(code) {
    if (code === 0) return "☀️";
    if (code === 1) return "🌤️";
    if (code === 2) return "⛅";
    if (code === 3) return "☁️";
    if ([45, 48].includes(code)) return "🌫️";
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "🌧️";
    if ([71, 73, 75, 77, 85, 86].includes(code)) return "🌨️";
    if ([95, 96, 99].includes(code)) return "⛈️";
    return "🌡️";
}

function getWindDirection(degrees) {
    const directions = [
        "N", "NO", "O", "SO",
        "S", "SW", "W", "NW"
    ];

    return directions[Math.round(degrees / 45) % 8];
}

function formatForecastDate(dateString, index) {
    if (index === 0) return "Heute";
    if (index === 1) return "Morgen";

    const date = new Date(`${dateString}T12:00:00`);

    return new Intl.DateTimeFormat("de-DE", {
        weekday: "long"
    }).format(date);
}

async function loadWeather() {
    const weatherElement = document.getElementById("weather");

    try {
        const response = await fetch("/api/weather");

        if (!response.ok) {
            throw new Error(`HTTP-Fehler: ${response.status}`);
        }

        const weather = await response.json();
        const current = weather.current;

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

        const forecastElement = document.getElementById("forecast");

        forecastElement.innerHTML = weather.forecast.map((day, index) => `
            <div class="forecast-day ${index === 0 ? "forecast-today" : ""}">
                <div class="forecast-heading">
                    <strong>${formatForecastDate(day.date, index)}</strong>
                    <span>${new Date(`${day.date}T12:00:00`).toLocaleDateString("de-DE", {
                        day: "2-digit",
                        month: "2-digit"
                    })}</span>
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
        `).join("");

    } catch (error) {
        console.error("Wetterdaten konnten nicht geladen werden:", error);
        weatherElement.textContent = "Wetterdaten momentan nicht verfügbar.";
    }
}

loadWeather();
