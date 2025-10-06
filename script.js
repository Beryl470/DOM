document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("entryForm");
  const entriesContainer = document.getElementById("entries-container");

  // Load entries on Dashboard
  if (entriesContainer) {
    const entries = JSON.parse(localStorage.getItem("entries")) || [];
    if (entries.length === 0) {
      entriesContainer.innerHTML = "<p>No entries yet. Add your first one!</p>";
    } else {
      entries.forEach(entry => {
        const div = document.createElement("div");
        div.className = "entry";
        div.innerHTML = `
          <strong>Date:</strong> ${entry.date} <br>
          <strong>Mood:</strong> ${entry.mood} <br>
          <strong>Habit:</strong> ${entry.habit}
        `;
        entriesContainer.appendChild(div);
      });
    }
  }

  // Handle form submission
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const date = document.getElementById("date").value;
      const mood = document.getElementById("mood").value;
      const habit = document.getElementById("habit").value.trim();
      const message = document.getElementById("formMsg");

      if (!date || !mood || !habit) {
        message.textContent = "Please fill out all fields.";
        return;
      }

      const newEntry = { date, mood, habit };

      let entries = JSON.parse(localStorage.getItem("entries")) || [];
      entries.push(newEntry);
      localStorage.setItem("entries", JSON.stringify(entries));

      message.style.color = "green";
      message.textContent = "Entry saved successfully!";

      // Reset form
      form.reset();
    });
  }
});
