// HEADER SHADOW
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// ANIMAÇÃO FADE-IN
const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

fadeElements.forEach((el) => observer.observe(el));

// MENU MOBILE
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("open");
        nav.classList.toggle("open");
    });
}

// FAQ
const triggers = document.querySelectorAll(".accordion__trigger");

triggers.forEach(trigger => {
    trigger.addEventListener("click", () => {

        const body =
            trigger.parentElement.querySelector(".accordion__body");

        const expanded =
            trigger.getAttribute("aria-expanded") === "true";

        trigger.setAttribute(
            "aria-expanded",
            !expanded
        );

        body.classList.toggle("open");
    });
});

// FORMULÁRIO
const form = document.getElementById("contactForm");
const success = document.getElementById("formSuccess");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        success.classList.add("visible");

        setTimeout(() => {
            success.classList.remove("visible");
        }, 4000);

        form.reset();
    });
}