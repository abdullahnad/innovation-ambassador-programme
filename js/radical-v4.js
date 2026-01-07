/**
 * GP TRIAGE - RADICAL V4 ANIMATIONS
 * Award-winning interactive effects
 */

(function () {
    'use strict';

    // Wait for DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        console.log('🚀 GP Triage V4 Animations Initializing...');

        injectMorphingBlobs();
        initScrollReveal();
        initMouseParallax();
        init3DTilt();
        initMagneticButtons();
        initSmoothScroll();
        initNavbarEffect();
        initCounterAnimation();

        console.log('✨ GP Triage V4 Ready!');
    }

    /**
     * Inject morphing blob elements AND visible floating shapes into hero
     */
    function injectMorphingBlobs() {
        const hero = document.querySelector('.section_hero');
        if (!hero) return;

        // Check if blobs already exist
        if (hero.querySelector('.hero-blob-1')) return;

        // Inject blurred background blobs
        const blob1 = document.createElement('div');
        blob1.className = 'hero-blob-1';

        const blob2 = document.createElement('div');
        blob2.className = 'hero-blob-2';

        const blob3 = document.createElement('div');
        blob3.className = 'hero-blob-3';

        hero.appendChild(blob1);
        hero.appendChild(blob2);
        hero.appendChild(blob3);

        // Inject VISIBLE floating shapes for WOW factor (12 total)
        const shapes = [
            { className: 'hero-shape hero-shape-circle' },
            { className: 'hero-shape hero-shape-square' },
            { className: 'hero-shape hero-shape-triangle' },
            { className: 'hero-shape hero-shape-ring' },
            { className: 'hero-shape hero-shape-dots' },
            { className: 'hero-shape hero-shape-cross' },
            { className: 'hero-shape hero-shape-diamond' },
            { className: 'hero-shape hero-shape-circle-small' },
            { className: 'hero-shape hero-shape-hex' },
            { className: 'hero-shape hero-shape-plus' },
            { className: 'hero-shape hero-shape-arc' },
            { className: 'hero-shape hero-shape-line' }
        ];

        shapes.forEach(shape => {
            const el = document.createElement('div');
            el.className = shape.className;
            hero.appendChild(el);
        });
    }

    /**
     * Scroll Reveal Animation with Intersection Observer
     */
    function initScrollReveal() {
        const elements = document.querySelectorAll(
            '.section_services, .section_stats, .section_testimonials, ' +
            '.section_cta, .section_faq, .testimonials_card, .services_image, ' +
            '._2grid-col, .faq, .numbers_item, .cta_wrapper'
        );

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -80px 0px'
        });

        elements.forEach(el => {
            el.classList.add('reveal-on-scroll');
            observer.observe(el);
        });
    }

    /**
     * Mouse Parallax Effect for Hero Elements
     */
    function initMouseParallax() {
        const hero = document.querySelector('.section_hero');
        if (!hero) return;

        // Skip on mobile/reduced motion
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (window.innerWidth < 768) return;

        const blobs = hero.querySelectorAll('.hero-blob-1, .hero-blob-2, .hero-blob-3');
        const video = hero.querySelector('.hero_video');
        const heroContent = hero.querySelector('.hero_grid');

        let mouseX = 0;
        let mouseY = 0;
        let currentX = 0;
        let currentY = 0;

        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            mouseX = (e.clientX - rect.left - rect.width / 2) / rect.width;
            mouseY = (e.clientY - rect.top - rect.height / 2) / rect.height;
        });

        function animateParallax() {
            // Smooth interpolation
            currentX += (mouseX - currentX) * 0.05;
            currentY += (mouseY - currentY) * 0.05;

            // Move blobs in different directions/speeds
            blobs.forEach((blob, index) => {
                const speed = (index + 1) * 15;
                const direction = index % 2 === 0 ? 1 : -1;
                blob.style.transform = `translate(${currentX * speed * direction}px, ${currentY * speed}px)`;
            });

            // Subtle parallax on video
            if (video) {
                video.style.transform = `
          perspective(1000px) 
          rotateY(${currentX * -5}deg) 
          rotateX(${currentY * 3}deg)
          translateX(${currentX * 10}px)
          translateY(${currentY * 10}px)
        `;
            }

            requestAnimationFrame(animateParallax);
        }

        animateParallax();
    }

    /**
     * 3D Tilt Effect on Cards - SKIP on security page
     */
    function init3DTilt() {
        // Skip on security page - it breaks the layout
        if (document.querySelector('.section_security')) return;

        const cards = document.querySelectorAll('.testimonials_card');

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (window.innerWidth < 992) return;

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            });
        });
    }

    /**
     * Magnetic Button Effect
     */
    function initMagneticButtons() {
        const buttons = document.querySelectorAll('.btn');

        buttons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.02)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0) scale(1)';
            });
        });
    }

    /**
     * Smooth scroll for anchor links
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href === '#' || !href) return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const offset = 100;
                    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;

                    window.scrollTo({
                        top: top,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    /**
     * Navbar scroll effect
     */
    function initNavbarEffect() {
        const nav = document.querySelector('.nav_fixed, .nav_component');
        if (!nav) return;

        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.08)';
                nav.style.background = 'rgba(255, 255, 255, 0.95)';
            } else {
                nav.style.boxShadow = 'none';
                nav.style.background = 'rgba(255, 255, 255, 0.9)';
            }

            lastScroll = currentScroll;
        }, { passive: true });
    }

    /**
     * Animated number counters in stats section
     * Uses data-target attribute for target value
     */
    function initCounterAnimation() {
        const stats = document.querySelectorAll('.numbers_number-target');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        stats.forEach(stat => observer.observe(stat));
    }

    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'), 10);
        if (!target || isNaN(target)) return;

        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(easeOutQuart * target);

            element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target.toLocaleString();
            }
        }

        requestAnimationFrame(update);
    }

    /**
     * FAQ Custom Interaction
     * Toggles .faq-open class to handle glassmorphism state perfectly
     */
    function initFAQ() {
        const faqs = document.querySelectorAll('.faq');

        faqs.forEach(faq => {
            const trigger = faq.querySelector('.faq_top');
            if (!trigger) return;

            trigger.addEventListener('click', () => {
                // Toggle open class
                faq.classList.toggle('faq-open');

                // Close other FAQs (accordion behavior - optional but nice)
                faqs.forEach(otherFaq => {
                    if (otherFaq !== faq && otherFaq.classList.contains('faq-open')) {
                        otherFaq.classList.remove('faq-open');
                    }
                });
            });
        });
    }

    // Initialize everything
    initMouseParallax();
    injectMorphingBlobs();
    init3DTilt();
    initSmoothScroll();
    initScrollReveal();
    initCounterAnimation();
    initFAQ();

})();
