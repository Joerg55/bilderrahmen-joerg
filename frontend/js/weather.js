
async function loadWeather() {
    const weatherElement = document.getElementById("weather");

    try {
        const response = await fetch("/api/weather");

        if (!response.ok) {
            throw new Error(`HTTP-Fehler: ${response.status}`);
        }

        const weather = await response.json();

        weatherElement.innerHTML = `
            <p>Temperatur: ${weather.temperature} °C</p>
            <p>Luftfeuchtigkeit: ${weather.humidity} %</p>
            <p>Wetter: ${weather.description}</p>
        `;

    } catch (error) {
        console.error("Wetterdaten konnten nicht geladen werden:", error);
        weatherElement.textContent = "Wetterdaten momentan nicht verfügbar.";
    }
}

loadWeather();
