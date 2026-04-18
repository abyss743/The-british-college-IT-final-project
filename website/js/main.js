/* ===== IMAGE SLIDER ===== */
function initSlider() {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  function goTo(n) {
    slides[current].classList.remove('active');
    dots[current] && dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current] && dots[current].classList.add('active');
  }

  function autoPlay() {
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  function resetTimer() {
    clearInterval(timer);
    autoPlay();
  }

  // Prev/Next buttons
  const prev = document.querySelector('.slider-prev');
  const next = document.querySelector('.slider-next');
  if (prev) prev.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
  if (next) next.addEventListener('click', () => { goTo(current + 1); resetTimer(); });

  // Dot buttons
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); resetTimer(); });
  });

  goTo(0);
  autoPlay();
}

/* ===== CONTACT FORM VALIDATION ===== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  function showError(fieldId, msgId) {
    document.getElementById(fieldId).classList.add('error');
    document.getElementById(msgId).classList.add('visible');
  }

  function clearError(fieldId, msgId) {
    document.getElementById(fieldId).classList.remove('error');
    document.getElementById(msgId).classList.remove('visible');
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validatePhone(phone) {
    return /^[\d\s\+\-\(\)]{7,15}$/.test(phone.trim());
  }

  // Real-time validation
  ['name', 'email', 'phone', 'subject', 'message'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      clearError(id, id + 'Error');
    });
  });

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    // Reset all errors
    ['name', 'email', 'phone', 'subject', 'message'].forEach(id => {
      clearError(id, id + 'Error');
    });

    if (!name.value.trim() || name.value.trim().length < 2) {
      showError('name', 'nameError');
      valid = false;
    }

    if (!email.value.trim() || !validateEmail(email.value.trim())) {
      showError('email', 'emailError');
      valid = false;
    }

    if (phone.value.trim() && !validatePhone(phone.value)) {
      showError('phone', 'phoneError');
      valid = false;
    }

    if (!subject.value) {
      showError('subject', 'subjectError');
      valid = false;
    }

    if (!message.value.trim() || message.value.trim().length < 10) {
      showError('message', 'messageError');
      valid = false;
    }

    if (valid) {
      form.style.display = 'none';
      document.getElementById('successMsg').classList.add('visible');
    }
  });
}

/* ===== ACTIVE NAV HIGHLIGHT ===== */
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.main-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ===== SMOOTH SCROLL ===== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ===== GALLERY LIGHTBOX ===== */
function initLightbox() {
  const overlay = document.getElementById('lightboxOverlay');
  if (!overlay) return;
  const imgEl = document.getElementById('lightboxImg');
  const captEl = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item a').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      imgEl.src = link.href;
      captEl.textContent = link.dataset.caption || '';
      overlay.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    overlay.style.display = 'none';
    document.body.style.overflow = '';
    imgEl.src = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  initContactForm();
  setActiveNav();
  initSmoothScroll();
  initLightbox();
});
