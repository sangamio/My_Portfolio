// ================= 00. SETTINGS =================

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const escapeHTML = (value = "") =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);


// ================= TECHNOLOGY LOGOS =================

const techIcons = {
    "Python": "devicon-python-plain colored",
    "HTML": "devicon-html5-plain colored",
    "CSS": "devicon-css3-plain colored",
    "JavaScript": "devicon-javascript-plain colored",
    "Bootstrap": "devicon-bootstrap-plain colored",
    "React.js": "devicon-react-original colored",
    "React": "devicon-react-original colored",
    "Django": "devicon-django-plain",
    "Flask": "devicon-flask-original",
    "MySQL": "devicon-mysql-original colored",
    "SQL": "bi bi-database",
    "NoSQL": "bi bi-database-fill",
    "GenAI": "bi bi-stars",
    "Groq API": "bi bi-cpu",
    "MediaPipe": "bi bi-camera-video",
    "Git": "devicon-git-plain colored",
    "GitHub": "bi bi-github",
    "VS Code": "devicon-vscode-plain colored",
    "Tailwind CSS": "devicon-tailwindcss-original colored",
    "Railway": "bi bi-cloud",
    "Vercel": "devicon-vercel-original",
    "Docker": "devicon-docker-plain colored",
    "Kubernetes": "devicon-kubernetes-plain colored",
};

function createTags(technologies = []) {
    return technologies.map(tech => `
        <span class="tag">
            ${techIcons[tech] 
                ? `<i class="${techIcons[tech]}" aria-hidden="true"></i>`
                : ""}
            ${escapeHTML(tech)}
        </span>
    `).join("");
}


// ================= 01. HOME =================

document.getElementById("hero-name").textContent = profile.name;

document.getElementById("hero-role").textContent = profile.role;

document.getElementById("hero-github").href = profile.github;


// ================= TYPING ANIMATION =================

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


// ================= 02. ABOUT =================

document.getElementById("about-text").textContent =
    profile.about.trim();


// ================= 03. SKILLS =================

const categoryIcons = {
    "Programming": "bi bi-code-slash",
    "Frontend": "bi bi-window",
    "Backend": "bi bi-server",
    "Database": "bi bi-database",
    "Artificial Intelligence": "bi bi-cpu",
    "Tools": "bi bi-tools"
};

const skillsGrid = document.getElementById("skills-grid");

Object.entries(profile.skills).forEach(([category, skills]) => {

    const column = document.createElement("div");

    column.className = "col";

    column.innerHTML = `
        <div class="card skill-card h-100">

            <h3>
                <i class="${categoryIcons[category] || "bi bi-code"}"></i>
                ${escapeHTML(category)}
            </h3>

            <div class="tags">
                ${createTags(skills)}
            </div>

        </div>
    `;

    skillsGrid.appendChild(column);
});


// ================= 04. PROJECTS =================

const projectGrid = document.getElementById("project-grid");

if (profile.projects.length === 0) {

    projectGrid.innerHTML = `
        <div class="col">
            <div class="card empty-state">
                Projects will be added soon.
            </div>
        </div>
    `;
}

profile.projects.forEach(project => {

    const column = document.createElement("div");

    column.className = "col";

    column.innerHTML = `
        <div class="card project-card h-100">

            ${project.image ? `
                <img src="${escapeHTML(project.image)}"
                     alt="${escapeHTML(project.title)}"
                     loading="lazy">
            ` : ""}

            <h3>${escapeHTML(project.title)}</h3>

            <p>${escapeHTML(project.description)}</p>

            <div class="tags">
                ${createTags(project.technologies)}
            </div>

            <div class="d-flex flex-wrap gap-2 mt-auto">

                ${project.github ? `
                    <a href="${escapeHTML(project.github)}"
                       class="btn btn-outline-mint"
                       target="_blank"
                       rel="noopener noreferrer">

                        <i class="bi bi-github"></i>
                        GitHub

                    </a>
                ` : ""}

                ${project.live ? `
                    <a href="${escapeHTML(project.live)}"
                       class="btn btn-mint"
                       target="_blank"
                       rel="noopener noreferrer">

                        Live Demo
                        <i class="bi bi-box-arrow-up-right"></i>

                    </a>
                ` : ""}

            </div>

        </div>
    `;

    projectGrid.appendChild(column);
});


