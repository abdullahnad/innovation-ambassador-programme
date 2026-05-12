/* ============================================
   GP TRIAGE - PREMIUM ANIMATIONS
   Scroll Reveals, Parallax, and Interactions
   ============================================ */

(function() {
  'use strict';

  // ============================================
  // SCROLL REVEAL ANIMATION
  // ============================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ============================================
  // NAVBAR SCROLL EFFECT
  // ============================================
  const nav = document.querySelector('.nav-redesign');
  
  if (nav) {
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
      
      lastScroll = currentScroll;
    }, { passive: true });
  }

  // ============================================
  // ANIMATED COUNTERS
  // ============================================
  const counters = document.querySelectorAll('[data-counter]');
  
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-counter'), 10);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
      current += step;
      if (current < target) {
        el.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = target.toLocaleString();
      }
    };
    
    updateCounter();
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        entry.target.classList.add('counted');
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  // ============================================
  // FAQ ACCORDION
  // ============================================
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other items
        faqItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('active');
          }
        });
        
        // Toggle current item
        item.classList.toggle('active', !isActive);
      });
    }
  });

  // ============================================
  // VIDEO PLAY/PAUSE
  // ============================================
  const videoCards = document.querySelectorAll('.hero-video-card');
  
  videoCards.forEach(card => {
    const video = card.querySelector('video');
    const playBtn = card.querySelector('.hero-play-btn');
    const thumb = card.querySelector('.hero-video-thumb');
    
    if (playBtn && video) {
      playBtn.addEventListener('click', () => {
        if (video.paused) {
          video.play();
          card.classList.add('playing');
          if (thumb) thumb.style.opacity = '0';
          playBtn.style.opacity = '0';
        } else {
          video.pause();
          card.classList.remove('playing');
          playBtn.style.opacity = '1';
        }
      });
      
      video.addEventListener('ended', () => {
        card.classList.remove('playing');
        playBtn.style.opacity = '1';
        if (thumb) thumb.style.opacity = '1';
      });
    }
  });

  // ============================================
  // SMOOTH ANCHOR SCROLLING
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 100; // Match original landing page feel for fixed nav
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        
        window.scrollTo({
          top: top,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================
  // MAGNETIC BUTTON EFFECT
  // ============================================
  const magneticButtons = document.querySelectorAll('.btn-primary');
  
  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // ============================================
  // PARALLAX EFFECT FOR ORBS
  // ============================================
  const orbs = document.querySelectorAll('.hero-orb');
  
  if (orbs.length > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;
      
      orbs.forEach((orb, index) => {
        const speed = 0.1 + (index * 0.05);
        orb.style.transform = `translateY(${scrollY * speed}px)`;
      });
    }, { passive: true });
  }

  // ============================================
  // STAGGERED WORD ANIMATION FOR HERO
  // ============================================
  const heroTitle = document.querySelector('.hero-title');
  
  if (heroTitle && !heroTitle.classList.contains('animated')) {
    heroTitle.classList.add('animated');
    
    const words = heroTitle.textContent.trim().split(/\s+/);
    heroTitle.innerHTML = words.map((word, i) => 
      `<span class="hero-title-word" style="animation-delay: ${0.3 + i * 0.1}s">${word}</span>`
    ).join(' ');
  }

  // ============================================
  // PARTNER LOGO MARQUEE ENHANCEMENT
  // ============================================
  const marquees = document.querySelectorAll('.marquee');
  
  marquees.forEach(marquee => {
    const inner = marquee.querySelector('.marquee__inner');
    if (!inner) return;
    
    // Pause on hover
    marquee.addEventListener('mouseenter', () => {
      inner.style.animationPlayState = 'paused';
    });
    
    marquee.addEventListener('mouseleave', () => {
      inner.style.animationPlayState = 'running';
    });
  });

  // ============================================
  // INITIALIZE ON DOM READY
  // ============================================
  console.log('GP Triage Premium Animations initialized');

})();
