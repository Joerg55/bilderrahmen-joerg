
const IMAGE_CHANGE_INTERVAL = 15000;

async function startSlideshow() {
    const imageElement = document.querySelector("#photo-image");

    if (!imageElement) {
        console.error("Bild-Element nicht gefunden.");
        return;
    }

    try {
        const response = await fetch("/api/fotos");

        if (!response.ok) {
            throw new Error(`HTTP-Fehler: ${response.status}`);
        }

        const photos = await response.json();

        if (photos.length === 0) {
            console.warn("Keine Bilder gefunden.");
            return;
        }

        let currentIndex = 0;

        function showNextImage() {
            imageElement.src = photos[currentIndex];
            currentIndex = (currentIndex + 1) % photos.length;
        }

        showNextImage();

        if (photos.length > 1) {
            setInterval(showNextImage, IMAGE_CHANGE_INTERVAL);
        }

    } catch (error) {
        console.error("Fotodiashow konnte nicht gestartet werden:", error);
    }
}

document.addEventListener("DOMContentLoaded", startSlideshow);
