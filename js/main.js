/**
 * FORMA Agency — Main JavaScript
 * Handles: Navigation scroll behavior, mobile menu, scroll animations,
 *          portfolio filter, contact form, smooth scroll.
 */

/* ============================
   NAVIGATION
   ============================ */

const nav         = document.querySelector('.nav');
const hamburger   = document.querySelector('.nav__hamburger');
const mobileMenu  = document.querySelector('.nav__mobile');

// Scrolled state
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Hamburger toggle
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileMenu();
  });
}

function closeMobileMenu() {
  if (!hamburger) return;
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

// Active nav link highlighting
(function setActiveLink() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a, .nav__mobile a').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

/* ============================
   SCROLL ANIMATIONS
   (IntersectionObserver)
   ============================ */

// Single element animations
const animateObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      animateObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('[data-animate]').forEach(el => animateObserver.observe(el));

// Stagger group animations
const staggerObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      staggerObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.08,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('[data-animate-stagger]').forEach(el => staggerObserver.observe(el));

/* ============================
   PORTFOLIO FILTER
   ============================ */

const filterBtns    = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

if (filterBtns.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      portfolioCards.forEach((card, i) => {
        const matches = filter === 'all' || card.dataset.category === filter;

        if (matches) {
          card.classList.remove('hidden');
          // Staggered re-entrance animation
          card.style.transition = 'none';
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              card.style.transition = `opacity 0.4s ease ${i * 0.05}s, transform 0.4s ease ${i * 0.05}s`;
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ============================
   CONTACT FORM
   ============================ */

const contactForm = document.getElementById('contact-form');
const formSuccess = document.querySelector('.form-success');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    let valid = true;

    // Validate required fields
    contactForm.querySelectorAll('[required]').forEach(field => {
      const isValid = field.value.trim() !== '';
      field.style.borderColor = isValid ? '' : '#EF4444';
      if (!isValid) valid = false;

      // Clear error on input
      field.addEventListener('input', () => {
        field.style.borderColor = '';
      }, { once: true });
    });

    if (!valid) {
      // Scroll to first error
      const first = contactForm.querySelector('[required][style*="EF4444"]');
      if (first) first.focus();
      return;
    }

    // Simulate async submission
    const submitBtn = contactForm.querySelector('[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      contactForm.style.display = 'none';
      if (formSuccess) formSuccess.classList.add('visible');
    }, 1400);
  });
}

/* ============================
   SMOOTH SCROLL (anchor links)
   ============================ */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = target.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  });
});
