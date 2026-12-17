
function updateClock() {
    const now = new Date();

    const weekday = document.querySelector(".weekday");
    const clock = document.querySelector(".clock");
    const date = document.querySelector(".date");

    const options = { timeZone: "Europe/Berlin" };

    weekday.textContent = new Intl.DateTimeFormat(
        "de-DE",
        { ...options, weekday: "long" }
    ).format(now);

    clock.textContent = new Intl.DateTimeFormat(
        "de-DE",
        { ...options, hour: "2-digit", minute: "2-digit" }
    ).format(now);

    date.textContent = new Intl.DateTimeFormat(
        "de-DE",
        { ...options, day: "numeric", month: "long", year: "numeric" }
    ).format(now);
}

updateClock();
setInterval(updateClock, 1000);
