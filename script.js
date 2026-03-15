// ========================
// STATE MANAGEMENT
// ========================

let currentLang = 'mk';

const translations = {
    en: {
        'nav-home': 'Home',
        'nav-services': 'Services',
        'nav-work': 'Work',
        'nav-contact': 'Contact',
        'hero-subtitle': 'Visual Artist · Skopje',
        'hero-descriptor': 'Tattoo · Murals · Illustration · Graffiti',
        'hero-cta': 'Explore Work',
        'hero-cta-2': 'Hire Me',
        'intro-text': 'Drash is a multidisciplinary visual artist based in Skopje, working across tattoo, street art, illustration and limited merch collections.',
        'services-title': 'What I Do',
        'service-tattoo': 'Tattoo',
        'service-tattoo-desc': 'Custom designs and bold expressions on skin.',
        'service-murals': 'Murals',
        'service-murals-desc': 'Large-scale street art and commissioned murals.',
        'service-illustration': 'Illustration',
        'service-illustration-desc': 'Digital and traditional illustration work.',
        'service-merch-desc': 'Limited edition apparel and art prints.',
        'service-link': 'Learn More',
        'portfolio-title': 'Featured Work',
        'show-more': 'Show More',
        'cta-title': 'Available for commissions and collaborations.',
        'cta-button': 'Start a Collaboration',
        'contact-title': 'Contact / Location',
        'footer-nav-title': 'Navigation',
        'footer-home': 'Home',
        'footer-tattoo': 'Tattoo',
        'footer-murals': 'Murals',
        'footer-illustration': 'Illustration',
        'footer-contact': 'Contact',
        'footer-copyright': '© 2026 Drash. All rights reserved.'
    },
    mk: {
        'nav-home': 'Почетна',
        'nav-services': 'Услуги',
        'nav-work': 'Работи',
        'nav-contact': 'Контакт',
        'hero-subtitle': 'Визуелен Уметник · Скопје',
        'hero-descriptor': 'Тетоважи · Мурали · Илустрација · Графити',
        'hero-cta': 'Погледни Работи',
        'hero-cta-2': 'Ангажирај Ме',
        'intro-text': 'Драш е мултидисциплинарен визуелен уметник од Скопје, кој работи во тетоважи, street art, илустрација и лимитирани merch колекции.',
        'services-title': 'Што Работам',
        'service-tattoo': 'Тетоважа',
        'service-tattoo-desc': 'Уникатни дизајни и силни изрази на кожа.',
        'service-murals': 'Мурали',
        'service-murals-desc': 'Голем street art и нарачани мурали.',
        'service-illustration': 'Илустрација',
        'service-illustration-desc': 'Дигитална и традиционална илустрација.',
        'service-merch-desc': 'Лимитирана облека и уметнички принтови.',
        'service-link': 'Дознај Повеќе',
        'portfolio-title': 'Истакнати Дела',
        'show-more': 'Прикажи повеќе',
        'cta-title': 'Достапен за нарачки и соработки.',
        'cta-button': 'Започни Соработка',
        'contact-title': 'Контакт / Локација',
        'footer-nav-title': 'Навигација',
        'footer-home': 'Почетна',
        'footer-tattoo': 'Тетоважа',
        'footer-murals': 'Мурали',
        'footer-illustration': 'Илустрација',
        'footer-contact': 'Контакт',
        'footer-copyright': '© 2026 Drash. Сите права задржани.'
    }
};

// ========================
// DOM ELEMENTS
// ========================

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const langBtns = document.querySelectorAll('.lang-btn');

// ========================
// NAVIGATION
// ========================

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Mobile dropdown toggle
const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.dropdown-toggle');
    
    toggle.addEventListener('click', (e) => {
        // On mobile, toggle dropdown instead of navigating
        if (window.innerWidth <= 992) {
            e.preventDefault();
            
            // Close other dropdowns
            dropdowns.forEach(otherDropdown => {
                if (otherDropdown !== dropdown) {
                    otherDropdown.classList.remove('active');
                }
            });
            
            // Toggle current dropdown
            dropdown.classList.toggle('active');
        }
    });
});

// Close dropdown when clicking dropdown links on mobile
const dropdownLinks = document.querySelectorAll('.dropdown-link');
dropdownLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 992) {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// Close mobile menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ========================
// SMOOTH SCROLL
// ========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================
// SCROLL REVEAL ANIMATION
// ========================

const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    
    // Query elements dynamically to include newly added portfolio items
    const revealElements = document.querySelectorAll('.reveal');
    
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < triggerBottom) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Initial check

// ========================
// LANGUAGE TOGGLE
// ========================

const updateLanguage = (lang) => {
    currentLang = lang;
    
    // Update active button
    langBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    
    // Update all translatable elements
    document.querySelectorAll('[data-en]').forEach(element => {
        const key = element.dataset[lang];
        if (key) {
            element.innerHTML = key;
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
};

langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        updateLanguage(btn.dataset.lang);
    });
});

