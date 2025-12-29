/* ================================
   ELEMENT REFERENCES
================================ */
const buttons = document.querySelectorAll(".mood-buttons button");
const quoteText = document.getElementById("quoteText");
const soundToggle = document.getElementById("soundToggle");

const audio = new Audio();
audio.loop = true;

/* ================================
   PARTICLE CANVAS SETUP
================================ */
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
let particleColor = "rgba(255,255,255,0.5)";

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

/* Particle constructor */
function Particle() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedY = Math.random() * 0.5 + 0.2;
}

function createParticles(count = 60) {
    particles = [];
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        ctx.fillStyle = particleColor;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        p.y -= p.speedY;
        if (p.y < 0) {
            p.y = canvas.height;
            p.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animateParticles);
}

createParticles();
animateParticles();

/* ================================
   MOOD CONFIGURATION
================================ */
const moodConfig = {
    happy: {
        bgStart: "#ff9a9e",
        bgEnd: "#fad0c4",
        text: "#2b2b2b",
        quote: "Happiness is a direction, not a destination.",
        sound: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    calm: {
        bgStart: "#a1c4fd",
        bgEnd: "#c2e9fb",
        text: "#1f3c88",
        quote: "Peace comes from within. Do not seek it without.",
        sound: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    energetic: {
        bgStart: "#f83600",
        bgEnd: "#f9d423",
        text: "#ffffff",
        quote: "Do it with passion or not at all.",
        sound: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    focus: {
        bgStart: "#232526",
        bgEnd: "#414345",
        text: "#00ffcc",
        quote: "Focus on progress, not perfection.",
        sound: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    }
};

/* ================================
   APPLY MOOD
================================ */
function setMood(mood) {
    const data = moodConfig[mood];
    if (!data) return;

    document.documentElement.style.setProperty("--bg-start", data.bgStart);
    document.documentElement.style.setProperty("--bg-end", data.bgEnd);
    document.documentElement.style.setProperty("--text-color", data.text);

    quoteText.textContent = data.quote;

    audio.src = data.sound;

    particleColor = data.text + "80";

    localStorage.setItem("lastMood", mood);

    if (soundToggle.checked) {
        audio.play();
    }
}

/* ================================
   EVENT LISTENERS
================================ */
buttons.forEach(button => {
    button.addEventListener("click", () => {
        setMood(button.dataset.mood);
    });
});

soundToggle.addEventListener("change", () => {
    localStorage.setItem("soundEnabled", soundToggle.checked);

    if (soundToggle.checked) {
        audio.play();
    } else {
        audio.pause();
    }
});

/* ================================
   RESTORE SAVED STATE
================================ */
window.addEventListener("load", () => {
    const savedMood = localStorage.getItem("lastMood");
    const soundEnabled = localStorage.getItem("soundEnabled") === "true";

    soundToggle.checked = soundEnabled;

    if (savedMood) {
        setMood(savedMood);
    }
});
