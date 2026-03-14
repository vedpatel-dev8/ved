/* ============================================================
   PORTFOLIO — script.js
   Particles | Custom Cursor | Loader | Typed Text | Reveal |
   Skill Bars | Counters | Testimonials | Contact Form | Navbar
   ============================================================ */

'use strict';

// ============================================================
// LOADER
// ============================================================
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
    // Trigger hero animations after loader
    document.querySelectorAll('.hero .reveal-up, .hero .reveal-right').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), 100 + i * 120);
    });
    initCounters();
  }, 1200);
});

// ============================================================
// PARTICLE CANVAS
// ============================================================
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], animId;
  const COUNT = 80;
  const COLORS = ['rgba(124,58,237,', 'rgba(6,182,212,', 'rgba(168,85,247,'];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function randBetween(a, b) { return Math.random() * (b - a) + a; }

  function createParticle() {
    return {
      x: randBetween(0, W),
      y: randBetween(0, H),
      r: randBetween(0.5, 2.5),
      vx: randBetween(-0.3, 0.3),
      vy: randBetween(-0.5, -0.1),
      alpha: randBetween(0.1, 0.6),
      color: COLORS[Math.floor(Math.random() * COLORS.length)]
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.0005;
      if (p.y < -10 || p.alpha <= 0) {
        Object.assign(p, createParticle(), { y: H + 10 });
        p.alpha = randBetween(0.1, 0.5);
      }
    });
    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124,58,237,${0.05 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    animId = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { cancelAnimationFrame(animId); init(); draw(); });
  init();
  draw();
})();

// ============================================================
// CUSTOM CURSOR
// ============================================================
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || !follower) return;

  let mx = -100, my = -100, fx = -100, fy = -100;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  (function animateFollower() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = (fx - 18) + 'px';
    follower.style.top  = (fy - 18) + 'px';
    requestAnimationFrame(animateFollower);
  })();

  document.querySelectorAll('a, button, .skill-card, .project-card, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      follower.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      follower.classList.remove('hover');
    });
  });
})();

// ============================================================
// NAVBAR — scroll + active section + hamburger
// ============================================================
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const overlay  = document.getElementById('mobile-overlay');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('back-to-top');

  // Scroll handler
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const st = window.scrollY;
    if (st > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', st > 400);
    }
    lastScroll = st;
    highlightNav();
  }, { passive: true });

  // Active nav link by scroll position
  const sections = ['home','about','skills','projects','contact'];
  function highlightNav() {
    const offset = 120;
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) {
        navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === id));
      }
    });
  }

  // Hamburger
  if (hamburger && overlay) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      overlay.classList.toggle('open');
      document.body.style.overflow = overlay.classList.contains('open') ? 'hidden' : '';
    });

    overlay.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Back to top
  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
})();

// ============================================================
// TYPED TEXT EFFECT
// ============================================================
(function initTyped() {
  const el = document.getElementById('typed-text');
  if (!el) return;
  const words = [
    'Web Experiences',
    'Stunning UIs',
    'Scalable APIs',
    'Backend Systems',
    'AI Solutions'
  ];
  let wi = 0, ci = 0, deleting = false;
  const TYPING_SPEED = 80, DELETING_SPEED = 40, PAUSE = 2200;

  function type() {
    const word = words[wi];
    if (!deleting) {
      el.textContent = word.slice(0, ++ci);
      if (ci === word.length) {
        deleting = true;
        setTimeout(type, PAUSE);
        return;
      }
    } else {
      el.textContent = word.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
      }
    }
    setTimeout(type, deleting ? DELETING_SPEED : TYPING_SPEED);
  }
  setTimeout(type, 1600);
})();

// ============================================================
// SCROLL REVEAL
// ============================================================
(function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Don't unobserve — keep for potential reveal-out
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach((el, i) => {
    // Stagger delay for grid children
    if (el.closest('.skills-grid, .projects-grid')) {
      el.style.transitionDelay = `${(i % 8) * 0.08}s`;
    }
    observer.observe(el);
  });
})();

// ============================================================
// SKILL BARS (animate when visible)
// ============================================================
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const w = bar.dataset.width || 0;
        bar.style.width = w + '%';
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => observer.observe(b));
})();

// ============================================================
// SKILL FILTER TABS
// ============================================================
(function initSkillFilters() {
  const btns = document.querySelectorAll('.skill-filter-btn');
  const cards = document.querySelectorAll('.skill-card');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? '' : 'none';
        if (match) {
          // Re-animate bars
          const bar = card.querySelector('.skill-fill');
          if (bar) {
            bar.style.width = '0';
            setTimeout(() => { bar.style.width = (bar.dataset.width || 0) + '%'; }, 50);
          }
        }
      });
    });
  });
})();

// ============================================================
// COUNTER ANIMATION (hero stats)
// ============================================================
function initCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}

// ============================================================
// CONTACT FORM
// ============================================================
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('send-btn');
    let valid = true;

    // Validate fields
    form.querySelectorAll('[required]').forEach(field => {
      field.classList.remove('error');
      if (!field.value.trim()) {
        field.classList.add('error');
        valid = false;
      }
    });
    // Email check
    const emailInput = form.querySelector('#email');
    if (emailInput && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
      emailInput.classList.add('error');
      valid = false;
    }

    if (!valid) {
      showToast('Please fill in all fields correctly.', 'error');
      return;
    }

    // Simulate send
    btn.querySelector('span').textContent = 'Sending...';
    btn.disabled = true;

    await new Promise(r => setTimeout(r, 1500));

    showToast('🎉 Message sent! I\'ll get back to you soon.', 'success');
    form.reset();
    btn.querySelector('span').textContent = 'Send Message';
    btn.disabled = false;
  });
})();

// ============================================================
// TOAST NOTIFICATION
// ============================================================
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = 'toast ' + type + ' show';
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ============================================================
// DOWNLOAD CV (demo)
// ============================================================
const cvBtn = document.getElementById('download-cv');
if (cvBtn) {
  cvBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('📄 CV download started!', 'success');
  });
}

// ============================================================
// PROJECT CARD MAGNETIC EFFECT (desktop tilt)
// ============================================================
(function initMagneticCards() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `translateY(-6px) rotateY(${dx * 5}deg) rotateX(${-dy * 3}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// ============================================================
// SMOOTH SCROLL for all anchor links
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================================================
// HERO NAME GLITCH EFFECT
// ============================================================
(function initGlitch() {
  const el = document.getElementById('hero-name');
  if (!el) return;
  const original = el.textContent;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&';

  function glitch() {
    let iteration = 0;
    const interval = setInterval(() => {
      el.textContent = original.split('').map((c, i) => {
        if (i < iteration) return original[i];
        if (c === ' ') return ' ';
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      iteration += 0.5;
      if (iteration >= original.length) {
        el.textContent = original;
        clearInterval(interval);
      }
    }, 30);
  }

  el.addEventListener('mouseenter', glitch);
  // Auto glitch once on load
  setTimeout(glitch, 2000);
})();

// ============================================================
// NAVBAR GLASSMORPHISM INITIALISATION CHECK
// ============================================================
(function() {
  if (window.scrollY > 60) {
    document.getElementById('navbar')?.classList.add('scrolled');
  }
})();
