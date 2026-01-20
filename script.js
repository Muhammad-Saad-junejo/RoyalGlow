// ===================================
// RoyalGlow Cleaners - JAVASCRIPT
// ===================================

'use strict';

// ===================================
// Smooth Scroll Navigation
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const navHeight = document.querySelector('.nav').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Navbar Scroll Effect
// ===================================

const nav = document.querySelector('.nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.style.boxShadow = '0 2px 12px rgba(26, 58, 58, 0.1)';
    } else {
        nav.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// Mobile Menu Toggle
// ===================================

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
        
        // Mobile menu styles
        if (navLinks.classList.contains('active')) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = '#fff';
            navLinks.style.padding = '2rem';
            navLinks.style.borderTop = '1px solid #e8e4df';
            navLinks.style.gap = '1.5rem';
        } else {
            setTimeout(() => {
                navLinks.style.display = '';
            }, 300);
        }
    });
}

// ===================================
// Scroll Reveal Animation
// ===================================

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

// Observe elements
document.querySelectorAll('.service-card, .pricing-card, .testimonial, .benefit').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
});

// ===================================
// Form Handling
// ===================================

const bookingForm = document.getElementById('bookingForm');
const successMessage = document.getElementById('successMessage');
const closeSuccessBtn = document.getElementById('closeSuccess');

// Set minimum date to today
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// Form submission
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            service: document.getElementById('service').value,
            date: document.getElementById('date').value,
            address: document.getElementById('address').value.trim(),
            message: document.getElementById('message').value.trim()
        };
        
        // Validate
        if (!validateForm(formData)) {
            return;
        }
        
        // Show success message
        bookingForm.style.display = 'none';
        successMessage.classList.add('active');
        
        // Log data (in production, send to server)
        console.log('Booking Request:', formData);
        
        // Reset form
        bookingForm.reset();
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
}

// Close success message
if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener('click', () => {
        successMessage.classList.remove('active');
        bookingForm.style.display = 'block';
    });
}

// ===================================
// Form Validation
// ===================================

function validateForm(data) {
    // Clear previous errors
    clearErrors();
    
    // Name validation
    if (!data.name || data.name.length < 2) {
        showError('name', 'Please enter your full name');
        return false;
    }
    
    // Email validation
    if (!data.email || !isValidEmail(data.email)) {
        showError('email', 'Please enter a valid email address');
        return false;
    }
    
    // Phone validation
    if (!data.phone || !isValidPhone(data.phone)) {
        showError('phone', 'Please enter a valid phone number');
        return false;
    }
    
    // Service validation
    if (!data.service) {
        showError('service', 'Please select a service');
        return false;
    }
    
    // Date validation
    if (!data.date) {
        showError('date', 'Please select a date');
        return false;
    }
    
    // Check if date is in the future
    const selectedDate = new Date(data.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        showError('date', 'Please select a future date');
        return false;
    }
    
    // Address validation
    if (!data.address || data.address.length < 5) {
        showError('address', 'Please enter a valid address');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function isValidPhone(phone) {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length >= 10;
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    
    field.style.borderColor = '#c9a86a';
    field.focus();
    
    // Create error message
    const error = document.createElement('div');
    error.className = 'error-message';
    error.style.color = '#a88b52';
    error.style.fontSize = '0.875rem';
    error.style.marginTop = '0.5rem';
    error.textContent = message;
    
    field.parentElement.appendChild(error);
    
    // Remove error on input
    field.addEventListener('input', function removeError() {
        field.style.borderColor = '';
        const errorMsg = field.parentElement.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.remove();
        }
        field.removeEventListener('input', removeError);
    });
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(error => error.remove());
    document.querySelectorAll('input, select, textarea').forEach(field => {
        field.style.borderColor = '';
    });
}

// ===================================
// Phone Number Formatting
// ===================================

const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 0) {
            if (value.length <= 3) {
                value = `(${value}`;
            } else if (value.length <= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            } else {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            }
        }
        
        e.target.value = value;
    });
}

// ===================================
// Scroll to Top Button
// ===================================

const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================================
// Stats Counter Animation
// ===================================

function animateCounter(element, target, suffix = '') {
    let current = 0;
    const increment = target / 60;
    const duration = 1500;
    const stepTime = duration / 60;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, stepTime);
}

// Trigger counter when visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = 'true';
            
            const stats = entry.target.querySelectorAll('.stat-number');
            stats.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                const suffix = text.includes('+') ? '+' : (text.includes('★') ? '★' : '');
                
                animateCounter(stat, number, suffix);
            });
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===================================
// Active Nav Link on Scroll
// ===================================

const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= (sectionTop - nav.offsetHeight - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinksAll.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = '#1a3a3a';
        }
    });
});

// ===================================
// Service Card Click Effect
// ===================================

document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', (e) => {
        if (!e.target.closest('a')) {
            const pricingSection = document.getElementById('pricing');
            if (pricingSection) {
                const navHeight = nav.offsetHeight;
                const targetPosition = pricingSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
    
    card.style.cursor = 'pointer';
});

// ===================================
// Prevent Form Resubmission Warning
// ===================================

window.addEventListener('beforeunload', (e) => {
    const formInputs = bookingForm?.querySelectorAll('input, select, textarea');
    if (!formInputs) return;
    
    let hasValue = false;
    
    formInputs.forEach(input => {
        if (input.value.trim() !== '' && input.id !== 'date') {
            hasValue = true;
        }
    });
    
    if (hasValue && !successMessage?.classList.contains('active')) {
        e.preventDefault();
        e.returnValue = '';
    }
});

// ===================================
// Smooth Page Load
// ===================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.4s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===================================
// Responsive Menu Close on Resize
// ===================================

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks?.classList.remove('active');
        menuToggle?.classList.remove('active');
        if (navLinks) navLinks.style.display = '';
    }
});

// ===================================
// Dynamic Footer Year
// ===================================

const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.textContent = `© ${currentYear} RoyalGlow Cleaners All rights reserved.`;
}

// ===================================
// Accessibility Enhancements
// ===================================

// Keyboard navigation for menu toggle
if (menuToggle) {
    menuToggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            menuToggle.click();
        }
    });
}

// Form keyboard navigation
if (bookingForm) {
    bookingForm.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'BUTTON') {
            e.preventDefault();
            const formElements = Array.from(bookingForm.elements);
            const currentIndex = formElements.indexOf(e.target);
            const nextElement = formElements[currentIndex + 1];
            
            if (nextElement && nextElement.tagName !== 'BUTTON') {
                nextElement.focus();
            }
        }
    });
}

// ===================================
// Pricing Card Animation Delay
// ===================================

document.querySelectorAll('.pricing-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
});

// ===================================
// Console Message
// ===================================

console.log(
    '%c◆ RoyalGlow Cleaners',
    'color: #1a3a3a; font-size: 24px; font-weight: 600; font-family: serif;'
);
console.log(
    '%cPremium Cleaning Services Website\nBuilt with HTML, CSS, and JavaScript',
    'color: #c9a86a; font-size: 14px;'
);

// ===================================
// Initialize Complete
// ===================================

console.log('✓ Website initialized successfully');