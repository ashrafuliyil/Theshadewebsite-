/* ══════════════════════════════════════════════════════════
   THE SHADE HOMESTAY — JAVASCRIPT
══════════════════════════════════════════════════════════ */

// ── Navbar scroll effect ────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ── Mobile nav toggle ───────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) navLinks.classList.remove('open');
});

// ── Hero slideshow ──────────────────────────────────────
const slides    = document.querySelectorAll('.hero-slide');
const dotsWrap  = document.getElementById('slideDots');
let   current   = 0;
let   slideTimer;

slides.forEach((_, i) => {
  const btn = document.createElement('button');
  btn.className = 'slide-dot-btn' + (i === 0 ? ' active' : '');
  btn.setAttribute('aria-label', `Slide ${i + 1}`);
  btn.addEventListener('click', () => goToSlide(i));
  dotsWrap.appendChild(btn);
});

function goToSlide(index) {
  slides[current].classList.remove('active');
  dotsWrap.children[current].classList.remove('active');
  current = (index + slides.length) % slides.length;
  slides[current].classList.add('active');
  dotsWrap.children[current].classList.add('active');
  // Re-trigger zoom animation
  slides[current].style.animation = 'none';
  slides[current].offsetHeight; // reflow
  slides[current].style.animation = '';
  resetTimer();
}

function nextSlide() { goToSlide(current + 1); }

function resetTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, 5500);
}
resetTimer();

// ── Scroll reveal ───────────────────────────────────────
const revealEls = document.querySelectorAll(
  '.section-about, .section-rooms, .section-amenities, ' +
  '.section-experiences, .section-nearby, .section-reviews, ' +
  '.section-offer, .section-contact, ' +
  '.amenity-card, .exp-card, .attraction-item, .room-card, .room-card-sm, ' +
  '.about-grid, .about-images, .about-text, ' +
  '.contact-info, .contact-form-wrap, .gallery-item, .stat'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80 * (entry.target.dataset.delay || 0));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Stagger amenity cards
document.querySelectorAll('.amenity-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 60}ms`;
});
document.querySelectorAll('.exp-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 60}ms`;
});
document.querySelectorAll('.gallery-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 40}ms`;
});
document.querySelectorAll('.attraction-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 50}ms`;
});

// ── Gallery lightbox ────────────────────────────────────
const galleryItems  = document.querySelectorAll('.gallery-item');
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev  = document.getElementById('lightboxPrev');
const lightboxNext  = document.getElementById('lightboxNext');
const galleryImages = [];
let   lightboxIndex = 0;

galleryItems.forEach((item, i) => {
  const img = item.querySelector('img');
  galleryImages.push({ src: img.src, alt: img.alt });
  item.addEventListener('click', () => openLightbox(i));
});

function openLightbox(index) {
  lightboxIndex = index;
  lightboxImg.src = galleryImages[index].src;
  lightboxImg.alt = galleryImages[index].alt;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function prevLightbox() {
  lightboxIndex = (lightboxIndex - 1 + galleryImages.length) % galleryImages.length;
  lightboxImg.src = galleryImages[lightboxIndex].src;
}

function nextLightboxFn() {
  lightboxIndex = (lightboxIndex + 1) % galleryImages.length;
  lightboxImg.src = galleryImages[lightboxIndex].src;
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', prevLightbox);
lightboxNext.addEventListener('click', nextLightboxFn);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft')   prevLightbox();
  if (e.key === 'ArrowRight')  nextLightboxFn();
});

// ── Reviews slider ──────────────────────────────────────
const track   = document.getElementById('reviewsTrack');
const revDots = document.getElementById('revDots');
const revPrev = document.getElementById('revPrev');
const revNext = document.getElementById('revNext');
const cards   = track.querySelectorAll('.review-card');
let   revIdx  = 0;

const getVisible = () => window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;

function buildRevDots() {
  revDots.innerHTML = '';
  const vis   = getVisible();
  const total = Math.ceil(cards.length / vis);
  for (let i = 0; i < total; i++) {
    const d = document.createElement('button');
    d.className = 'rev-dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', `Review group ${i + 1}`);
    d.addEventListener('click', () => goRev(i));
    revDots.appendChild(d);
  }
}

function goRev(index) {
  const vis    = getVisible();
  const total  = Math.ceil(cards.length / vis);
  revIdx = (index + total) % total;
  const cardW  = track.querySelector('.review-card').offsetWidth;
  const gap    = 24;
  track.style.transform = `translateX(-${revIdx * vis * (cardW + gap)}px)`;
  revDots.querySelectorAll('.rev-dot').forEach((d, i) => d.classList.toggle('active', i === revIdx));
}

revPrev.addEventListener('click', () => goRev(revIdx - 1));
revNext.addEventListener('click', () => goRev(revIdx + 1));

buildRevDots();
window.addEventListener('resize', () => { revIdx = 0; buildRevDots(); goRev(0); });

// ── Contact form (demo) ─────────────────────────────────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Build WhatsApp message from form
  const fname    = document.getElementById('fname').value;
  const lname    = document.getElementById('lname').value;
  const phone    = document.getElementById('phone').value;
  const email    = document.getElementById('email').value;
  const checkin  = document.getElementById('checkin').value;
  const checkout = document.getElementById('checkout').value;
  const guests   = document.getElementById('guests').value;
  const message  = document.getElementById('message').value;

  const text = encodeURIComponent(
    `Hello, I'd like to enquire about a stay at The Shade Homestay!\n\n` +
    `Name: ${fname} ${lname}\n` +
    `Email: ${email}\n` +
    `Phone: ${phone}\n` +
    `Check-in: ${checkin || 'TBD'}\n` +
    `Check-out: ${checkout || 'TBD'}\n` +
    `Guests: ${guests || 'TBD'}\n` +
    `Message: ${message}`
  );

  // Open WhatsApp with pre-filled message
  window.open(`https://wa.me/918129600332?text=${text}`, '_blank');

  // Show success state
  formSuccess.classList.remove('hidden');
  setTimeout(() => formSuccess.classList.add('hidden'), 6000);
  contactForm.reset();
});

// ── Smooth anchor links ─────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 16;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

// ── Active nav link on scroll ───────────────────────────
const sections    = document.querySelectorAll('section[id]');
const navAnchors  = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === '#' + entry.target.id) {
          a.style.color = 'var(--gold)';
        }
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => sectionObs.observe(s));
