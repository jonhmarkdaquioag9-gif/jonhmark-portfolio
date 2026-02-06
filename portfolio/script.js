// Theme Toggle
const toggle = document.getElementById("themeToggle");
if(localStorage.getItem('theme')==='light') {
    document.body.classList.add('dark'); toggle.textContent="☀️";
}
toggle.addEventListener("click", () => {
    document.body.classList.toggle('dark');
    if(document.body.classList.contains('dark')) {
        toggle.textContent="☀️"; localStorage.setItem('theme','light');
    } else { 
        toggle.textContent="🌙"; localStorage.setItem('theme','dark'); 
    }
});

// Calculator Logic
function appendNumber(n){ document.getElementById('display').value += n; }
function appendOperator(op){ document.getElementById('display').value += op; }
function clearDisplay(){ document.getElementById('display').value = ''; }
function calculate(){
    try {
        let val = document.getElementById('display').value;
        document.getElementById('display').value = Function('"use strict";return ('+val+')')();
    } catch { document.getElementById('display').value = 'Error'; }
}

// Scroll Observer
const faders = document.querySelectorAll('.fade-up');
const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(!entry.isIntersecting) return;
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
    });
}, { threshold: 0.1 });
faders.forEach(fader => appearOnScroll.observe(fader));

// Particles
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;
const particles = [];

class Particle {
    constructor(){
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
    }
    update(){
        this.x += this.speedX; this.y += this.speedY;
        if(this.x > width || this.x < 0) this.speedX *= -1;
        if(this.y > height || this.y < 0) this.speedY *= -1;
    }
    draw(){
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.4)";
        ctx.fill();
    }
}

function init() {
    for(let i=0; i<80; i++) particles.push(new Particle());
}

function animate() {
    ctx.clearRect(0,0,width,height);
    particles.forEach(p => {
        p.update(); p.draw();
        particles.forEach(p2 => {
            let dist = Math.hypot(p.x - p2.x, p.y - p2.y);
            if(dist < 100) {
                ctx.strokeStyle = `rgba(56, 189, 248, ${1 - dist/100})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
            }
        });
    });
    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});
init(); animate();