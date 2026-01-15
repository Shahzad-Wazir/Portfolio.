// Style switcher toggle
const styleSwitcherToggle = document.querySelector(".style-switcher-toggler");
styleSwitcherToggle.addEventListener("click", () => {
    document.querySelector(".style-switcher").classList.toggle("open");
});

// Hide style switcher on scroll
window.addEventListener("scroll", () => {
    if (document.querySelector(".style-switcher").classList.contains("open")) {
        document.querySelector(".style-switcher").classList.remove("open");
    }
});

// Theme colors - Updated to set --accent-color dynamically
const colorMap = {
    "color-1": "#ff0000",  // Red
    "color-2": "#007bff",  // Blue
    "color-3": "#28a745",  // Green
    "color-4": "#6f42c1",  // Purple
    "color-5": "#fd7e14",  // Orange
    "color-6": "#ff69b4",  // Pink
    "color-7": "#008080",  // Teal
    "color-8": "#ffd700"   // Yellow
};

function setActiveStyle(color) {
    const alternateStyles = document.querySelectorAll(".alternate-style");
    alternateStyles.forEach((style) => {
        if (color === style.getAttribute("title")) {
            style.removeAttribute("disabled");
        } else {
            style.setAttribute("disabled", "true");
        }
    });

    // Update root --accent-color variable
    if (colorMap[color]) {
        document.documentElement.style.setProperty('--accent-color', colorMap[color]);
    }

    // Re-animate skills circles with new accent color
    setTimeout(animateSkillCircles, 100);
}

// Day-night toggle
const dayNight = document.querySelector(".day-night");
dayNight.addEventListener("click", () => {
    dayNight.querySelector("i").classList.toggle("fa-moon");
    dayNight.querySelector("i").classList.toggle("fa-sun");
    document.body.classList.toggle("dark");
});

window.addEventListener("load", () => {
    // Set default color to color-7 (Teal) on page load
    setActiveStyle("color-7");

    // Dark mode icon fix
    if (document.body.classList.contains("dark")) {
        dayNight.querySelector("i").classList.add("fa-sun");
        dayNight.querySelector("i").classList.remove("fa-moon");
    } else {
        dayNight.querySelector("i").classList.add("fa-moon");
        dayNight.querySelector("i").classList.remove("fa-sun");
    }
});