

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


// ================= PROJECTS =================

const projectGrid = document.getElementById("project-grid");

if (profile.projects.length === 0) {
    const message = document.createElement("div");
    message.className = "empty-state";
    message.textContent = "Projects will be added soon.";
    projectGrid.appendChild(message);
}

profile.projects.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    card.append(title, description);

    if (project.github) {
        const github = document.createElement("a");
        github.className = "button ghost";
        github.href = project.github;
        github.textContent = "GitHub";
        github.target = "_blank";
        github.rel = "noopener noreferrer";
        card.appendChild(github);
    }

    if (project.demo) {
        const demo = document.createElement("a");
        demo.className = "button primary";
        demo.href = project.demo;
        demo.textContent = "Live Demo";
        demo.target = "_blank";
        demo.rel = "noopener noreferrer";
        card.appendChild(demo);
    }

    projectGrid.appendChild(card);
});


// ================= EDUCATION =================

const educationList = document.getElementById("education-list");

profile.education.forEach(education => {
    const card = document.createElement("div");
    card.className = "education-card";

    const degree = document.createElement("h3");
    degree.textContent = education.degree;

    const college = document.createElement("p");
    college.textContent = education.college;

    const year = document.createElement("p");
    year.textContent = education.year;

    card.append(degree, college, year);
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

        starsCtx.fillStyle = `rgba(32, 226, 250, ${opacity})`;
        starsCtx.fill();
    });

    if (!reducedMotion) {
        requestAnimationFrame(animateStars);
    }
}

animateStars();


// ================= 3D SKILLS ORBIT =================

const orbitCanvas = document.getElementById("skill-orbit");
const orbitCtx = orbitCanvas.getContext("2d");

function resizeOrbit() {
    orbitCanvas.width = orbitCanvas.clientWidth;
    orbitCanvas.height = orbitCanvas.clientHeight;
}

resizeOrbit();

window.addEventListener("resize", resizeOrbit);

const orbitSkills = [
    "Python", "Django", "Flask",
    "React", "SQL", "NoSQL",
    "GenAI", "JavaScript"
];

let rotation = 0;

function animateOrbit() {
    orbitCtx.clearRect(
        0, 0, orbitCanvas.width, orbitCanvas.height
    );

    const cx = orbitCanvas.width / 2;
    const cy = orbitCanvas.height / 2;

    const radius =
        Math.min(orbitCanvas.width, orbitCanvas.height) * 0.32;

    if (!reducedMotion) rotation += 0.006;

    orbitCtx.beginPath();
    orbitCtx.arc(cx, cy, radius * 0.85, 0, Math.PI * 2);
    orbitCtx.strokeStyle = "rgba(32,226,250,0.25)";
    orbitCtx.stroke();

    orbitSkills.forEach((skill, index) => {
        const angle =
            rotation + index * Math.PI * 2 / orbitSkills.length;

        const depth = (Math.sin(angle) + 1) / 2;

        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius * 0.65;

        const size = 24 + depth * 12;

        orbitCtx.beginPath();
        orbitCtx.arc(x, y, size, 0, Math.PI * 2);

        orbitCtx.fillStyle = "#10304d";
        orbitCtx.fill();

        orbitCtx.strokeStyle = "#20e2fa";
        orbitCtx.stroke();

        orbitCtx.fillStyle = "#ffffff";
        orbitCtx.font = "bold 11px Inter, sans-serif";
        orbitCtx.textAlign = "center";
        orbitCtx.textBaseline = "middle";
        orbitCtx.fillText(skill, x, y);
    });

    orbitCtx.fillStyle = "#20e2fa";
    orbitCtx.font = "bold 19px Outfit, sans-serif";
    orbitCtx.fillText("TECH STACK", cx, cy);

    if (!reducedMotion) {
        requestAnimationFrame(animateOrbit);
    }
}

animateOrbit();


// ================= FOOTER =================

document.getElementById("copyright").textContent =
    `© ${new Date().getFullYear()} ${profile.name}. All rights reserved.`;
