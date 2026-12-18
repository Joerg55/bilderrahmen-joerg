
let loadingEvents = false;

async function loadEvents() {
    if (loadingEvents) return;

    loadingEvents = true;

    const allDayContainer = document.querySelector("#all-day-events");
    const timedContainer = document.querySelector("#timed-events");
    const allDayHeading = allDayContainer.previousElementSibling;

    try {
        const response = await fetch("/api/events");

        if (!response.ok) {
            throw new Error("Kalenderdaten konnten nicht geladen werden");
        }

        const events = await response.json();

        // Erst nach erfolgreichem Abruf die bisherigen Termine ersetzen.
        allDayContainer.innerHTML = "";
        timedContainer.innerHTML = "";
        allDayHeading.textContent = "Ganztägig";

        events.forEach(event => {
            const element = document.createElement("div");
            element.classList.add("event");

            if (event.all_day) {
                element.textContent = event.title;
            } else {
                const start = new Date(event.start);

                const time = start.toLocaleTimeString("de-DE", {
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZone: "Europe/Berlin"
                });

                const timeElement = document.createElement("span");
                timeElement.classList.add("event-time");
                timeElement.textContent = time;

                const titleElement = document.createElement("span");
                titleElement.textContent = event.title;

                element.append(timeElement, titleElement);
            }

            // Maximal 6 Termine je Ereignisart.
            if (event.all_day && allDayContainer.children.length < 6) {
                allDayContainer.appendChild(element);
            } else if (!event.all_day && timedContainer.children.length < 6) {
                timedContainer.appendChild(element);
            }
        });

    } catch (error) {
        console.error("Fehler beim Laden der Termine:", error);
        // allDayHeading.textContent =
        //     "Ganztägig ⚠ Kalender momentan nicht erreichbar";

        allDayHeading.innerHTML =
            'Ganztägig <span class="calendar-warning">(⚠ Kalender momentan nicht erreichbar)</span>';
    } finally {
        loadingEvents = false;
    }
}

// Alle 5 Minuten aktualisieren
setInterval(loadEvents, 5 * 60 * 1000);

// Beim Wechsel des Datums aktualisieren
function scheduleDailyUpdate() {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);

    setTimeout(() => {
        loadEvents();
        scheduleDailyUpdate();
    }, midnight - now);
}

loadEvents();
scheduleDailyUpdate();
