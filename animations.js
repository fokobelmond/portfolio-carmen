/**
 * ========================================
 * PORTFOLIO CARMEN - ANIMATIONS JS
 * Vehicle separators - GAUCHE → DROITE
 * Animations LENTES et fluides
 * ========================================
 */

// Wait for GSAP and ScrollTrigger to load
document.addEventListener('DOMContentLoaded', function() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Initialize all vehicle animations
    initAirplaneAnimations();
    initTruckAnimation();
    initShipAnimations();
    
    // Refresh ScrollTrigger after everything is loaded
    window.addEventListener('load', () => {
        ScrollTrigger.refresh();
    });
});

/**
 * ========================================
 * AIRPLANE ANIMATIONS
 * Toujours GAUCHE → DROITE
 * Animation LENTE (4-5 secondes)
 * ========================================
 */
function initAirplaneAnimations() {
    const screenWidth = window.innerWidth;
    const vehicleOffset = 200;
    
    // First airplane separator (About → Experience)
    const airplane1Container = document.querySelector('#airplane-separator-1 .vehicle-container');
    if (airplane1Container) {
        gsap.set(airplane1Container, {
            x: -vehicleOffset,
            y: '-50%',
            rotation: -2
        });
        
        ScrollTrigger.create({
            trigger: '#airplane-separator-1',
            start: 'top 85%',
            onEnter: () => {
                // Reset position à gauche
                gsap.set(airplane1Container, { x: -vehicleOffset, rotation: -2 });
                
                // Animation LENTE gauche → droite
                gsap.to(airplane1Container, {
                    x: screenWidth + vehicleOffset,
                    rotation: 2,
                    duration: 4.5, // Animation lente
                    ease: 'power1.inOut'
                });
                
                // Mouvement vertical doux
                gsap.to(airplane1Container, {
                    y: '-55%',
                    duration: 0.8,
                    yoyo: true,
                    repeat: 5,
                    ease: 'sine.inOut'
                });
            }
        });
    }
    
    // Second airplane separator (Certifications → Education)
    // AUSSI gauche → droite
    const airplane2Container = document.querySelector('#airplane-separator-2 .vehicle-container');
    if (airplane2Container) {
        gsap.set(airplane2Container, {
            x: -vehicleOffset,
            y: '-50%',
            rotation: -2
        });
        
        ScrollTrigger.create({
            trigger: '#airplane-separator-2',
            start: 'top 85%',
            onEnter: () => {
                // Reset position à gauche
                gsap.set(airplane2Container, { x: -vehicleOffset, rotation: -2 });
                
                // Animation LENTE gauche → droite
                gsap.to(airplane2Container, {
                    x: screenWidth + vehicleOffset,
                    rotation: 2,
                    duration: 4.5,
                    ease: 'power1.inOut'
                });
                
                // Mouvement vertical doux
                gsap.to(airplane2Container, {
                    y: '-45%',
                    duration: 0.8,
                    yoyo: true,
                    repeat: 5,
                    ease: 'sine.inOut'
                });
            }
        });
    }
}

/**
 * ========================================
 * TRUCK ANIMATION
 * GAUCHE → DROITE - Animation LENTE
 * ========================================
 */
function initTruckAnimation() {
    const screenWidth = window.innerWidth;
    const vehicleOffset = 200;
    
    const truckSeparator = document.querySelector('#truck-separator');
    const truckContainer = document.querySelector('#truck-separator .vehicle-container');
    
    if (truckContainer && truckSeparator) {
        gsap.set(truckContainer, {
            x: -vehicleOffset,
            y: '-50%'
        });
        
        ScrollTrigger.create({
            trigger: '#truck-separator',
            start: 'top 85%',
            onEnter: () => {
                // Activer l'animation de la route
                truckSeparator.classList.add('animating');
                
                // Reset position à gauche
                gsap.set(truckContainer, { x: -vehicleOffset });
                
                // Animation LENTE gauche → droite
                gsap.to(truckContainer, {
                    x: screenWidth + vehicleOffset,
                    duration: 5, // Animation lente
                    ease: 'power1.inOut',
                    onComplete: () => {
                        truckSeparator.classList.remove('animating');
                    }
                });
                
                // Effet de rebond des roues (léger)
                gsap.to(truckContainer, {
                    y: '-52%',
                    duration: 0.15,
                    yoyo: true,
                    repeat: 30,
                    ease: 'sine.inOut'
                });
            }
        });
    }
}

/**
 * ========================================
 * SHIP ANIMATIONS
 * GAUCHE → DROITE - Animation LENTE
 * ========================================
 */
