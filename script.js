

// ================= PROFILE DATA =================

document.getElementById("about-text").textContent = profile.about;

const skillsGrid = document.getElementById("skills-grid");

Object.entries(profile.skills).forEach(([category, skills]) => {
    const card = document.createElement("div");
    card.className = "skill-card";

    const heading = document.createElement("h3");
    heading.textContent = category;

    const tags = document.createElement("div");
    tags.className = "tags";

    skills.forEach(skill => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = skill;
        tags.appendChild(tag);
    });

    card.append(heading, tags);
    skillsGrid.appendChild(card);
});


// ================= 03. PROJECTS =================

const projectGrid = document.getElementById("project-grid");

if (profile.projects.length === 0) {
    projectGrid.innerHTML = `
        <div class="empty-state">
            Projects will be added soon.
        </div>
    `;
}

profile.projects.forEach(project => {

    const card = document.createElement("div");
    card.className = "project-card";

    card.innerHTML = `
        <img src="${project.image}" alt="${project.title}">

        <h3>${project.title}</h3>

        <p>${project.description}</p>

        <div class="tags">
            ${project.technologies.map(tech =>
                `<span class="tag">${tech}</span>`
            ).join("")}
        </div>

        <div class="hero-actions">
            ${project.github ? `
                <a href="${project.github}" 
                   class="button ghost"
                   target="_blank"
                   rel="noopener noreferrer">GitHub</a>
            ` : ""}

            ${project.live ? `
                <a href="${project.live}"
                   class="button primary"
                   target="_blank"
                   rel="noopener noreferrer">Live Demo</a>
            ` : ""}
        </div>
    `;

    projectGrid.appendChild(card);
});



// ================= EXPERIENCE =================

const experienceList = document.getElementById("experience-list");

profile.experience.forEach(item => {

    const card = document.createElement("div");
    card.className = "experience-card";

    card.innerHTML = `
        <div class="experience-top">
            <h3>${item.role}</h3>
            <span class="experience-duration">${item.duration}</span>
        </div>

        <h4>${item.company} | Internship</h4>

        <p>${item.description}</p>

        <div class="tags">
            ${item.technologies.map(tech =>
                `<span class="tag">${tech}</span>`
            ).join("")}
        </div>
    `;

    experienceList.appendChild(card);
});

// ================= 05. EDUCATION =================

const educationList = document.getElementById("education-list");

profile.education.forEach(education => {

    const card = document.createElement("div");
    card.className = "education-card";

    card.innerHTML = `
        <div class="education-top">
            <span class="education-icon">🎓</span>
            <span class="education-date">${education.year}</span>
        </div>

        <h3>${education.college}</h3>
        <p>${education.degree}</p>

        <div class="education-meta">
            <span>Academic Result</span>
            <strong class="education-grade">${education.grade}</strong>
        </div>
    `;

    educationList.appendChild(card);
});


// ================= CODING PROFILES =================

const profileLinks = document.getElementById("profile-links");

profile.profiles.forEach(item => {
    const link = document.createElement("a");

    link.className = "profile-link";
    link.href = item.url;
    link.textContent = item.name;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    profileLinks.appendChild(link);
});


// ================= CONTACT =================

const contactLinks = document.getElementById("contact-links");

function addContact(name, url) {
    if (!url) return;

    const link = document.createElement("a");

    link.href = url;
    link.className = "button ghost";
    link.textContent = name;
    link.rel = "noopener noreferrer";

    if (url.startsWith("https://")) {
        link.target = "_blank";
    }

    contactLinks.appendChild(link);
}

addContact("GitHub", profile.github);
addContact("LinkedIn", profile.linkedin);

if (profile.email) {
    addContact("Email", "mailto:" + profile.email);
}


// ================= TYPING ANIMATION =================

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const words = [
    "Python Developer",
    "Full Stack Developer",
    "Generative AI Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const word = words[wordIndex];

    document.getElementById("typed").textContent =
        word.substring(0, charIndex);

    if (!deleting && charIndex === word.length) {
        deleting = true;
        setTimeout(typeEffect, 1500);
        return;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 300);
        return;
    }

    charIndex += deleting ? -1 : 1;

    setTimeout(typeEffect, deleting ? 40 : 90);
}

if (reducedMotion) {
    document.getElementById("typed").textContent = words[0];
} else {
    typeEffect();
}


// ================= MOBILE NAVIGATION =================

