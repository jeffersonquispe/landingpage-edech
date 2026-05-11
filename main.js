document.addEventListener('DOMContentLoaded', () => {

  // ===== NAVBAR SCROLL =====
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // ===== HAMBURGER MENU =====
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ===== STAT COUNTER ANIMATION =====
  const counters = document.querySelectorAll('.stat-number');
  let counterStarted = false;
  const animateCounters = () => {
    if (counterStarted) return;
    counterStarted = true;
    counters.forEach(counter => {
      const target = +counter.dataset.target;
      const suffix = counter.dataset.suffix || '';
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;
      const update = () => {
        current += step;
        if (current >= target) {
          counter.textContent = target.toLocaleString() + suffix;
          return;
        }
        counter.textContent = Math.floor(current).toLocaleString() + suffix;
        requestAnimationFrame(update);
      };
      update();
    });
  };

  // ===== INTERSECTION OBSERVER (scroll animations + counters) =====
  const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), +delay);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

  // Counter observer
  const statsEl = document.querySelector('.hero-stats');
  if (statsEl) {
    const counterObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateCounters();
        counterObs.unobserve(statsEl);
      }
    }, { threshold: 0.5 });
    counterObs.observe(statsEl);
  }

  // ===== COURSE SYLLABUS TOGGLE =====
  document.querySelectorAll('.btn-syllabus').forEach(btn => {
    btn.addEventListener('click', () => {
      const syllabus = btn.nextElementSibling;
      const isOpen = syllabus.classList.contains('open');
      // Close all others
      document.querySelectorAll('.syllabus.open').forEach(s => s.classList.remove('open'));
      document.querySelectorAll('.btn-syllabus.active').forEach(b => b.classList.remove('active'));
      if (!isOpen) {
        syllabus.classList.add('open');
        btn.classList.add('active');
        btn.textContent = 'Ocultar Temario ↑';
      } else {
        btn.textContent = 'Ver Temario ↓';
      }
    });
  });

  // ===== TESTIMONIALS CAROUSEL =====
  const track = document.getElementById('testimonialsTrack');
  const dotsContainer = document.getElementById('testimonialDots');
  if (track) {
    const cards = track.children;
    const total = cards.length;
    let current = 0;
    let autoplayTimer;

    // Create dots
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Testimonio ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
    const dots = dotsContainer.querySelectorAll('button');

    const goTo = (index) => {
      current = index;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
      resetAutoplay();
    };

    const next = () => goTo((current + 1) % total);
    const resetAutoplay = () => {
      clearInterval(autoplayTimer);
      autoplayTimer = setInterval(next, 5000);
    };
    resetAutoplay();

    // Touch/swipe support
    let startX = 0;
    track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? goTo(Math.min(current + 1, total - 1)) : goTo(Math.max(current - 1, 0));
      }
    }, { passive: true });
  }

  // ===== FAQ ACCORDION =====
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ===== SUBSCRIPTION FORM =====
  const subForm = document.getElementById('subForm');
  const formProgress = document.getElementById('formProgress');
  const formInputs = subForm ? subForm.querySelectorAll('.form-input') : [];

  const updateFormProgress = () => {
    let filled = 0;
    formInputs.forEach(input => {
      if (input.value && input.value.trim() !== '' && input.value !== input.querySelector?.('option[disabled]')?.value) {
        filled++;
      }
    });
    const pct = (filled / formInputs.length) * 100;
    formProgress.style.width = pct + '%';
  };

  formInputs.forEach(input => {
    input.addEventListener('input', updateFormProgress);
    input.addEventListener('change', updateFormProgress);
  });

  if (subForm) {
    subForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btnText = document.querySelector('.btn-text');
      const btnLoader = document.querySelector('.btn-loader');
      const submitBtn = document.getElementById('submitBtn');
      
      btnText.style.display = 'none';
      btnLoader.style.display = 'inline';
      submitBtn.disabled = true;

      // Simulate submission
      setTimeout(() => {
        subForm.style.display = 'none';
        document.getElementById('formSuccess').style.display = 'block';
      }, 1500);
    });
  }

});
