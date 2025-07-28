/**
 * Navigation Component JavaScript
 * Handles mobile menu, smooth scrolling, active states, and scroll effects
 */

class Navigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('section[id]');
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.setupScrollEffects();
        this.setupActiveNavigation();
    }

    bindEvents() {
        // Mobile menu toggle
        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => this.toggleMobileMenu());
        }

        // Close mobile menu when clicking on links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMobileMenu());
        });

        // Smooth scrolling for navigation links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleSmoothScroll(e));
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => this.handleOutsideClick(e));
    }

    toggleMobileMenu() {
        this.hamburger.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = this.navMenu.classList.contains('active') ? 'hidden' : '';
        
        // Debug logging
        console.log('Mobile menu toggled:', this.navMenu.classList.contains('active'));
    }

    closeMobileMenu() {
        this.hamburger.classList.remove('active');
        this.navMenu.classList.remove('active');
        document.body.style.overflow = '';
        
        // Debug logging
        console.log('Mobile menu closed');
    }

    handleOutsideClick(e) {
        if (this.navMenu.classList.contains('active') && 
            !this.navbar.contains(e.target)) {
            this.closeMobileMenu();
        }
    }

    handleSmoothScroll(e) {
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Debug logging
            console.log('Scrolling to:', targetId);
        }
    }

    setupScrollEffects() {
        window.addEventListener('scroll', () => {
            this.handleScrollEffects();
        });
    }

    handleScrollEffects() {
        // Add scrolled class for styling changes
        if (window.scrollY > 100) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
    }

    setupActiveNavigation() {
        window.addEventListener('scroll', () => {
            this.updateActiveNavigation();
        });
    }

    updateActiveNavigation() {
        let current = '';
        const scrollPosition = window.scrollY + 200; // Offset for better detection

        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        // Update active state
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });

        // Debug logging (only in development)
        if (current && window.location.hostname === 'localhost') {
            console.log('Active section:', current);
        }
    }

    // Debug methods
    enableDebugMode() {
        this.navbar.classList.add('debug');
        this.navMenu.classList.add('debug');
        this.navLinks.forEach(link => {
            link.parentElement.classList.add('debug');
        });
        console.log('Navigation debug mode enabled');
    }

    disableDebugMode() {
        this.navbar.classList.remove('debug');
        this.navMenu.classList.remove('debug');
        this.navLinks.forEach(link => {
            link.parentElement.classList.remove('debug');
        });
        console.log('Navigation debug mode disabled');
    }

    // Public methods for external use
    scrollToSection(sectionId) {
        const targetSection = document.querySelector(sectionId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    getCurrentSection() {
        let current = '';
        const scrollPosition = window.scrollY + 200;
        
        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        return current;
    }
}

// Initialize navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const navigation = new Navigation();
    
    // Make navigation globally available for debugging
    window.portfolioNavigation = navigation;
    
    // Enable debug mode in development
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        // Uncomment the next line to enable debug mode
        // navigation.enableDebugMode();
    }
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Navigation;
} 