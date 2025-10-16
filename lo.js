const body = document.body;
const sky = document.getElementById("sky");
const toggleBtn = document.getElementById("toggleMode");

let isNight = false;
let stars = [];

// 🌞 Sun
const sun = document.createElement("div");
sun.style.width = "80px";
sun.style.height = "80px";
sun.style.borderRadius = "50%";
sun.style.background = "yellow";
sun.style.position = "absolute";
sun.style.top = "60px";
sun.style.left = "50%";
sun.style.transform = "translateX(-50%)";
sky.appendChild(sun);

// 🌙 Moon
const moon = document.createElement("div");
moon.style.width = "70px";
moon.style.height = "70px";
moon.style.borderRadius = "50%";
moon.style.background = "#ddd";
moon.style.position = "absolute";
moon.style.top = "60px";
moon.style.left = "50%";
moon.style.transform = "translateX(-50%)";
moon.style.display = "none";
sky.appendChild(moon);

// 🌌 Generate Stars
function createStars() {
  for (let i = 0; i < 50; i++) {
    let star = document.createElement("div");
    star.style.width = "3px";
    star.style.height = "3px";
    star.style.background = "white";
    star.style.borderRadius = "50%";
    star.style.position = "absolute";
    star.style.top = Math.random() * window.innerHeight + "px";
    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.opacity = Math.random();
    sky.appendChild(star);
    stars.push(star);
  }
}

// ✨ Twinkle Effect
function twinkleStars() {
  stars.forEach(star => {
    star.style.opacity = Math.random();
  });
}
setInterval(twinkleStars, 1000);

// 🌗 Toggle Mode
toggleBtn.addEventListener("click", () => {
  isNight = !isNight;
  if (isNight) {
    body.style.background = "linear-gradient(to bottom, #0a0a2a, #000)";
    sun.style.display = "none";
    moon.style.display = "block";
    createStars();
    toggleBtn.innerText = "Light Mode";
  } else {
    body.style.background = "linear-gradient(to bottom, #87ceeb, #fff)";
    sun.style.display = "block";
    moon.style.display = "none";
    stars.forEach(s => s.remove());
    stars = [];
    toggleBtn.innerText = "Dark Mode";
  }
});

 const toggle = document.getElementById("toggleMode");
    toggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      toggle.textContent =
        document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
    });
    