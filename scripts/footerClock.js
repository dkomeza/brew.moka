window.addEventListener("DOMContentLoaded", function () {
  const clockElement = document.getElementById("footer-clock");
  const dateElement = clockElement.querySelector(".clock-date");
  const timeElement = clockElement.querySelector(".clock-time");

  if (!clockElement || !dateElement || !timeElement) return;

  function updateClock() {
    const now = dayjs();
    const date = now.format("ddd MMM D");
    const time = now.format("H:mm");

    if (dateElement) dateElement.textContent = date;
    if (timeElement) timeElement.textContent = time;
  }
  updateClock();
  setInterval(updateClock, 1000);
});