function initShipAnimations() {
    const screenWidth = window.innerWidth;
    const vehicleOffset = 250;
    
    // First ship separator (Education → Skills)
    const ship1Container = document.querySelector('#ship-separator .vehicle-container');
    if (ship1Container) {
        gsap.set(ship1Container, {
            x: -vehicleOffset,
            y: '-50%',
            rotation: 0
        });
        
        ScrollTrigger.create({
            trigger: '#ship-separator',
            start: 'top 85%',
            onEnter: () => {
                // Reset position à gauche
                gsap.set(ship1Container, { x: -vehicleOffset, rotation: 0 });
                
                // Animation LENTE gauche → droite
                gsap.to(ship1Container, {
                    x: screenWidth + vehicleOffset,
                    duration: 6, // Animation très lente pour le bateau
                    ease: 'power1.inOut'
                });
                
                // Mouvement de tangage (rotation douce)
                gsap.to(ship1Container, {
                    rotation: 3,
                    duration: 1,
                    yoyo: true,
                    repeat: 10,
                    ease: 'sine.inOut'
                });
                
                // Mouvement de houle (vertical doux)
                gsap.to(ship1Container, {
                    y: '-55%',
                    duration: 0.8,
                    yoyo: true,
                    repeat: 12,
                    ease: 'sine.inOut'
                });
            }
        });
    }
    
    // Second ship separator (Interests → Contact)
    // AUSSI gauche → droite
    const ship2Container = document.querySelector('#ship-separator-2 .vehicle-container');
    if (ship2Container) {
        gsap.set(ship2Container, {
            x: -vehicleOffset,
            y: '-50%',
            rotation: 0
        });
        
        ScrollTrigger.create({
            trigger: '#ship-separator-2',
            start: 'top 85%',
            onEnter: () => {
                // Reset position à gauche
                gsap.set(ship2Container, { x: -vehicleOffset, rotation: 0 });
                
                // Animation LENTE gauche → droite
                gsap.to(ship2Container, {
                    x: screenWidth + vehicleOffset,
                    duration: 6,
                    ease: 'power1.inOut'
                });
                
                // Mouvement de tangage
                gsap.to(ship2Container, {
                    rotation: 3,
                    duration: 1,
                    yoyo: true,
                    repeat: 10,
                    ease: 'sine.inOut'
                });
                
                // Mouvement de houle
                gsap.to(ship2Container, {
                    y: '-45%',
                    duration: 0.8,
                    yoyo: true,
                    repeat: 12,
                    ease: 'sine.inOut'
                });
            }
        });
    }
}

/**
 * ========================================
 * RECALCULER SUR RESIZE
 * ========================================
 */
window.addEventListener('resize', debounce(() => {
    ScrollTrigger.refresh();
}, 250));

function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

/**
 * ========================================
 * SECTION ANIMATIONS WITH GSAP
 * Enhanced reveal animations
 * ========================================
 */
function initGSAPRevealAnimations() {
    // Hero section animation - fromTo pour fiabilité
    gsap.fromTo('.hero-badge', 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power2.out' }
    );
    
    gsap.fromTo('.hero-title .title-line', 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, delay: 0.4, ease: 'power2.out' }
    );
    
    gsap.fromTo('.hero-subtitle', 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.8, ease: 'power2.out' }
    );
    
    gsap.fromTo('.hero-tagline', 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 1, ease: 'power2.out' }
    );
    
    gsap.fromTo('.hero-cta', 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 1.2, ease: 'power2.out' }
    );
    
    // Section headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.fromTo(header, 
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: header,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });
    
    // Highlight cards stagger animation
    gsap.utils.toArray('.highlight-card').forEach((card, i) => {
        gsap.fromTo(card, 
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                delay: i * 0.1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });
    
    // Certification cards
    gsap.utils.toArray('.cert-card').forEach((card, i) => {
        gsap.fromTo(card, 
            { opacity: 0, y: 50, scale: 0.95 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                delay: i * 0.1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });
    
    // Timeline items - Animation fiable avec fromTo
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
        gsap.fromTo(item, 
            { opacity: 0, x: -50 },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                delay: i * 0.15,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });
    
    // Education items
    gsap.utils.toArray('.edu-item').forEach((item, i) => {
        gsap.fromTo(item, 
            { opacity: 0, x: -40 },
            {
                opacity: 1,
                x: 0,
                duration: 0.7,
                delay: i * 0.15,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });
    
    // Skill categories
    gsap.utils.toArray('.skill-category').forEach((category, i) => {
        gsap.fromTo(category, 
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                delay: i * 0.1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: category,
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });
    
    // Interest items
    gsap.utils.toArray('.interest-item').forEach((item, i) => {
        gsap.fromTo(item, 
            { opacity: 0, scale: 0.8 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                delay: i * 0.08,
                ease: 'back.out(1.5)',
                scrollTrigger: {
                    trigger: '.interests-grid',
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });
    
    // Contact card
    gsap.fromTo('.contact-card', 
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.contact-card',
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        }
    );
}

// Initialize GSAP reveal animations after page load
window.addEventListener('load', initGSAPRevealAnimations);

/**
 * ========================================
 * PARALLAX EFFECTS (Subtle)
 * ========================================
 */
function initParallaxEffects() {
    // Hero background subtle parallax
    gsap.to('.hero-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });
}

// Initialize parallax after load
window.addEventListener('load', initParallaxEffects);

/**
 * ========================================
 * PERFORMANCE OPTIMIZATION
 * ========================================
 */
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        gsap.globalTimeline.pause();
    } else {
        gsap.globalTimeline.resume();
    }
});
