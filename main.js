/**
 * ========================================
 * PORTFOLIO CARMEN - MAIN JS
 * Core functionality & interactions
 * ========================================
 */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initSmoothScroll();
    initCopyToClipboard();
    initSkillBars();
    initLanguageProgress();
    initRevealAnimations();
});

/**
 * ========================================
 * NAVIGATION
 * Scroll-based navbar styling
 * ========================================
 */
function initNavigation() {
    const navbar = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // Navbar scroll effect
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Active link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        });
    });
}

/**
 * ========================================
 * SMOOTH SCROLL
 * Enhanced smooth scrolling for anchor links
 * ========================================
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * ========================================
 * COPY TO CLIPBOARD
 * Contact info copy functionality
 * ========================================
 */
function initCopyToClipboard() {
    // Make copyToClipboard globally available
    window.copyToClipboard = function(text, element) {
        navigator.clipboard.writeText(text).then(() => {
            // Visual feedback
            element.classList.add('copied');
            const hint = element.querySelector('.copy-hint');
            if (hint) {
                const originalText = hint.textContent;
                hint.textContent = 'Copié !';
                
                setTimeout(() => {
                    element.classList.remove('copied');
                    hint.textContent = originalText;
                }, 2000);
            }
        }).catch(err => {
            console.error('Failed to copy:', err);
        });
    };
}

/**
 * ========================================
 * SKILL BARS
 * Animated progress bars on scroll
 * ========================================
 */
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
                bar.classList.add('animated');
                observer.unobserve(bar);
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    });
    
    skillBars.forEach(bar => observer.observe(bar));
}

/**
 * ========================================
 * LANGUAGE PROGRESS CIRCLES
 * Animated SVG circles on scroll
 * ========================================
 */
function initLanguageProgress() {
    const circles = document.querySelectorAll('.lang-progress circle.progress');
    const circumference = 2 * Math.PI * 45; // radius = 45
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const circle = entry.target;
                const percent = parseInt(circle.getAttribute('data-percent'));
                const offset = circumference - (percent / 100) * circumference;
                circle.style.strokeDasharray = `${circumference - offset} ${circumference}`;
                circle.parentElement.parentElement.classList.add('animated');
                observer.unobserve(circle);
            }
        });
    }, {
        threshold: 0.5
    });
    
    circles.forEach(circle => {
        circle.style.strokeDasharray = `0 ${circumference}`;
        observer.observe(circle);
    });
}

/**
 * ========================================
 * REVEAL ANIMATIONS
 * Laisse GSAP gérer les animations au scroll
 * ========================================
 */
function initRevealAnimations() {
    // Les animations sont gérées par GSAP dans animations.js
    // Cette fonction est gardée pour compatibilité mais ne cache plus les éléments
    console.log('Reveal animations initialized - GSAP handles scroll animations');
}

/**
 * ========================================
 * UTILITY FUNCTIONS
 * ========================================
 */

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

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