const menu = document.querySelector(".menu-toggle");
const navigation = document.getElementById("navigation");

menu.addEventListener("click", () => {
    const open = navigation.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(open));
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
    });
});


// ================= ACTIVE NAVIGATION =================

const navLinks = document.querySelectorAll("nav a");

function updateNavigation() {
    let activeLink = navLinks[0];

    navLinks.forEach(link => {
        const section = document.querySelector(link.hash);

        if (section && section.getBoundingClientRect().top < 150) {
            activeLink = link;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle("active", link === activeLink);
    });
}

window.addEventListener("scroll", updateNavigation, {
    passive: true
});

updateNavigation();


// ================= 3D LAPTOP =================

const scene = document.getElementById("scene");
const rig = document.getElementById("rig");

if (!reducedMotion) {
    scene.addEventListener("mousemove", event => {
        const rect = scene.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        rig.style.setProperty("--ry", `${-13 + x * 25}deg`);
        rig.style.setProperty("--rx", `${3 - y * 20}deg`);
    });

    scene.addEventListener("mouseleave", () => {
        rig.style.setProperty("--ry", "-13deg");
        rig.style.setProperty("--rx", "3deg");
    });
}


// ================= SCROLL ANIMATION =================

const sections = document.querySelectorAll(".section");

if (!reducedMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.classList.add("reveal");
        observer.observe(section);
    });
}


// ================= PARTICLE BACKGROUND =================

const starsCanvas = document.getElementById("stars");
const starsCtx = starsCanvas.getContext("2d");

function resizeStars() {
    starsCanvas.width = starsCanvas.clientWidth;
    starsCanvas.height = starsCanvas.clientHeight;
}

resizeStars();

window.addEventListener("resize", resizeStars);

const particles = Array.from({ length: 100 }, () => ({
    x: Math.random(),
    y: Math.random(),
    radius: Math.random() * 1.7 + 0.3,
    phase: Math.random() * 6.28
}));

function animateStars(time = 0) {
    starsCtx.clearRect(
        0, 0, starsCanvas.width, starsCanvas.height
    );

    particles.forEach(particle => {
        const opacity =
            0.2 + Math.sin(time * 0.001 + particle.phase) * 0.15;

        starsCtx.beginPath();

        starsCtx.arc(
            particle.x * starsCanvas.width,
            particle.y * starsCanvas.height,
            particle.radius,
            0,
            Math.PI * 2
        );

        starsCtx.fillStyle = `rgba(70, 214, 168, ${opacity})`;
        starsCtx.fill();
    });

    if (!reducedMotion) {
        requestAnimationFrame(animateStars);
    }
}

animateStars();


// ================= 3D SKILLS ORBIT =================

// ================= 04.1 TECH SOLAR SYSTEM =================

const orbitCanvas = document.getElementById("skill-orbit");
const orbitCtx = orbitCanvas.getContext("2d");

const planets = [
    { name: "Django", orbit: 120, size: 12, color: "#36d399", dark: "#064e3b", speed: 0.45, phase: 0 },

    { name: "Flask", orbit: 120, size: 12, color: "#d0d8df", dark: "#374151", speed: 0.45, phase: 2.09 },

    { name: "React", orbit: 120, size: 15, color: "#61dafb", dark: "#123b91", speed: 0.45, phase: 4.19 },

    { name: "JavaScript", orbit: 240, size: 13, color: "#f7df1e", dark: "#92600b", speed: 0.22, phase: 0 },

    { name: "SQL", orbit: 240, size: 16, color: "#e2bb80", dark: "#805331", speed: 0.22, phase: 1.57 },

    { name: "NoSQL", orbit: 240, size: 13, color: "#a78bfa", dark: "#4338ca", speed: 0.22, phase: 3.14 },

    { name: "GenAI", orbit: 240, size: 15, color: "#22d3ee", dark: "#164e63", speed: 0.22, phase: 4.71 }
];

const spaceStars = Array.from({ length: 130 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() * 1.4,
    opacity: Math.random() * 0.7 + 0.2
}));

function drawSphere(x, y, radius, light, dark) {
    const gradient = orbitCtx.createRadialGradient(
        x - radius * 0.35,
        y - radius * 0.4,
        1,
        x, y, radius
    );

    gradient.addColorStop(0, light);
    gradient.addColorStop(0.5, light);
    gradient.addColorStop(1, dark);

    orbitCtx.save();
    orbitCtx.shadowColor = light;
    orbitCtx.shadowBlur = 12;

    orbitCtx.beginPath();
    orbitCtx.arc(x, y, radius, 0, Math.PI * 2);
    orbitCtx.fillStyle = gradient;
    orbitCtx.fill();

    orbitCtx.restore();
}

