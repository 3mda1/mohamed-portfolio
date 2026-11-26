
"use strict";

// ======================================
// MOHAMED PORTFOLIO - INTERACTIVE SYSTEM
// ======================================


// 1. PRELOADER

const preloader = document.getElementById("preloader");

function hidePreloader() {
    if (preloader) {
        preloader.classList.add("hide");
    }
}

window.addEventListener("load", () => {
    setTimeout(hidePreloader, 500);
});

// Prevent loader from remaining visible if loading is delayed.
setTimeout(hidePreloader, 4000);


// 2. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );
});

navLinks?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");
    });
});


// 3. DARK / LIGHT THEME

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

function updateThemeIcon() {
    const isLight =
        document.documentElement.getAttribute("data-theme") === "light";

    if (themeToggle) {
        themeToggle.textContent = isLight ? "☾" : "☼";
    }
}

if (savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
}

updateThemeIcon();

themeToggle?.addEventListener("click", () => {
    const isLight =
        document.documentElement.getAttribute("data-theme") === "light";

    if (isLight) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("portfolio-theme", "dark");
    } else {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("portfolio-theme", "light");
    }

    updateThemeIcon();
});


// 4. SCROLL PROGRESS

const scrollProgress = document.getElementById("scrollProgress");

function updateScrollProgress() {
    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

    if (scrollProgress) {
        scrollProgress.style.width = `${progress}%`;
    }
}

window.addEventListener("scroll", updateScrollProgress, {
    passive: true
});

updateScrollProgress();


// 5. REVEAL ON SCROLL

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// 6. MOUSE GLOW

const mouseGlow = document.getElementById("mouseGlow");

if (mouseGlow && window.matchMedia("(pointer: fine)").matches) {

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let glowX = mouseX;
    let glowY = mouseY;

    window.addEventListener("mousemove", event => {
        mouseX = event.clientX;
        mouseY = event.clientY;
    }, {
        passive: true
    });

    function animateGlow() {

        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;

        mouseGlow.style.left = `${glowX}px`;
        mouseGlow.style.top = `${glowY}px`;

        requestAnimationFrame(animateGlow);
    }

    animateGlow();
}


// 7. TYPING EFFECT

const typingText = document.getElementById("typingText");

const roles = [
    "Frontend Developer",
    "Data Analytics Enthusiast",
    "UI Developer",
    "Creative Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent =
        currentRole.substring(0, charIndex);

    let speed = deleting ? 40 : 85;

    if (!deleting && charIndex === currentRole.length) {
        speed = 1600;
        deleting = true;

    } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 350;
    }

    setTimeout(typeEffect, speed);
}

if (typingText) {
    typeEffect();
}


// 8. 3D TILT EFFECT

const tiltCards = document.querySelectorAll("[data-tilt]");

if (window.matchMedia("(pointer: fine)").matches) {

    tiltCards.forEach(card => {

        card.addEventListener("mousemove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX =
                ((y - centerY) / centerY) * -3;

            const rotateY =
                ((x - centerX) / centerX) * 3;

            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-4px)
            `;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = `
                perspective(1000px)
                rotateX(0deg)
                rotateY(0deg)
                translateY(0)
            `;

        });

    });

}


// 9. ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(
    ".nav-links a[href^='#']"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const currentId = entry.target.id;

                navItems.forEach(link => {

                    const isActive =
                        link.getAttribute("href") === `#${currentId}`;

                    link.classList.toggle("active", isActive);

                });

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

}


// 10. COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
