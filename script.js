
let is24Hour = false;

function updateClock() {
    const now = new Date();

    let hours;

    if (is24Hour) {
        hours = now.getHours();
    } else {
        hours = now.getHours() % 12 || 12;
    }

    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    hours = String(hours).padStart(2, "0");

    document.getElementById("time").textContent =
        `${hours}:${minutes}:${seconds}`;

    document.getElementById("date").textContent =
        now.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });

    document.getElementById("period").textContent =
        is24Hour ? "" : (now.getHours() >= 12 ? "PM" : "AM");

    document.querySelector(".welcome-msg").textContent =
        now.getHours() < 12
            ? "Good Morning ☀️"
            : now.getHours() < 18
                ? "Good Afternoon 🌸"
                : "Good Evening 🌙";
}

// 12/24 Hour Format
document.getElementById("formatBtn").addEventListener("click", () => {
    is24Hour = !is24Hour;
    updateClock();
});

// Dark / Light Theme
document.getElementById("themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
});

// Fullscreen
document.getElementById("fullBtn").addEventListener("click", () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
});

// Start Clock
updateClock();
setInterval(updateClock, 1000);
