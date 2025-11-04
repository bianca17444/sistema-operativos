// Particles Animation
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 2 + 's';
        particle.style.animationDuration = (3 + Math.random() * 2) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Toggle Interactive Cards
function toggleCard(header) {
    const card = header.parentElement;
    const content = card.querySelector('.card-content');
    const isActive = content.classList.contains('active');
    
    // Close all cards in the same container
    const container = card.parentElement;
    const allCards = container.querySelectorAll('.card-content');
    const allHeaders = container.querySelectorAll('.card-header');
    
    allCards.forEach(c => c.classList.remove('active'));
    allHeaders.forEach(h => h.classList.remove('active'));
    
    // Toggle current card
    if (!isActive) {
        content.classList.add('active');
        header.classList.add('active');
    }
}

// Tab Switching
function switchTab(event, tabId) {
    const tabButton = event.target;
    const tabContainer = tabButton.closest('.tabs-container');
    
    // Remove active class from all tabs and buttons
    const allButtons = tabContainer.querySelectorAll('.tab-button');
    const allContents = tabContainer.querySelectorAll('.tab-content');
    
    allButtons.forEach(btn => btn.classList.remove('active'));
    allContents.forEach(content => content.classList.remove('active'));
    
    // Add active class to clicked button and corresponding content
    tabButton.classList.add('active');
    const targetContent = document.getElementById(tabId);
    if (targetContent) {
        targetContent.classList.add('active');
    }
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    const elements = document.querySelectorAll('.interactive-card, .service-card, .ipc-card, .memory-card');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}

// Hover Effects for Service Cards
function setupHoverEffects() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Add Glow Effect on Scroll
function setupScrollGlow() {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        const scrollIndicator = document.querySelector('.scroll-indicator');
        
        if (scrollIndicator) {
            if (currentScroll > 100) {
                scrollIndicator.style.opacity = '0';
            } else {
                scrollIndicator.style.opacity = '0.5';
            }
        }
        
        lastScroll = currentScroll;
    });
}

// Keyboard Navigation for Tabs
function setupKeyboardNav() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            const focusedElement = document.activeElement;
            if (focusedElement.classList.contains('tab-button')) {
                e.preventDefault();
                const nextButton = focusedElement.nextElementSibling || 
                                 focusedElement.parentElement.firstElementChild;
                nextButton.focus();
                nextButton.click();
            }
        }
    });
}

// Copy Code to Clipboard
function setupCodeCopy() {
    const codeBlocks = document.querySelectorAll('.terminal-example');
    codeBlocks.forEach(block => {
        block.style.position = 'relative';
        block.style.cursor = 'pointer';
        
        block.addEventListener('click', function() {
            const code = this.querySelector('code').textContent;
            navigator.clipboard.writeText(code).then(() => {
                // Show feedback
                const feedback = document.createElement('div');
                feedback.textContent = '¡Copiado!';
                feedback.style.position = 'absolute';
                feedback.style.top = '10px';
                feedback.style.right = '10px';
                feedback.style.background = 'var(--color-primary)';
                feedback.style.color = 'var(--color-bg)';
                feedback.style.padding = '0.5rem 1rem';
                feedback.style.borderRadius = '0.5rem';
                feedback.style.fontSize = '0.875rem';
                feedback.style.fontWeight = '600';
                this.appendChild(feedback);
                
                setTimeout(() => {
                    feedback.remove();
                }, 2000);
            });
        });
    });
}

// Table Row Hover Effect
function setupTableEffects() {
    const tables = document.querySelectorAll('table');
    tables.forEach(table => {
        const rows = table.querySelectorAll('tbody tr');
        rows.forEach(row => {
            row.style.transition = 'background 0.3s ease, transform 0.2s ease';
            row.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.01)';
            });
            row.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        });
    });
}

// Add Loading Animation
function showLoadingAnimation() {
    const body = document.body;
    body.style.opacity = '0';
    
    setTimeout(() => {
        body.style.transition = 'opacity 0.5s ease';
        body.style.opacity = '1';
    }, 100);
}

// Responsive Menu Toggle (if needed in future)
function setupMobileMenu() {
    // Placeholder for future mobile menu functionality
    const isMobile = window.innerWidth < 768;
    
    if (isMobile) {
        // Adjust animations for mobile
        document.querySelectorAll('.floating').forEach(el => {
            el.style.animation = 'none';
        });
    }
}

// Back to Top Button
function setupBackToTop() {
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '↑';
    backToTop.className = 'back-to-top';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        background: var(--color-primary);
        color: var(--color-bg);
        border: none;
        border-radius: 50%;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.3s ease, transform 0.3s ease;
        z-index: 1000;
        box-shadow: var(--shadow-card);
    `;
    
    document.body.appendChild(backToTop);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTop.style.opacity = '1';
        } else {
            backToTop.style.opacity = '0';
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    backToTop.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    backToTop.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    showLoadingAnimation();
    createParticles();
    setupScrollAnimations();
    setupHoverEffects();
    setupScrollGlow();
    setupKeyboardNav();
    setupCodeCopy();
    setupTableEffects();
    setupMobileMenu();
    setupBackToTop();
    
    // Log message
    console.log('🚀 Sistemas Operativos - Página cargada correctamente');
    console.log('💡 Desarrollado con HTML, CSS y JavaScript puro');
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        setupMobileMenu();
    }, 250);
});

// Performance monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Página cargada en ${Math.round(loadTime)}ms`);
});
