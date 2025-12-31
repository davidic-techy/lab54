// --- 1. SYSTEM BOOT SEQUENCE ---
window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");

  // Simulate system checks
  setTimeout(() => {
    loader.classList.add("hidden");
    initAnimations(); // Start main site animations after load
  }, 2200);
});

// --- 2. CUSTOM CURSOR LOGIC ---
const cursor = document.querySelector(".cursor");
const follower = document.querySelector(".cursor-follower");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

  // Slight delay for the follower to create fluid feel
  setTimeout(() => {
    follower.style.left = e.clientX - 20 + "px"; // -20 to center (width is 40)
    follower.style.top = e.clientY - 20 + "px";
  }, 50);
});

// --- 3. BACKGROUND PARTICLE NETWORK (Canvas) ---
const canvas = document.getElementById("neural-canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.5;
    this.speedX = Math.random() * 0.5 - 0.25;
    this.speedY = Math.random() * 0.5 - 0.25;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.size > 0.2) this.size -= 0.005; // Pulse effect logic could go here
    if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
    if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
  }
  draw() {
    ctx.fillStyle = "rgba(0, 240, 255, 0.3)"; // Bio-Blue
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  for (let i = 0; i < 60; i++) {
    particles.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();

    // Connect particles if close (Neural Network effect)
    for (let j = i; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 100) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0, 240, 255, ${0.1 - distance / 1000})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// Resize Handler
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// --- 4. TEXT REVEAL ANIMATION ---
function initAnimations() {
  const text = document.querySelector(".reveal-text");
  text.style.opacity = "1";
  text.style.transform = "translateY(0)";
}

// --- 5. CINEMATIC PAGE TRANSITIONS ---
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".transition-link");

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault(); // Stop the immediate hard jump
      const target = link.getAttribute("href");

      // 1. Fade out the current page
      document.body.classList.add("fade-out");

      // 2. Wait for the fade to finish (500ms), then go to new page
      setTimeout(() => {
        window.location.href = target;
      }, 500);
    });
  });
});

// --- 6. SCROLL OBSERVER (REVEAL SECTIONS) ---
const observerOptions = {
  threshold: 0.2, // Trigger when 20% of the item is visible
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, observerOptions);

document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
  observer.observe(el);
});