function resizeOrbit() {
    const dpr = window.devicePixelRatio || 1;

    orbitCanvas.width = orbitCanvas.clientWidth * dpr;
    orbitCanvas.height = orbitCanvas.clientHeight * dpr;

    drawSolarSystem(0);
}

function drawSolarSystem(time = 0) {
    const w = orbitCanvas.width;
    const h = orbitCanvas.height;

    orbitCtx.setTransform(1, 0, 0, 1, 0, 0);
    orbitCtx.clearRect(0, 0, w, h);

    const scale = Math.min(w / 640, h / 400);
    const t = reducedMotion ? 0 : time * 0.001;
    const tilt = -0.22;

    orbitCtx.translate(w / 2, h / 2);
    orbitCtx.scale(scale, scale);

    // Stars

    spaceStars.forEach(star => {
        orbitCtx.beginPath();

        orbitCtx.arc(
            (star.x - 0.5) * w / scale,
            (star.y - 0.5) * h / scale,
            star.size,
            0,
            Math.PI * 2
        );

        orbitCtx.fillStyle =
            `rgba(220, 240, 255, ${star.opacity})`;

        orbitCtx.fill();
    });

    // Planet orbits

[120, 240].forEach(radius => {
    orbitCtx.beginPath();

    orbitCtx.ellipse(
        0, 0,
        radius,
        radius * 0.48,
        tilt,
        0,
        Math.PI * 2
    );

    orbitCtx.strokeStyle = "rgba(100,180,255,0.12)";
    orbitCtx.lineWidth = 1;
    orbitCtx.stroke();
});
    // Sun glow

    const glow = orbitCtx.createRadialGradient(
        0, 0, 15, 0, 0, 75
    );

    glow.addColorStop(0, "#ffbb0066");
    glow.addColorStop(1, "transparent");

    orbitCtx.fillStyle = glow;
    orbitCtx.fillRect(-75, -75, 150, 150);

    // Python Sun

    drawSphere(0, 0, 30, "#ffdf70", "#ff7300");

    orbitCtx.fillStyle = "#231500";
    orbitCtx.font = "bold 14px Outfit, sans-serif";
    orbitCtx.textAlign = "center";
    orbitCtx.textBaseline = "middle";
    orbitCtx.fillText("Python", 0, 0);

    // Rotating planets

    planets.forEach((planet, index) => {

        const angle = t * planet.speed + planet.phase;

        const ox = Math.cos(angle) * planet.orbit;
        const oy = Math.sin(angle) * planet.orbit * 0.48;

        const x = ox * Math.cos(tilt) - oy * Math.sin(tilt);
        const y = ox * Math.sin(tilt) + oy * Math.cos(tilt);

        // Saturn-style ring

        if (planet.name === "SQL") {
            orbitCtx.beginPath();

            orbitCtx.ellipse(
                x, y, 27, 9, -0.35,
                0, Math.PI * 2
            );

            orbitCtx.strokeStyle = "#ddb98a";
            orbitCtx.lineWidth = 3;
            orbitCtx.stroke();
        }

        drawSphere(
            x, y,
            planet.size,
            planet.color,
            planet.dark
        );

        // Moon around React

        if (planet.name === "React") {
            const moonX = x + Math.cos(t * 2) * 25;
            const moonY = y + Math.sin(t * 2) * 14;

            drawSphere(
                moonX, moonY, 4,
                "#e2e8f0", "#64748b"
            );
        }

        // Technology name

        orbitCtx.font = "bold 12px Inter, sans-serif";
        orbitCtx.fillStyle = "#ffffff";
        orbitCtx.textAlign = "center";

        orbitCtx.fillText(
            planet.name,
            x,
            y + planet.size + 12
        );
    });
}

function animateOrbit(time) {
    drawSolarSystem(time);

    if (!reducedMotion) {
        requestAnimationFrame(animateOrbit);
    }
}

resizeOrbit();

window.addEventListener("resize", resizeOrbit);

if (!reducedMotion) {
    requestAnimationFrame(animateOrbit);
}

// ================= FOOTER =================

document.getElementById("copyright").textContent =
    `© ${new Date().getFullYear()} ${profile.name}. All rights reserved.`;
