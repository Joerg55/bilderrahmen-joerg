
const IMAGE_DISPLAY_TIME = 15000;
const TRANSITION_DURATION = 1500;

async function startSlideshow() {
    const images = [
        document.querySelector("#photo-image-a"),
        document.querySelector("#photo-image-b")
    ];

    if (!images[0] || !images[1]) {
        console.error("Bildelemente nicht gefunden.");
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
        let activeImage = 0;

        images[0].src = photos[0];

        function showNextImage() {
            if (photos.length === 1) return;

            const nextIndex = (currentIndex + 1) % photos.length;
            const nextImage = 1 - activeImage;

            images[nextImage].onload = () => {
                images[nextImage].classList.add("active");
                images[activeImage].classList.remove("active");

                activeImage = nextImage;
                currentIndex = nextIndex;

                setTimeout(
                    showNextImage,
                    IMAGE_DISPLAY_TIME + TRANSITION_DURATION
                );
            };

            images[nextImage].onerror = () => {
                console.error("Bild konnte nicht geladen werden:", photos[nextIndex]);
                currentIndex = nextIndex;

                setTimeout(showNextImage, IMAGE_DISPLAY_TIME);
            };

            images[nextImage].src = photos[nextIndex];
        }

        if (photos.length > 1) {
            setTimeout(
                showNextImage,
                IMAGE_DISPLAY_TIME
            );
        }

    } catch (error) {
        console.error("Fotodiashow konnte nicht gestartet werden:", error);
    }
}

document.addEventListener("DOMContentLoaded", startSlideshow);
