import './style.css'

// GSAP-like entrance animations without libraries
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (entry.target.tagName === 'IMG') {
        entry.target.style.clipPath = 'inset(0 0 0 0)';
      } else {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    }
  });
}, observerOptions);

// Hero Title Reveal
const title = document.querySelector('.reveal-text');
if (title) {
  setTimeout(() => {
    title.style.transition = 'all 1.5s cubic-bezier(0.19, 1, 0.22, 1)';
    title.style.opacity = '1';
    title.style.transform = 'translateY(0)';
  }, 300);
}

// Image Reveal
const heroImg = document.querySelector('.v-hero-media img');
if (heroImg) {
  observer.observe(heroImg);
}

// Bento & Work Reveal
// Bento & Work Reveal
document.querySelectorAll('.bento-item, .v-work-row').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(50px)';
  el.style.transition = 'all 1.2s cubic-bezier(0.19, 1, 0.22, 1)';
  observer.observe(el);
});

// Menu Toggle Logic
const menuBtn = document.getElementById('v-menu-btn');
const closeBtn = document.getElementById('v-menu-close');
const menuOverlay = document.getElementById('v-menu-overlay');
const menuLinks = document.querySelectorAll('.v-menu-nav a');

if (menuBtn && menuOverlay) {
  menuBtn.addEventListener('click', () => {
    menuOverlay.classList.add('active');
  });
}

if (closeBtn && menuOverlay) {
  closeBtn.addEventListener('click', () => {
    menuOverlay.classList.remove('active');
  });
}

menuLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    menuOverlay.classList.remove("active");

    setTimeout(() => {
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 800); // Wait for menu close transition
  });
});

console.log("Visionary Editorial Template Loaded 🖋️");
