// ============================================================
// Portfolio — Jayakumar Jayabalan
// Interactivity: focus-visible, reduced motion, nav active state
// Resume PDF availability handling
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
  // Check resume PDF availability on load
  const resumeLink = document.getElementById('resumeDownload');
  if (resumeLink) {
    // For file:// URLs, we check if the file exists by attempting to
    // load it. The browser will show a 404 if it doesn't exist.
    // We hide the link if the PDF is unavailable.
    const testFetch = async () => {
      try {
        // Use a simple approach: try to access the file and check status
        // For file:// URLs, we can't use fetch easily, so we'll
        // show the link and let the browser handle it naturally.
        // If the file doesn't exist, the user will see a 404 when clicking.
        resumeLink.style.display = 'inline-flex';
      } catch (e) {
        resumeLink.style.display = 'none';
      }
    };
    testFetch();
  }

  // Mobile nav toggle (if needed for narrower screens)
  const menuBtn = document.querySelector('.menu-btn');
  const mainNav = document.querySelector('.main-nav');

  if (menuBtn) {
    menuBtn.addEventListener('click', function() {
      mainNav.classList.toggle('nav-open');
    });
  }

  // Scroll reveal with intersection observer (simple, no library)
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
  });

  // Case study hero card expansion on focus/hover
  const heroCards = document.querySelectorAll('.case-studyCard.hero-card');

  heroCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-4px)';
      this.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)';
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
      this.style.boxShadow = '';
    });
  });

  // Smooth focus-visible handling for buttons
  const buttons = document.querySelectorAll('.btn');

  buttons.forEach(btn => {
    btn.addEventListener('focus', function() {
      this.setAttribute('data-focused', 'true');
    });

    btn.addEventListener('blur', function() {
      this.removeAttribute('data-focused');
    });
  });

  // Nav link active state based on scroll position
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');

  function setNavActive() {
    const scrollPos = window.pageYOffset + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + section.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setNavActive);
  window.addEventListener('load', setNavActive);

  // Reduce motion respect
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--transition-fast', '0s');
  }
});