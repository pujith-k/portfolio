/* ============================================================
   PUJITH — Portfolio Interactions
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const overlay = document.getElementById('mobileOverlay');
  const navLinks = document.querySelectorAll('.nav__link');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const backToTop = document.getElementById('backToTop');
  const statNums = document.querySelectorAll('.stat__number');
  const sections = document.querySelectorAll('section[id]');
  const reveals = document.querySelectorAll('.reveal');

  let statsAnimated = false;

  /* ── Scroll Reveal ── */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i * 0.08, 0.4)}s`;
    revealObs.observe(el);
  });

  /* ── Nav scroll ── */
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle('scrolled', window.scrollY > 60);
        let current = '';
        sections.forEach(s => {
          if (window.scrollY >= s.offsetTop - 200) current = s.id;
        });
        navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current}`));
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Smooth scroll ── */
  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  }

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const isOpen = overlay.classList.contains('open');
      if (isOpen) closeMenu();
      setTimeout(() => scrollToId(id), isOpen ? 300 : 0);
    });
  });

  /* ── Mobile menu ── */
  function openMenu() {
    burger.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    burger.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  burger.addEventListener('click', () => burger.classList.contains('open') ? closeMenu() : openMenu());
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ── Stat Counters ── */
  const aboutEl = document.getElementById('about');
  if (aboutEl) {
    const statsObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !statsAnimated) {
        statsAnimated = true;
        animateStats();
        statsObs.unobserve(aboutEl);
      }
    }, { threshold: 0.25 });
    statsObs.observe(aboutEl);
  }

  function animateStats() {
    statNums.forEach(el => {
      const target = +el.dataset.target;
      const isFloat = !Number.isInteger(target);
      const dur = 1400;
      const start = performance.now();
      (function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = isFloat ? val.toFixed(1) : Math.round(val);
        if (p < 1) requestAnimationFrame(tick);
      })(start);
    });
  }

  /* ── Contact form ── */
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = document.getElementById('submitBtn');
      btn.textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(() => {
        contactForm.style.display = 'none';
        formSuccess.classList.add('show');
        formSuccess.style.display = 'flex';
      }, 1000);
    });
  }

  /* ── Back to top ── */
  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ── Card tilt (desktop) ── */
  if (window.matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.win--project, .win--showreel').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-4px) perspective(700px) rotateX(${y * -3}deg) rotateY(${x * 3}deg)`;
        card.style.boxShadow = `${x * -10}px ${8 + y * 4}px 0 #0A0A0A`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.boxShadow = '';
      });
    });
  }

  /* ── Hero entrance — staggered ── */
  window.addEventListener('load', () => {
    const intro = document.querySelector('.hero__intro');
    const heading = document.querySelector('.hero__heading');
    const sub = document.querySelector('.hero__sub');
    const actions = document.querySelector('.hero__actions');
    const stats = document.querySelector('.hero__stats');
    const showreel = document.querySelector('.hero__showreel');
    const bottom = document.querySelector('.hero__bottom');

    const elements = [intro, heading, sub, actions, stats, showreel, bottom].filter(Boolean);

    elements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(28px)';
    });

    elements.forEach((el, i) => {
      setTimeout(() => {
        el.style.transition = 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 100 + i * 110);
    });
  });

  /* ── Mouse parallax on mograph shapes ── */
  if (window.matchMedia('(pointer:fine)').matches) {
    const mograph = document.querySelector('.mograph');
    if (mograph) {
      const shapes = mograph.querySelectorAll('.mg');
      window.addEventListener('mousemove', e => {
        const cx = e.clientX / window.innerWidth - 0.5;
        const cy = e.clientY / window.innerHeight - 0.5;
        shapes.forEach((s, i) => {
          const speed = ((i % 5) + 1) * 3;
          s.style.translate = `${cx * speed}px ${cy * speed}px`;
        });
      }, { passive: true });
    }
  }

  /* ── Inline Video Player ── */
  function playVideoWithAudio(video) {
    if (!video) return;

    // Pause all other video elements on the page
    document.querySelectorAll('video').forEach(otherVideo => {
      if (otherVideo !== video) {
        otherVideo.pause();
        otherVideo.removeAttribute('controls');
        
        // Remove 'playing' class from the container elements of other videos
        const showreelContainer = otherVideo.closest('.showreel');
        if (showreelContainer) {
          showreelContainer.classList.remove('playing');
        }
        const projectMedia = otherVideo.closest('.project__media');
        if (projectMedia) {
          projectMedia.classList.remove('playing');
        }
      }
    });

    video.setAttribute('controls', ''); // Enable controls dynamically when playing starts
    video.muted = false;
    video.volume = 1.0;
    video.play().catch(err => {
      console.log('Playback with audio blocked, trying muted:', err);
      // Fallback: Try muted if browser rules block sound
      video.muted = true;
      video.play().catch(err2 => console.log('Playback completely failed:', err2));
    });
  }

  // Handle video ended event to reset the overlay and controls
  document.querySelectorAll('video').forEach(video => {
    video.addEventListener('ended', () => {
      video.removeAttribute('controls');
      const showreelContainer = video.closest('.showreel');
      if (showreelContainer) {
        showreelContainer.classList.remove('playing');
      }
      const projectMedia = video.closest('.project__media');
      if (projectMedia) {
        projectMedia.classList.remove('playing');
      }
    });
  });

  // Showreel play button click
  const showreelPlayBtn = document.querySelector('.showreel__play');
  if (showreelPlayBtn) {
    showreelPlayBtn.addEventListener('click', () => {
      const showreelContainer = showreelPlayBtn.closest('.showreel');
      if (showreelContainer) {
        const video = showreelContainer.querySelector('video');
        if (video) {
          showreelContainer.classList.add('playing');
          playVideoWithAudio(video);
        }
      }
    });
  }

  // Project media click (to start playing in the same box)
  document.querySelectorAll('.project__media').forEach(media => {
    media.addEventListener('click', () => {
      // If already playing, let the video element's native controls handle interaction
      if (media.classList.contains('playing')) return;

      const video = media.querySelector('video');
      if (video) {
        media.classList.add('playing');
        playVideoWithAudio(video);
      }
    });
  });

  // Project link click (to trigger play in the media box)
  document.querySelectorAll('.project__link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const projectBody = link.closest('.project__body') || link.closest('.project__inner');
      if (projectBody) {
        const media = projectBody.querySelector('.project__media');
        if (media) {
          const video = media.querySelector('video');
          if (video) {
            media.classList.add('playing');
            playVideoWithAudio(video);
          }
        }
      }
    });
  });
});
