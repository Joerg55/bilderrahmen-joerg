async function startSlideshow() {
    // const images = [
    //     document.querySelector("#photo-image-a"),
    //     document.querySelector("#photo-image-b")
    // ];

    const layers = [
        document.querySelector("#photo-layer-a"),
        document.querySelector("#photo-layer-b")
    ];

    const images = layers.map(layer => layer.querySelector("img"));

    if (layers.some(layer => !layer || !layer.querySelector("img"))) {
        console.error("Bildelemente nicht gefunden.");
        return;
    }

    try {
        // Konfiguration laden
        const configResponse = await fetch("/api/config");

        if (!configResponse.ok) {
            throw new Error("Konfiguration konnte nicht geladen werden.");
        }

        const config = await configResponse.json();
        const settings = config.slideshow;

        const imageInterval = settings.image_interval * 1000;
        const transitionDuration = settings.transition_duration * 1000;
        // document.getElementById("log").textContent = `Intervall: ${settings.image_interval} Sekunden`;

        // Bilder laden
        const photosResponse = await fetch("/api/fotos");

        if (!photosResponse.ok) {
            throw new Error("Fotoliste konnte nicht geladen werden.");
        }

        let photos = await photosResponse.json();

        if (photos.length === 0) {
            console.warn("Keine Bilder gefunden.");
            return;
        }

        // Bilder gegebenenfalls mischen
        if (settings.shuffle) {
            photos = [...photos].sort(() => Math.random() - 0.5);
        }

        let currentIndex = 0;
        let activeImage = 0;

        images[0].src = photos[0];

        // images[0].src = photos[0];
        layers[0].querySelector(".photo-background").style.backgroundImage = `url("${photos[0]}")`;

        function showNextImage() {
            if (photos.length === 1) return;

            const nextIndex = (currentIndex + 1) % photos.length;
            const nextImage = 1 - activeImage;

            // images[nextImage].onload = () => {
            //     images[nextImage].classList.add("active");
            //     images[activeImage].classList.remove("active");

            //     activeImage = nextImage;
            //     currentIndex = nextIndex;

            //     setTimeout(
            //         showNextImage,
            //         imageInterval + transitionDuration
            //     );
            // };

            images[nextImage].onload = () => {
                layers[nextImage].querySelector(".photo-background").style.backgroundImage =
                    `url("${photos[nextIndex]}")`;

                layers[nextImage].classList.add("active");
                layers[activeImage].classList.remove("active");

                activeImage = nextImage;
                currentIndex = nextIndex;

                setTimeout(
                    showNextImage,
                    imageInterval + transitionDuration
                );
            };

            images[nextImage].onerror = () => {
                console.error("Bild konnte nicht geladen werden:", photos[nextIndex]);
                currentIndex = nextIndex;

                setTimeout(showNextImage, imageInterval);
            };

            images[nextImage].src = photos[nextIndex];
        }

        if (photos.length > 1) {
            setTimeout(showNextImage, imageInterval);
        }

    } catch (error) {
        console.error("Fotodiashow konnte nicht gestartet werden:", error);
    }
}

document.addEventListener("DOMContentLoaded", startSlideshow);
