function renderCalendar() {
    const now = new Date();

    const year = now.getFullYear();
    const month = now.getMonth();
    const today = now.getDate();

    document.querySelector("#calendar-month").textContent =
        new Intl.DateTimeFormat("de-DE", {
            month: "long",
            year: "numeric"
        }).format(now);

    const calendar = document.querySelector("#calendar-days");
    calendar.innerHTML = "";
   
    ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].forEach(day => {
      const element = document.createElement("span");
      element.classList.add("weekday");
      element.textContent = day;
      calendar.appendChild(element);
   });

    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstWeekday; i++) {
        calendar.appendChild(document.createElement("span"));
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const element = document.createElement("span");
        element.textContent = day;

        if (day === today) {
            element.classList.add("today");
        }

        calendar.appendChild(element);
    }
}

function scheduleCalendarUpdate() {
    const now = new Date();
    const nextMidnight = new Date(now);

    nextMidnight.setHours(24, 0, 0, 0);

    setTimeout(() => {
        renderCalendar();
        scheduleCalendarUpdate();
    }, nextMidnight - now);
}

scheduleCalendarUpdate();
renderCalendar();