// ================= 05. EXPERIENCE =================

const experienceList = document.getElementById("experience-list");

profile.experience.forEach(item => {

    const column = document.createElement("div");

    column.className = "col-12";

    column.innerHTML = `
        <div class="card experience-card">

            <div class="d-flex align-items-center
                        justify-content-between flex-wrap gap-3">

                <div class="d-flex align-items-center gap-3">

                    <span class="section-icon">
                        <i class="bi bi-briefcase"></i>
                    </span>

                    <h3>${escapeHTML(item.role)}</h3>

                </div>

                <span class="experience-duration">
                    <i class="bi bi-calendar3"></i>
                    ${escapeHTML(item.duration)}
                </span>

            </div>

            <h4>${escapeHTML(item.company)} | Internship</h4>

            <p>${escapeHTML(item.description)}</p>

            <div class="tags">
                ${createTags(item.technologies)}
            </div>

        </div>
    `;

    experienceList.appendChild(column);
});


// ================= 06. EDUCATION =================

const educationList = document.getElementById("education-list");

profile.education.forEach(education => {

    const column = document.createElement("div");

    column.className = "col";

    column.innerHTML = `
        <div class="card education-card h-100">

            <div class="d-flex align-items-center
                        justify-content-between flex-wrap gap-2">

                <span class="section-icon">
                    <i class="bi bi-mortarboard"></i>
                </span>

                ${education.year ? `
                    <span class="education-date">
                        ${escapeHTML(education.year)}
                    </span>
                ` : ""}

            </div>

            <h3>${escapeHTML(education.college)}</h3>

            <p>${escapeHTML(education.degree)}</p>

            <div class="education-meta d-flex
                        justify-content-between
                        align-items-center mt-auto">

                <span>Academic Result</span>

                <strong class="education-grade">
                    ${escapeHTML(education.grade)}
                </strong>

            </div>

        </div>
    `;

    educationList.appendChild(column);
});


// ================= 07. ACHIEVEMENTS =================

// Achievement cards are defined in index.html.


// ================= 08. CODING PROFILES =================

const profileLinks = document.getElementById("profile-links");

const codingIcons = {
    "GitHub": '<i class="bi bi-github"></i>',
    "LeetCode": '<img src="https://cdn.simpleicons.org/leetcode/FFA116" width="24">',
    "GeeksforGeeks": '<img src="https://cdn.simpleicons.org/geeksforgeeks/2F8D46" width="24">',
    "HackerRank": '<img src="https://cdn.simpleicons.org/hackerrank/2EC866" width="24">',
    "Codeforces": '<img src="https://cdn.simpleicons.org/codeforces/1F8ACB" width="24">',
    "CodeChef": '<img src="https://cdn.simpleicons.org/codechef/D7BFA7" width="24">',
    "HackerEarth": '<img src="https://cdn.simpleicons.org/hackerearth/7295FF" width="24">',
    "CodeRide": '<img src="https://cdn.simpleicons.org/coderide/2F8D46" width="24">',
};

profile.profiles.forEach(item => {

    const column = document.createElement("div");

    column.className = "col";

    column.innerHTML = `
        <a class="card profile-link h-100"
           href="${escapeHTML(item.url)}"
           target="_blank"
           rel="noopener noreferrer">

            <span class="section-icon">
                ${codingIcons[item.name] || '<i class="bi bi-code"></i>'}
            </span>

            ${escapeHTML(item.name)}

            <i class="bi bi-arrow-up-right arrow"></i>

        </a>
    `;

    profileLinks.appendChild(column);
});


// ================= 09. CONTACT =================

const contactLinks = document.getElementById("contact-links");

function addContact(name, url, icon) {

    if (!url) return;

    const link = document.createElement("a");

    link.href = url;

    link.className = "btn btn-outline-mint contact-link";

    link.rel = "noopener noreferrer";

    if (url.startsWith("https://")) {
        link.target = "_blank";
    }

    link.innerHTML = `
        <span class="contact-label">
            <i class="${icon}"></i>
            ${escapeHTML(name)}
        </span>

        <i class="bi bi-arrow-up-right"></i>
    `;

    contactLinks.appendChild(link);
}

addContact("GitHub", profile.github, "bi bi-github");

addContact("LinkedIn", profile.linkedin, "bi bi-linkedin");

