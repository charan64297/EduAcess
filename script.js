// Offline resource data


const data = [
  { title: "Learn Python", category: "Technology", file: "assets/python.pdf" },
  { title: "Basic Physics", category: "Science", file: "assets/Modern_Physics_for_Scientists_and_Engineers.pdf" },
  { title: "AI for Everyone", category: "Technology", file: "assets/Introduction_of_AI.pdf" }
];

// Splash Screen
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("splash").style.display = "none";
    document.querySelector(".page-wrapper").classList.remove("hidden");
  }, 2000);
});

const container = document.getElementById("resourcesContainer");
const searchBar = document.getElementById("searchBar");
const categoryButtons = document.getElementById("categoryButtons");

function displayResources(list) {
  container.innerHTML = "";
  list.forEach((item, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.animationDelay = `${i * 0.1}s`;
    card.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.category}</p>
      <a href="${item.file}" target="_blank">Open Resource</a>
    `;
    container.appendChild(card);
  });
}

// Categories
const categories = ["All", ...new Set(data.map(d => d.category))];
categoryButtons.innerHTML = categories.map(c => `<button class="category-btn">${c}</button>`).join("");
let currentCategory = "All";

function updateDisplay() {
  const searchTerm = searchBar.value.toLowerCase();
  const filtered = data.filter(
    d =>
      (currentCategory === "All" || d.category === currentCategory) &&
      (d.title.toLowerCase().includes(searchTerm) || d.category.toLowerCase().includes(searchTerm))
  );
  displayResources(filtered);
}

document.querySelectorAll(".category-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.textContent;
    updateDisplay();
  });
});
searchBar.addEventListener("input", updateDisplay);
document.querySelector(".category-btn").classList.add("active");
displayResources(data);

// Dark Mode with animation
const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}
themeToggle.addEventListener("click", () => {
  themeToggle.classList.add("spin");
  setTimeout(() => themeToggle.classList.remove("spin"), 700);
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  localStorage.setItem("darkMode", dark);
  themeToggle.textContent = dark ? "☀️" : "🌙";
});

// Customize Panel
const customizeBtn = document.getElementById("customizeBtn");
const panel = document.getElementById("themePanel");
const saveBtn = document.getElementById("saveTheme");
const closeBtn = document.getElementById("closePanel");

customizeBtn.onclick = () => panel.classList.remove("hidden");
closeBtn.onclick = () => panel.classList.add("hidden");
panel.addEventListener("click", e => { if (e.target.id === "themePanel") panel.classList.add("hidden"); });

saveBtn.onclick = () => {
  const theme = {
    lightBg: document.getElementById("lightBg").value,
    darkBg: document.getElementById("darkBg").value,
    accent: document.getElementById("accent").value
  };
  for (const key in theme) {
    document.documentElement.style.setProperty(`--${key}`, theme[key]);
  }
  localStorage.setItem("theme", JSON.stringify(theme));
  panel.classList.add("hidden");
  showToast("✅ Theme saved!");
};

// Load saved theme
const savedTheme = JSON.parse(localStorage.getItem("theme"));
if (savedTheme) {
  for (const key in savedTheme) {
    document.documentElement.style.setProperty(`--${key}`, savedTheme[key]);
  }
}

// Toast
function showToast(msg) {
  const toast = document.createElement("div");
  toast.textContent = msg;
  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.right = "20px";
  toast.style.background = "var(--accent)";
  toast.style.color = "white";
  toast.style.padding = "10px 20px";
  toast.style.borderRadius = "6px";
  toast.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
  toast.style.opacity = "0";
  toast.style.transition = "opacity 0.4s ease";
  document.body.appendChild(toast);
  setTimeout(() => (toast.style.opacity = "1"), 100);
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 500);
  }, 2500);
}
// 🎨 Smooth 3D Card Hover (No Vanishing)
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / 15).toFixed(2);
    const rotateY = ((centerX - x) / 15).toFixed(2);
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
  });

  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.6s ease';
    card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  });
});
// 🌌 Floating Particle Background Effect
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
let particlesArray = [];

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // bounce within header area
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = getComputedStyle(document.documentElement)
      .getPropertyValue("--accent")
      .trim();
    ctx.shadowBlur = 10;
    ctx.shadowColor = ctx.fillStyle;
    ctx.fill();
  }
}

function initParticles() {
  particlesArray = [];
  const count = 40;
  for (let i = 0; i < count; i++) {
    particlesArray.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();
// 🌗 Theme Toggle
const themeBtn = document.getElementById('toggleTheme');

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// 🧠 Load saved theme on page open
window.addEventListener('load', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeBtn.textContent = "☀️";
  }
});
