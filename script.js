// Mobile Navbar

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after click

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Scroll Animation

const fadeElements = document.querySelectorAll(".fade");

function revealElements() {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (elementTop < screenHeight - 100) {
            element.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealElements);
revealElements();