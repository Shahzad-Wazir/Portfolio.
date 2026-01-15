// Certificate popup functionality
const certItems = document.querySelectorAll(".cert-item");
const certPopup = document.querySelector("#cert-popup");
const certImage = document.querySelector("#cert-image");
const closePopup = document.querySelector("#close-popup");

certItems.forEach(item => {
    item.addEventListener("click", () => {
        const certUrl = item.getAttribute("data-cert-url");
        certImage.src = certUrl;
        certPopup.style.display = "block";
    });
});

closePopup.addEventListener("click", () => {
    certPopup.style.display = "none";
});

// Close popup when clicking outside
certPopup.addEventListener("click", (e) => {
    if (e.target === certPopup) {
        certPopup.style.display = "none";
    };
});

// Hamburger menu toggle
const hamburgerMenu = document.querySelector(".hamburger-menu");
const sidebar = document.querySelector(".sidebar");

hamburgerMenu.addEventListener("click", () => {
    sidebar.classList.toggle("active");
});

// Close sidebar on nav link click (mobile)
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        if (window.innerWidth <= 600) {
            sidebar.classList.remove("active");
        }
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});

// Back to Top Button
const backToTopButton = document.querySelector("#back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
});

backToTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Contact form submission (currently with dummy backend - baad mein EmailJS kar lenge)
const contactForm = document.querySelector("#contact-form");
const submitBtn = contactForm.querySelector(".submit-btn");

contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const message = formData.get("message").trim();

    if (!name || !email || !message) {
        showFeedback("Please fill in all fields!", "error");
        return;
    }
    if (!validateEmail(email)) {
        showFeedback("Please enter a valid email address!", "error");
        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
        // Dummy fetch - real mein EmailJS ya backend.php use karenge
        // const response = await fetch("backend.php", { method: "POST", body: formData });
        // For now, simulate success
        setTimeout(() => {
            showFeedback("Message sent successfully!", "success");
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = "Send Message";
        }, 1000);
    } catch (error) {
        showFeedback("Error sending message. Try again later!", "error");
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
    }
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showFeedback(message, type) {
    let feedback = document.querySelector(".form-feedback");
    if (!feedback) {
        feedback = document.createElement("p");
        feedback.className = "form-feedback";
        contactForm.appendChild(feedback);
    }
    feedback.textContent = message;
    feedback.className = `form-feedback ${type}`;
    feedback.style.opacity = "1";

    setTimeout(() => {
        feedback.style.opacity = "0";
        setTimeout(() => feedback.remove(), 300);
    }, 5000);
}

// Smooth scroll function (for Hire Me button)
function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

// Active nav link on scroll
window.addEventListener("scroll", () => {
    let current = "";
    const sections = document.querySelectorAll("section");
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").substring(1) === current) {
            link.classList.add("active");
        }
    });
});

// Hero Floating Particles
function createParticles() {
    const container = document.querySelector(".particles");
    if (!container) return;

    for (let i = 0; i < 18; i++) {
        const particle = document.createElement("div");
        particle.classList.add("particle");

        const size = Math.random() * 8 + 4;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;

        const duration = Math.random() * 15 + 10;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;

        container.appendChild(particle);
    }
}

// Skills Circular Progress Animation
function animateSkillCircles() {
    const circles = document.querySelectorAll(".skill-circle");
    circles.forEach(circle => {
        const percent = circle.getAttribute("data-percent");
        if (percent) {
            circle.style.background = `conic-gradient(var(--accent-color) ${percent}%, var(--bg-black-50) ${percent}%)`;
        }
    });
}

// Initialize AOS
AOS.init({
    duration: 1000,
    once: true
});

// Run on load
window.addEventListener("load", () => {
    createParticles();
    animateSkillCircles();
});

// Run skills animation on scroll (in case section not in view initially)
window.addEventListener("scroll", () => {
    const skillsSection = document.getElementById("skills");
    if (skillsSection && skillsSection.getBoundingClientRect().top < window.innerHeight) {
        animateSkillCircles();
    }
});