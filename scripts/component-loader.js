/**
 * Component Loader
 * Handles loading of modular components into the main portfolio
 */

class ComponentLoader {
    constructor() {
        this.components = {
            'about': 'components/about.html',
            'skills': 'components/skills.html',
            'projects': 'components/projects.html',
            'contact': 'components/contact.html',
            'footer': 'components/footer.html'
        };
        this.loadedComponents = new Set();
    }

    async loadComponent(componentName, containerId) {
        try {
            const response = await fetch(this.components[componentName]);
            if (!response.ok) {
                throw new Error(`Failed to load ${componentName} component`);
            }
            
            const html = await response.text();
            const container = document.getElementById(containerId);
            
            if (container) {
                container.innerHTML = html;
                this.loadedComponents.add(componentName);
                console.log(`✅ ${componentName} component loaded successfully`);
                
                // Trigger any component-specific initialization
                this.initializeComponent(componentName);
                
                return true;
            } else {
                console.error(`❌ Container ${containerId} not found for ${componentName} component`);
                return false;
            }
        } catch (error) {
            console.error(`❌ Error loading ${componentName} component:`, error);
            this.showFallback(componentName, containerId);
            return false;
        }
    }

    async loadAllComponents() {
        const loadPromises = [
            this.loadComponent('about', 'about-container'),
            this.loadComponent('skills', 'skills-container'),
            this.loadComponent('projects', 'projects-container'),
            this.loadComponent('contact', 'contact-container'),
            this.loadComponent('footer', 'footer-container')
        ];

        try {
            await Promise.all(loadPromises);
            console.log('🎉 All components loaded successfully');
            this.onAllComponentsLoaded();
        } catch (error) {
            console.error('❌ Error loading components:', error);
        }
    }

    initializeComponent(componentName) {
        switch (componentName) {
            case 'contact':
                this.initializeContactForm();
                break;
            case 'projects':
                this.initializeProjectCards();
                break;
            case 'skills':
                this.initializeSkillItems();
                break;
        }
    }

    initializeContactForm() {
        const contactForm = document.querySelector('.contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', this.handleContactFormSubmit.bind(this));
            console.log('📧 Contact form initialized');
        }
    }

    initializeProjectCards() {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            card.addEventListener('click', this.handleProjectCardClick.bind(this));
        });
        
        // Initialize project link functionality
        this.initializeProjectLinks();
        console.log('📁 Project cards initialized');
    }

    initializeProjectLinks() {
        // Handle "View Details" buttons
        const detailLinks = document.querySelectorAll('.project-link.project-details');
        detailLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent card click event
                this.handleViewDetails(e);
            });
        });
    }

    handleViewDetails(e) {
        const link = e.currentTarget;
        const projectCard = link.closest('.project-card');
        const projectName = projectCard.querySelector('h3').textContent;
        const url = link.href;
        
        console.log(`🔍 Opening details for: ${projectName}`);
        
        // Add loading state
        link.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening...';
        link.style.pointerEvents = 'none';
        
        // Simulate loading delay for better UX
        setTimeout(() => {
            window.location.href = url;
        }, 300);
    }

    initializeSkillItems() {
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach(item => {
            item.addEventListener('mouseenter', this.handleSkillItemHover.bind(this));
            item.addEventListener('mouseleave', this.handleSkillItemLeave.bind(this));
        });
        console.log('🛠️ Skill items initialized');
    }

    handleContactFormSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            this.showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (!this.isValidEmail(email)) {
            this.showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate form submission
        this.showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        e.target.reset();
    }

    handleProjectCardClick(e) {
        // Only trigger if not clicking on links
        if (!e.target.closest('.project-link')) {
            const card = e.currentTarget;
            card.style.transform = 'translateY(-15px) scale(1.02)';
            setTimeout(() => {
                card.style.transform = 'translateY(-10px)';
            }, 150);
        }
    }

    handleSkillItemHover(e) {
        e.target.style.transform = 'scale(1.05) translateY(-2px)';
    }

    handleSkillItemLeave(e) {
        e.target.style.transform = 'scale(1) translateY(0)';
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 400px;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    showFallback(componentName, containerId) {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = `<div class="component-error">
                <p>⚠️ Failed to load ${componentName} component. Please refresh the page.</p>
            </div>`;
        }
    }

    onAllComponentsLoaded() {
        // Trigger any post-loading animations or effects
        this.triggerAnimations();
    }

    triggerAnimations() {
        // Add fade-in animation to loaded components
        const components = document.querySelectorAll('#about-container, #skills-container, #projects-container, #contact-container');
        components.forEach((component, index) => {
            component.style.opacity = '0';
            component.style.transform = 'translateY(30px)';
            component.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            setTimeout(() => {
                component.style.opacity = '1';
                component.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }

    // Debug methods
    getLoadedComponents() {
        return Array.from(this.loadedComponents);
    }

    reloadComponent(componentName) {
        if (this.components[componentName]) {
            this.loadedComponents.delete(componentName);
            return this.loadComponent(componentName, `${componentName}-container`);
        }
        console.error(`Component ${componentName} not found`);
        return false;
    }
}

// Initialize component loader when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const componentLoader = new ComponentLoader();
    
    // Make component loader globally available for debugging
    window.portfolioComponentLoader = componentLoader;
    
    // Load all components
    componentLoader.loadAllComponents();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ComponentLoader;
} 