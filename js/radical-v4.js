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
        initFAQ();

        // NEW: Security Page Wow Factor
        injectSecurityIcons();
        initSpotlightEffect();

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
            '._2grid-col, .faq, .numbers_item, .cta_wrapper, .services-security_item'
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
            rootMargin: '0px 0px -50px 0px'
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
        // Skip on security page - using Spotlight instead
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
     */
    function initFAQ() {
        const faqs = document.querySelectorAll('.faq');

        faqs.forEach(faq => {
            const trigger = faq.querySelector('.faq_top');
            if (!trigger) return;

            trigger.addEventListener('click', () => {
                faq.classList.toggle('faq-open');
                faqs.forEach(otherFaq => {
                    if (otherFaq !== faq && otherFaq.classList.contains('faq-open')) {
                        otherFaq.classList.remove('faq-open');
                    }
                });
            });
        });
    }

    /**
     * AUTO-INJECT ICONS for Security Page
     * Reads the title and adds a relevant beautiful SVG icon
     */
    function injectSecurityIcons() {
        const items = document.querySelectorAll('.services-security_item');
        if (items.length === 0) return;

        // Helper: Icons (Feather/Bootstrap style paths)
        const iconMap = {
            'Medical Device': '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>', // Activity
            'DTAC': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>', // Shield Check
            'DSPT': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>', // Database
            'Cyber Essentials': '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', // Lock
            'GDPR': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>', // File Text
            'Interoperability': '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>', // Nodes
            'DCB0129': '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>', // Clipboard
            'Governance': '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>', // Eye
            'Safety': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>', // Plus
            'ISO': '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>', // Award
            'Azure': '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>', // Cloud
            'Data Sovereignty': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>', // Map Pin
            'Zero-Trust': '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>', // Key
            'Visibility': '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>', // Search
            'AI Governance': '<rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>', // CPU
            'Policy': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>' // Book
        };

        // Inject shared gradient defs
        if (!document.getElementById('security-gradients')) {
            const defs = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            defs.id = 'security-gradients';
            defs.style.display = 'none';
            defs.innerHTML = `
                <defs>
                  <linearGradient id="icon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#3B82F6;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#8B5CF6;stop-opacity:1" />
                  </linearGradient>
                </defs>
             `;
            document.body.appendChild(defs);
        }

        items.forEach((item, index) => {
            const titleEl = item.querySelector('h4, .heading-style-h4');
            if (!titleEl) return;
            const title = titleEl.textContent;

            let path = iconMap['Medical Device']; // Default

            // Match title to icon
            if (title.includes('MHRA') || title.includes('Medical Device')) path = iconMap['Medical Device'];
            else if (title.includes('DTAC')) path = iconMap['DTAC'];
            else if (title.includes('DSPT') || title.includes('Toolkit')) path = iconMap['DSPT'];
            else if (title.includes('Cyber') || title.includes('Secure')) path = iconMap['Cyber Essentials'];
            else if (title.includes('GDPR') || title.includes('DPIA')) path = iconMap['GDPR'];
            else if (title.includes('Interoperability') || title.includes('Connect')) path = iconMap['Interoperability'];
            else if (title.includes('DCB0129') || title.includes('Clinical')) path = iconMap['DCB0129'];
            else if (title.includes('Governance') || title.includes('Oversight')) path = iconMap['Governance'];
            else if (title.includes('Safety') || title.includes('Risk')) path = iconMap['Safety'];
            else if (title.includes('ISO') || title.includes('Quality')) path = iconMap['ISO'];
            else if (title.includes('Azure')) path = iconMap['Azure'];
            else if (title.includes('Sovereignty') || title.includes('Hosting')) path = iconMap['Data Sovereignty'];
            else if (title.includes('Zero-Trust') || title.includes('Auth')) path = iconMap['Zero-Trust'];
            else if (title.includes('Visibility') || title.includes('Audit')) path = iconMap['Visibility'];
            else if (title.includes('AI') || title.includes('Machine Learning')) path = iconMap['AI Governance'];
            else if (title.includes('Policy') || title.includes('Regulatory')) path = iconMap['Policy'];

            const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            svg.setAttribute('viewBox', '0 0 24 24');
            svg.setAttribute('width', '40');
            svg.setAttribute('height', '40');
            svg.setAttribute('fill', 'none');
            svg.setAttribute('stroke', 'url(#icon-gradient)');
            svg.setAttribute('stroke-width', '1.5');
            svg.setAttribute('stroke-linecap', 'round');
            svg.setAttribute('stroke-linejoin', 'round');
            svg.classList.add('security-icon');
            svg.innerHTML = path;

            item.insertBefore(svg, item.firstChild);
        });
    }

    /**
     * VERCEL-STYLE SPOTLIGHT EFFECT
     * Tracks mouse over the container and updates CSS variables on cards
     */
    function initSpotlightEffect() {
        const container = document.querySelector('.security_wrapper');
        if (!container) return;

        const cards = Array.from(document.querySelectorAll('.services-security_item'));

        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            // Optional: Track container mouse coords
            // container.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
            // container.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);

            cards.forEach(card => {
                const cardRect = card.getBoundingClientRect();
                const x = e.clientX - cardRect.left;
                const y = e.clientY - cardRect.top;

                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }

})();
