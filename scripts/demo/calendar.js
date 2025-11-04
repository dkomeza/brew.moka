const DAY_LETTERS = ["M", "T", "W", "T", "F", "S", "S"];

window.addEventListener("DOMContentLoaded", function () {
  const calendarElement = document.getElementById("calendar");

  if (!calendarElement) return;

  function updateCalendar() {
    const now = dayjs();

    const date = now.format("ddd MMM D, YYYY");

    const monthElement = calendarElement.querySelector(".calendar-month");
    monthElement.textContent = now.format("MMMM");

    const calendarGrid = calendarElement.querySelector(".calendar-days");
    calendarGrid.innerHTML = "";

    const startOfMonth = now.startOf("month");
    const endOfMonth = now.endOf("month");
    const startDay = startOfMonth.day() === 0 ? 6 : startOfMonth.day() - 1; // Adjust for Monday start
    const daysInMonth = endOfMonth.date(); // Total days in month

    console.log(startDay, daysInMonth);

    for (let i = 0; i < 7; i++) {
      const dayHeader = document.createElement("div");
      dayHeader.classList.add("calendar-day-header");
      if (i >= 5) {
        dayHeader.classList.add("weekend");
      }

      dayHeader.textContent = DAY_LETTERS[i];
      calendarGrid.appendChild(dayHeader);
    }

    // Fill in blank days before the first day of the month
    for (let i = 0; i < startDay; i++) {
      const emptyCell = document.createElement("div");
      emptyCell.classList.add("calendar-day", "empty");
      calendarGrid.appendChild(emptyCell);
    }

    // Fill in the days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayCell = document.createElement("div");
      dayCell.classList.add("calendar-day");
      if (day === now.date()) {
        dayCell.classList.add("today");
      }
      if ((day + startDay - 1) % 7 >= 5) {
        dayCell.classList.add("weekend");
      }
      
      dayCell.textContent = day;
      calendarGrid.appendChild(dayCell);
    }

    const dateElement = calendarElement.querySelector(".calendar-date");
    if (dateElement) dateElement.textContent = date;
  }

  updateCalendar();
  setInterval(updateCalendar, 60000); // Update every minute
});
