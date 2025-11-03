const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.25,
    rootMargin: "0px 0px -60px 0px",
  }
);

reveals.forEach((el) => observer.observe(el));

const canvas = document.querySelector(".background-canvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

const particles = [];
const PARTICLE_COUNT = Math.min(90, Math.floor((width * height) / 9600));

class Particle {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    this.x = initial ? Math.random() * width : Math.random() < 0.5 ? -20 : width + 20;
    this.y = initial ? Math.random() * height : Math.random() * height;
    this.radius = Math.random() * 1.8 + 0.7;
    this.speed = Math.random() * 0.3 + 0.05;
    this.angle = Math.random() * Math.PI * 2;
    this.hue = Math.random() * 40 + 240;
    this.alpha = Math.random() * 0.3 + 0.08;
  }

  update() {
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    this.angle += (Math.random() - 0.5) * 0.02;

    if (this.x < -50 || this.x > width + 50 || this.y < -50 || this.y > height + 50) {
      this.reset();
    }
  }

  draw() {
    const gradient = ctx.createRadialGradient(
      this.x,
      this.y,
      0,
      this.x,
      this.y,
      this.radius * 12
    );
    gradient.addColorStop(0, `hsla(${this.hue}, 70%, 60%, ${this.alpha})`);
    gradient.addColorStop(1, `hsla(${this.hue + 40}, 85%, 12%, 0)`);

    ctx.beginPath();
    ctx.fillStyle = gradient;
    ctx.arc(this.x, this.y, this.radius * 12, 0, Math.PI * 2);
    ctx.fill();
  }
}

const initParticles = () => {
  particles.length = 0;
  for (let i = 0; i < PARTICLE_COUNT; i += 1) {
    particles.push(new Particle());
  }
};

const render = () => {
  ctx.clearRect(0, 0, width, height);
  particles.forEach((particle) => {
    particle.update();
    particle.draw();
  });
  requestAnimationFrame(render);
};

const handleResize = () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  initParticles();
};

window.addEventListener("resize", handleResize);
initParticles();
render();
