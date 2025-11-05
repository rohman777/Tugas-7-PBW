function updateClockAndDate(clockId, dateId) {
  const clockEl = document.getElementById(clockId);
  const dateEl = document.getElementById(dateId);

  if (!clockEl || !dateEl) return;

  setInterval(() => {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString("id-ID");
    dateEl.textContent = now.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }, 1000);
}

// Home
updateClockAndDate("clock-home", "date-home");
// Article
updateClockAndDate("clock-article", "date-article");
// Gallery
updateClockAndDate("clock-gallery", "date-gallery");