if (profile.email) {

    addContact(
        "Email",
        "mailto:" + profile.email,
        "bi bi-envelope"
    );
}


// ================= 10. NAVIGATION =================

const navigation = document.getElementById("navigation");

const navLinks = navigation.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (window.bootstrap &&
            navigation.classList.contains("show")) {

            bootstrap.Collapse.getOrCreateInstance(
                navigation,
                { toggle: false }
            ).hide();
        }
    });
});

function updateNavigation() {

    let activeLink = navLinks[0];

    navLinks.forEach(link => {

        const section = document.querySelector(link.hash);

        if (section &&
            section.getBoundingClientRect().top < 150) {

            activeLink = link;
        }
    });

    if (window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5) {

        activeLink = navLinks[navLinks.length - 1];
    }

    navLinks.forEach(link => {

        const isActive = link === activeLink;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

window.addEventListener("scroll", updateNavigation, {
    passive: true
});

window.addEventListener("resize", updateNavigation);

updateNavigation();


// ================= 11. SCROLL ANIMATION =================

if (!reducedMotion && "IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }
        });

    }, { threshold: 0.08 });

    document.querySelectorAll(".section .container")
        .forEach(section => {

            section.classList.add("reveal");

            observer.observe(section);
        });
}


// ================= 12. CANVAS SETTINGS =================

const starsCanvas = document.getElementById("stars");
const starsCtx = starsCanvas.getContext("2d");

const orbitCanvas = document.getElementById("skill-orbit");
const orbitCtx = orbitCanvas.getContext("2d");

function fitCanvas(canvas, context) {

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    return { width, height };
}

let starsSize;
let orbitSize;


// ================= 12.1 PARTICLE BACKGROUND =================

const particles = Array.from({ length: 100 }, () => ({

    x: Math.random(),

    y: Math.random(),

    radius: Math.random() * 1.5 + 0.3,

    phase: Math.random() * Math.PI * 2

}));

function drawParticles(time = 0) {

    const { width, height } = starsSize;

    starsCtx.clearRect(0, 0, width, height);

    particles.forEach(particle => {

        const opacity = 0.2 +
            Math.sin(time * 0.001 + particle.phase) * 0.15;

        starsCtx.beginPath();

        starsCtx.arc(
            particle.x * width,
            particle.y * height,
            particle.radius,
            0,
            Math.PI * 2
        );

        starsCtx.fillStyle = `rgba(70, 214, 168, ${opacity})`;

        starsCtx.fill();
    });
}


// ================= 13. TECH SOLAR SYSTEM =================

const planets = [
    {
        name: "Django",
        orbit: 120,
        size: 12,
        color: "#36d399",
        dark: "#064e3b",
        speed: 0.45,
        phase: 0
    },
    {
        name: "Flask",
        orbit: 120,
        size: 12,
        color: "#d0d8df",
        dark: "#374151",
        speed: 0.45,
        phase: 2.09
    },
    {
        name: "React",
        orbit: 120,
        size: 15,
        color: "#61dafb",
        dark: "#123b91",
        speed: 0.45,
        phase: 4.19
    },
    {
        name: "JavaScript",
        orbit: 240,
        size: 13,
        color: "#f7df1e",
        dark: "#92600b",
        speed: 0.22,
        phase: 0
    },
    {
        name: "SQL",
        orbit: 240,
        size: 16,
        color: "#e2bb80",
        dark: "#805331",
        speed: 0.22,
        phase: 1.57
    },
    {
        name: "NoSQL",
        orbit: 240,
        size: 13,
        color: "#a78bfa",
        dark: "#4338ca",
        speed: 0.22,
        phase: 3.14
    },
    {
        name: "GenAI",
        orbit: 240,
        size: 15,
        color: "#22d3ee",
        dark: "#164e63",
        speed: 0.22,
        phase: 4.71
    }
];

const spaceStars = Array.from({ length: 100 }, () => ({

    x: Math.random(),

    y: Math.random(),

    radius: Math.random() * 1.2 + 0.2,

    opacity: Math.random() * 0.5 + 0.1

}));

