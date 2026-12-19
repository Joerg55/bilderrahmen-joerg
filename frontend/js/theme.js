// const photoPanel = document.querySelector(".photo-panel");

// photoPanel.addEventListener("click", () => {
//     document.body.classList.toggle("dark-theme");
// });


const photoPanel = document.querySelector(".photo-panel");

let userChangedTheme = false;

// Theme aus der Konfiguration übernehmen
async function loadTheme() {
    try {
        const response = await fetch("/api/config");

        if (!response.ok) {
            throw new Error("Konfiguration konnte nicht geladen werden");
        }

        const config = await response.json();

        if (!userChangedTheme) {
            document.body.classList.toggle(
                "dark-theme",
                config.display.theme === "dark"
            );
        }

    } catch (error) {
        console.error("Fehler beim Laden des Themes:", error);
    }
}

// Theme per Touch umschalten
photoPanel.addEventListener("click", () => {
    userChangedTheme = true;
    document.body.classList.toggle("dark-theme");
});

loadTheme();