// ========================
// FORM VALIDATION & SUBMISSION
// ========================
// Form removed - replaced with Google Maps
// Code kept for reference if form is needed in the future

/*
const showMessage = (message, type) => {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    
    setTimeout(() => {
        formMessage.className = 'form-message';
    }, 5000);
};

const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validation
    if (name.length < 2) {
        showMessage(
            currentLang === 'en' 
                ? 'Please enter a valid name.' 
                : 'Ве молиме внесете валидно име.',
            'error'
        );
        return;
    }
    
    if (!validateEmail(email)) {
        showMessage(
            currentLang === 'en' 
                ? 'Please enter a valid email address.' 
                : 'Ве молиме внесете валидна е-маил адреса.',
            'error'
        );
        return;
    }
    
    if (message.length < 10) {
        showMessage(
            currentLang === 'en' 
                ? 'Message must be at least 10 characters long.' 
                : 'Пораката мора да содржи најмалку 10 карактери.',
            'error'
        );
        return;
    }
    
    // Simulate form submission
    const submitBtn = contactForm.querySelector('.btn-primary');
    submitBtn.disabled = true;
    submitBtn.textContent = currentLang === 'en' ? 'Sending...' : 'Се испраќа...';
    
    setTimeout(() => {
        showMessage(
            currentLang === 'en' 
                ? 'Thank you! Your message has been sent successfully.' 
                : 'Ви благодариме! Вашата порака е успешно испратена.',
            'success'
        );
        
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = currentLang === 'en' ? 'Send Message' : 'Испрати порака';
    }, 1500);
});
*/

// ========================
// LOAD PORTFOLIO IMAGES DYNAMICALLY
// ========================
// 
// 📸 HOW TO ADD/REMOVE PORTFOLIO IMAGES:
// 
// 1. Name your images: 1.jpg, 2.jpg, 3.jpg, etc.
// 2. Place them in: images/portfolio/
// 3. Update 'totalImages' below to match your total number
// 4. Refresh the page - done!
// 
// SETTINGS:
// - totalImages: Total number of images in portfolio
// - visibleCount: How many images show initially (rest behind "Show More")
// ========================

const portfolioGrid = document.getElementById('portfolioGrid');
const totalImages = 9; // ⚠️ CHANGE THIS NUMBER when adding/removing images
const visibleCount = 6; // Number of images to show initially (before "Show More")

function loadPortfolioImages() {
    for (let i = 1; i <= totalImages; i++) {
        // Create portfolio item structure
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item reveal';
        
        // Add 'portfolio-hidden' class to images beyond visible count
        if (i > visibleCount) {
            portfolioItem.classList.add('portfolio-hidden');
        }
        
        const portfolioImage = document.createElement('div');
        portfolioImage.className = 'portfolio-image';
        
        const img = document.createElement('img');
        img.src = `images/portfolio/${i}.jpg`;
        img.alt = `Drash Tattoo Work ${i}`;
        img.loading = 'lazy';
        
        const overlay = document.createElement('div');
        overlay.className = 'portfolio-overlay';
        
        // Assemble the structure
        portfolioImage.appendChild(img);
        portfolioImage.appendChild(overlay);
        portfolioItem.appendChild(portfolioImage);
        portfolioGrid.appendChild(portfolioItem);
        
        // Prevent context menu on images
        img.addEventListener('contextmenu', (e) => {
            e.preventDefault();
        });
    }
    
    // Hide "Show More" button if all images are visible
    const showMoreBtn = document.getElementById('showMoreBtn');
    if (showMoreBtn && totalImages <= visibleCount) {
        showMoreBtn.classList.add('hidden');
    }
    
    // Trigger reveal animation after images are added to DOM
    setTimeout(() => {
        revealOnScroll();
    }, 50);
}

// ========================
// SHOW MORE PORTFOLIO ITEMS
// ========================

function initShowMoreButton() {
    const showMoreBtn = document.getElementById('showMoreBtn');
    const hiddenItems = document.querySelectorAll('.portfolio-hidden');
    
    if (showMoreBtn) {
        showMoreBtn.addEventListener('click', () => {
            hiddenItems.forEach(item => {
                item.classList.remove('portfolio-hidden');
            });
            
            // Hide the button after showing all items
            showMoreBtn.classList.add('hidden');
            
            // Trigger reveal animation for newly shown items
            setTimeout(() => {
                revealOnScroll();
            }, 100);
        });
    }
}

// ========================
// INITIALIZE
// ========================

document.addEventListener('DOMContentLoaded', () => {
    // Set initial language
    updateLanguage('mk');
    
    // Load portfolio images (includes reveal animation)
    loadPortfolioImages();
    
    // Initialize show more button functionality
    initShowMoreButton();
    
    // Trigger reveal check for other sections
    setTimeout(revealOnScroll, 100);
});