function drawSphere(x, y, radius, light, dark) {

    const gradient = orbitCtx.createRadialGradient(
        x - radius * 0.35,
        y - radius * 0.4,
        radius * 0.1,
        x,
        y,
        radius
    );

    gradient.addColorStop(0, "#ffffff");
    gradient.addColorStop(0.25, light);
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

function drawSolarSystem(time = 0) {

    const { width, height } = orbitSize;

    if (!width || !height) return;

    orbitCtx.clearRect(0, 0, width, height);

    const scale = Math.min(width / 590, height / 360);

    const t = reducedMotion ? 0 : time * 0.001;

    const tilt = -0.22;

    // Background stars

    spaceStars.forEach(star => {

        orbitCtx.beginPath();

        orbitCtx.arc(
            star.x * width,
            star.y * height,
            star.radius,
            0,
            Math.PI * 2
        );

        orbitCtx.fillStyle =
            `rgba(220, 240, 255, ${star.opacity})`;

        orbitCtx.fill();
    });

    orbitCtx.save();

    orbitCtx.translate(width / 2, height / 2);

    orbitCtx.scale(scale, scale);

    // Orbital paths

    [120, 240].forEach(radius => {

        orbitCtx.beginPath();

        orbitCtx.ellipse(
            0,
            0,
            radius,
            radius * 0.48,
            tilt,
            0,
            Math.PI * 2
        );

        orbitCtx.strokeStyle = "rgba(70,214,168,0.15)";

        orbitCtx.lineWidth = 1;

        orbitCtx.stroke();
    });

    // Python sun glow

    const glow = orbitCtx.createRadialGradient(
        0, 0, 15,
        0, 0, 75
    );

    glow.addColorStop(0, "#ffbb0066");

    glow.addColorStop(1, "transparent");

    orbitCtx.fillStyle = glow;

    orbitCtx.fillRect(-75, -75, 150, 150);

    // Python sun

    drawSphere(0, 0, 30, "#ffdf70", "#ff7300");

    orbitCtx.fillStyle = "#231500";

    orbitCtx.font = "bold 14px Outfit, sans-serif";

    orbitCtx.textAlign = "center";

    orbitCtx.textBaseline = "middle";

    orbitCtx.fillText("Python", 0, 0);

    // Orbiting planets

    planets.forEach(planet => {

        const angle = t * planet.speed + planet.phase;

        const ox = Math.cos(angle) * planet.orbit;

        const oy = Math.sin(angle) * planet.orbit * 0.48;

        const x = ox * Math.cos(tilt) -
                  oy * Math.sin(tilt);

        const y = ox * Math.sin(tilt) +
                  oy * Math.cos(tilt);

        // Saturn-style orbit ring

        if (planet.name === "SQL") {

            orbitCtx.beginPath();

            orbitCtx.ellipse(
                x, y,
                27, 9,
                -0.35,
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

        // React moon

        if (planet.name === "React") {

            const moonX = x + Math.cos(t * 2) * 25;

            const moonY = y + Math.sin(t * 2) * 14;

            drawSphere(
                moonX,
                moonY,
                4,
                "#e2e8f0",
                "#64748b"
            );
        }

        // Planet names

        orbitCtx.font =
            `${Math.max(12, 10 / scale)}px Inter, sans-serif`;

        orbitCtx.fillStyle = "#ffffff";

        orbitCtx.textAlign = "center";

        orbitCtx.textBaseline = "top";

        orbitCtx.fillText(
            planet.name,
            x,
            y + planet.size + 7
        );
    });

    orbitCtx.restore();
}


// ================= 14. CANVAS ANIMATION =================

function resizeCanvases() {

    starsSize = fitCanvas(starsCanvas, starsCtx);

    orbitSize = fitCanvas(orbitCanvas, orbitCtx);

    drawParticles();

    drawSolarSystem();
}

resizeCanvases();

window.addEventListener("resize", resizeCanvases);

if ("ResizeObserver" in window) {

    const resizeObserver = new ResizeObserver(resizeCanvases);

    resizeObserver.observe(starsCanvas.parentElement);

    resizeObserver.observe(orbitCanvas.parentElement);
}

function animate(time) {

    drawParticles(time);

    drawSolarSystem(time);

    requestAnimationFrame(animate);
}

if (!reducedMotion) {

    requestAnimationFrame(animate);
}


// ================= 15. FOOTER =================

document.getElementById("copyright").textContent =
    `© ${new Date().getFullYear()} ${profile.name}. All rights reserved.`;