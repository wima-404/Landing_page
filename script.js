
/* ================================
   META ADS LANDING PAGE - JAVASCRIPT
   Features: WhatsApp Integration, Meta Pixel Tracking, Scroll Animations, FAQ Accordion
   ================================ */

// ================================
// CONFIGURATION
// ================================
const CONFIG = {
    // IMPORTANT: Replace with your actual WhatsApp number (format: country code + number, no spaces or symbols)
    // Examples: '212612345678' (Morocco), '33612345678' (France), '1234567890' (USA)
    // WhatsApp Configuration - Replace with your actual number
    whatsappNumber: '212709696960', // Your WhatsApp number (Morocco: 212 + 0709696960)

    // Pre-filled WhatsApp message
    whatsappMessage: 'Hello! I\'m interested in your services. Please send me more details.',

    // Meta Pixel ID (already in HTML, but can be referenced here for events)
    metaPixelId: 'YOUR_PIXEL_ID',

    // Scroll animation settings
    animationThreshold: 0.15, // Percentage of element visible before animation triggers
};

// ================================
// WHATSAPP INTEGRATION
// ================================
function initWhatsApp() {
    const whatsappButtons = document.querySelectorAll('.whatsapp-btn');

    whatsappButtons.forEach((button, index) => {
        button.addEventListener('click', function (e) {
            e.preventDefault();

            // Get button location for tracking
            const buttonLocation = getButtonLocation(this);

            // Create WhatsApp deep link
            const message = encodeURIComponent(CONFIG.whatsappMessage);
            const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${message}`;

            // Track WhatsApp click with Meta Pixel
            trackWhatsAppClick(buttonLocation);

            // Open WhatsApp
            window.open(whatsappUrl, '_blank');
        });
    });
}

function getButtonLocation(button) {
    // Determine which section the button is in for tracking
    const section = button.closest('section');
    if (!section) return 'unknown';

    if (section.classList.contains('hero')) return 'hero';
    if (section.classList.contains('offer-section')) return 'offer';
    if (section.classList.contains('cta-section')) return 'final-cta';
    if (button.id === 'floating-btn') return 'floating-button';

    return 'other';
}

// ================================
// META PIXEL TRACKING
// ================================
function trackWhatsAppClick(location) {
    // Check if Meta Pixel is loaded
    if (typeof fbq === 'function') {
        // Track Contact event
        fbq('track', 'Contact', {
            content_name: 'WhatsApp Click',
            content_category: 'Contact Button',
            button_location: location,
            source: 'landing_page'
        });

        console.log('✓ Meta Pixel: Contact event tracked from ' + location);
    } else {
        console.warn('⚠ Meta Pixel not loaded. Please check your Pixel ID.');
    }
}

function trackLeadSubmission(formData) {
    // This function is ready if you add a form later
    if (typeof fbq === 'function') {
        fbq('track', 'Lead', {
            content_name: 'Lead Form Submission',
            content_category: 'Lead Generation',
            source: 'landing_page'
        });

        console.log('✓ Meta Pixel: Lead event tracked');
    }
}

// ================================
// SCROLL ANIMATIONS
// ================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');

    const observerOptions = {
        threshold: CONFIG.animationThreshold,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animation class
                entry.target.classList.add('aos-animate');

                // Optional: Unobserve after animation (remove if you want animations to repeat)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        // Add delay if specified
        const delay = element.getAttribute('data-aos-delay');
        if (delay) {
            element.style.transitionDelay = `${delay}ms`;
        }

        observer.observe(element);
    });
}

// ================================
// FAQ ACCORDION
// ================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            // Close other FAQs (optional - remove if you want multiple open at once)
            const wasActive = item.classList.contains('active');
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current FAQ
            if (!wasActive) {
                item.classList.add('active');
            }
        });
    });
}

// ================================
// FLOATING WHATSAPP BUTTON
// ================================
function initFloatingButton() {
    const floatingBtn = document.getElementById('floating-btn');
    const hero = document.getElementById('hero');

    if (!floatingBtn || !hero) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        const heroHeight = hero.offsetHeight;

        // Show button after scrolling past hero
        if (currentScroll > heroHeight * 0.5) {
            floatingBtn.classList.add('visible');
        } else {
            floatingBtn.classList.remove('visible');
        }

        lastScroll = currentScroll;
    });
}

// ================================
// SMOOTH SCROLL
// ================================
function initSmoothScroll() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Skip if it's just "#" or WhatsApp button
            if (href === '#' || this.classList.contains('whatsapp-btn')) {
                return;
            }

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ================================
// STATS COUNTER ANIMATION
// ================================
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);

    stats.forEach(stat => observer.observe(stat));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const timer = setInterval(() => {
        current += increment;

        if (current >= target) {
            element.textContent = target + (element.nextElementSibling?.textContent.includes('%') ? '' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ================================
// FORM HANDLING (if you add a form later)
// ================================
function initFormSubmission() {
    const forms = document.querySelectorAll('.lead-form');

    forms.forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);

            // Validate
            if (!data.phone || !data.name) {
                alert('Please fill in all required fields');
                return;
            }

            // Track lead event
            trackLeadSubmission(data);

            // Here you would typically send data to your backend
            // For now, just redirect to thank-you page
            console.log('Form submitted:', data);

            // Redirect to thank you page
            window.location.href = 'thank-you.html';
        });
    });
}

// ================================
// PAGE PERFORMANCE
// ================================
function initLazyLoading() {
    // Lazy load images if you add them
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ================================
// ADVANCED FEATURES
// ================================

// Custom Cursor
function initCustomCursor() {
    // Check if not mobile
    if (window.innerWidth < 768) return;

    // Create cursor elements
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    const cursorDot = document.createElement('div');
    cursorDot.className = 'custom-cursor-dot';

    document.body.appendChild(cursor);
    document.body.appendChild(cursorDot);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Instant update for dot
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });

    // Smooth follow for cursor ring
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Click effect
    document.addEventListener('mousedown', () => {
        cursor.classList.add('clicked');
    });

    document.addEventListener('mouseup', () => {
        cursor.classList.remove('clicked');
    });

    // Hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .faq-question');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
        });
    });
}

// Scroll Progress Bar
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;

        progressBar.style.width = scrollPercent + '%';
    });
}

// Parallax Effect
function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        parallaxElements.forEach((el, index) => {
            const speed = el.dataset.speed || 0.5;
            const offset = scrolled * speed * (index % 2 === 0 ? 1 : -1);
            el.style.transform = `translateY(${offset}px)`;
        });
    });
}

// 3D Tilt Cards
function init3DTilt() {
    const tiltCards = document.querySelectorAll('.tilt-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * 10;
            const rotateY = ((centerX - x) / centerX) * 10;

            card.style.setProperty('--rotate-x', `${rotateX}deg`);
            card.style.setProperty('--rotate-y', `${rotateY}deg`);
        });

        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--rotate-x', '0deg');
            card.style.setProperty('--rotate-y', '0deg');
        });
    });
}

// Particle System
function initParticles() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    heroSection.appendChild(particlesContainer);

    // Create particles
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Magnetic Buttons
function initMagneticButtons() {
    const magneticBtns = document.querySelectorAll('.btn');

    magneticBtns.forEach(btn => {
        btn.classList.add('magnetic-btn');

        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
}

// Page Loader
function initPageLoader() {
    // Create loader
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = '<div class="loader-spinner"></div>';
    document.body.appendChild(loader);

    // Hide loader when page is fully loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => {
                loader.remove();
            }, 500);
        }, 500);
    });
}

// Add floating animation to cards
function initFloatingCards() {
    const cards = document.querySelectorAll('.benefit-card, .testimonial-card');
    cards.forEach((card, index) => {
        if (index % 2 === 0) {
            card.classList.add('float-card');
            card.style.animationDelay = (index * 0.2) + 's';
        }
    });
}

// Add shine effect to CTA buttons
function initShineEffect() {
    const ctaButtons = document.querySelectorAll('.btn-primary');
    ctaButtons.forEach(btn => {
        btn.classList.add('shine-effect');
    });
}

// Add neon glow to headline
function initNeonGlow() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.classList.add('neon-glow');
    }
}

// ================================
// INITIALIZATION
// ================================
document.addEventListener('DOMContentLoaded', function () {
    console.log('🚀 Landing Page Initialized');

    // Initialize page loader first
    initPageLoader();

    // Initialize all core features
    initWhatsApp();
    initScrollAnimations();
    initFAQ();
    initFloatingButton();
    initSmoothScroll();
    initStatsCounter();
    initFormSubmission();
    initLazyLoading();

    // Initialize advanced features
    initCustomCursor();
    initScrollProgress();
    initParallax();
    init3DTilt();
    initParticles();
    initMagneticButtons();
    initFloatingCards();
    initShineEffect();
    initNeonGlow();

    // Configuration check
    if (CONFIG.whatsappNumber === '1234567890') {
        console.warn('⚠ IMPORTANT: Please update WhatsApp number in script.js (line 12)');
        console.warn('⚠ Format: CONFIG.whatsappNumber = "212612345678" (no spaces or symbols)');
    }

    if (CONFIG.metaPixelId === 'YOUR_PIXEL_ID') {
        console.warn('⚠ IMPORTANT: Please update Meta Pixel ID in index.html (line 35)');
    }

    console.log('✓ All features loaded successfully');
    console.log('✨ Advanced 3D effects enabled!');
});

// ================================
// ADDITIONAL HELPER FUNCTIONS
// ================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Track scroll depth (optional advanced tracking)
function trackScrollDepth() {
    let milestones = {
        25: false,
        50: false,
        75: false,
        100: false
    };

    const checkScrollDepth = debounce(() => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;

        Object.keys(milestones).forEach(milestone => {
            if (scrollPercent >= milestone && !milestones[milestone]) {
                milestones[milestone] = true;

                // Track with Meta Pixel
                if (typeof fbq === 'function') {
                    fbq('trackCustom', 'ScrollDepth', {
                        depth: milestone + '%'
                    });
                }

                console.log(`✓ Scroll depth: ${milestone}%`);
            }
        });
    }, 300);

    window.addEventListener('scroll', checkScrollDepth);
}

// Optional: Initialize scroll tracking (uncomment if you want this feature)
// trackScrollDepth();
