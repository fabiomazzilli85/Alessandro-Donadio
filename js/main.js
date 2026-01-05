// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = mobileMenuBtn.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Close mobile menu when clicking on a link
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Scroll animations for fade-in elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply fade-in animation to sections
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        fadeObserver.observe(section);
    });
});

// Scroll to top button
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.remove('hidden');
    } else {
        scrollTopBtn.classList.add('hidden');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Header shadow on scroll
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 10) {
        header.classList.add('shadow-md');
    } else {
        header.classList.remove('shadow-md');
    }
});

// Contact Form Validation and Submission
const contactForm = document.getElementById('contact-form');
const successModal = document.getElementById('success-modal');
const closeModalBtn = document.getElementById('close-modal');

// Form validation functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function validatePhone(phone) {
    if (!phone) return true; // Phone is optional
    const re = /^[\d\s\+\-\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 8;
}

function showError(input, message) {
    const formGroup = input.parentElement;
    const existingError = formGroup.querySelector('.error-message');

    if (existingError) {
        existingError.remove();
    }

    input.classList.add('border-red-500');
    input.classList.remove('border-gray-300');

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message text-red-500 text-sm mt-1';
    errorDiv.textContent = message;
    formGroup.appendChild(errorDiv);
}

function clearError(input) {
    const formGroup = input.parentElement;
    const existingError = formGroup.querySelector('.error-message');

    if (existingError) {
        existingError.remove();
    }

    input.classList.remove('border-red-500');
    input.classList.add('border-gray-300');
}

// Real-time validation
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('telefono');

emailInput.addEventListener('blur', () => {
    if (emailInput.value && !validateEmail(emailInput.value)) {
        showError(emailInput, 'Inserisci un indirizzo email valido');
    } else {
        clearError(emailInput);
    }
});

phoneInput.addEventListener('blur', () => {
    if (phoneInput.value && !validatePhone(phoneInput.value)) {
        showError(phoneInput, 'Inserisci un numero di telefono valido');
    } else {
        clearError(phoneInput);
    }
});

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Get form values
    const nome = document.getElementById('nome').value.trim();
    const cognome = document.getElementById('cognome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const motivo = document.getElementById('motivo').value;
    const modalita = document.getElementById('modalita').value;
    const disponibilita = document.getElementById('disponibilita').value.trim();
    const messaggio = document.getElementById('messaggio').value.trim();
    const privacy = document.getElementById('privacy').checked;

    // Clear all previous errors
    const allInputs = contactForm.querySelectorAll('input, select, textarea');
    allInputs.forEach(input => clearError(input));

    // Validate Nome
    if (!nome || nome.length < 2) {
        showError(document.getElementById('nome'), 'Il nome deve contenere almeno 2 caratteri');
        isValid = false;
    }

    // Validate Cognome
    if (!cognome || cognome.length < 2) {
        showError(document.getElementById('cognome'), 'Il cognome deve contenere almeno 2 caratteri');
        isValid = false;
    }

    // Validate Email
    if (!validateEmail(email)) {
        showError(document.getElementById('email'), 'Inserisci un indirizzo email valido');
        isValid = false;
    }

    // Validate Phone (if provided)
    if (telefono && !validatePhone(telefono)) {
        showError(document.getElementById('telefono'), 'Inserisci un numero di telefono valido');
        isValid = false;
    }

    // Validate Motivo
    if (!motivo) {
        showError(document.getElementById('motivo'), 'Seleziona un motivo del contatto');
        isValid = false;
    }

    // Validate Modalità
    if (!modalita) {
        showError(document.getElementById('modalita'), 'Seleziona una preferenza modalità');
        isValid = false;
    }

    // Validate Messaggio
    if (!messaggio || messaggio.length < 10) {
        showError(document.getElementById('messaggio'), 'Il messaggio deve contenere almeno 10 caratteri');
        isValid = false;
    }

    // Validate Privacy
    if (!privacy) {
        const privacyLabel = document.querySelector('label[for="privacy"]');
        const privacyCheckbox = document.getElementById('privacy');
        showError(privacyCheckbox, 'Devi accettare il trattamento dei dati personali');
        isValid = false;
    }

    if (!isValid) {
        // Scroll to first error
        const firstError = contactForm.querySelector('.error-message');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }

    // If validation passes, show success modal
    // In a real implementation, you would send this data to a server
    console.log('Form Data:', {
        nome,
        cognome,
        email,
        telefono,
        motivo,
        modalita,
        disponibilita,
        messaggio,
        privacy
    });

    // Show success modal
    successModal.classList.remove('hidden');

    // Reset form
    contactForm.reset();

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Close modal
closeModalBtn.addEventListener('click', () => {
    successModal.classList.add('hidden');
});

// Close modal when clicking outside
successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
        successModal.classList.add('hidden');
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !successModal.classList.contains('hidden')) {
        successModal.classList.add('hidden');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const headerHeight = document.getElementById('header').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Lazy loading for images (if you add images later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Animation for intervention cards on scroll
const cards = document.querySelectorAll('.bg-white.p-6.rounded-2xl');
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 50);
            cardObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    cardObserver.observe(card);
});

// Active navigation link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

function highlightNavigation() {
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 100) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-primary', 'font-semibold');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('text-primary', 'font-semibold');
        }
    });
}

window.addEventListener('scroll', highlightNavigation);
window.addEventListener('load', highlightNavigation);

// Accessibility: Focus trap in modal
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        }
    });
}

// Apply focus trap to modal
const modalContent = successModal.querySelector('.bg-white');
if (modalContent) {
    trapFocus(modalContent);
}

// Print-friendly styling
if (window.matchMedia) {
    const mediaQueryList = window.matchMedia('print');
    mediaQueryList.addListener((mql) => {
        if (mql.matches) {
            // Hide navigation and buttons when printing
            document.getElementById('header').style.display = 'none';
            document.getElementById('scroll-top').style.display = 'none';
        } else {
            document.getElementById('header').style.display = 'block';
        }
    });
}

// Performance: Debounce scroll events
function debounce(func, wait = 10, immediate = false) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll handlers
const debouncedScrollHandler = debounce(() => {
    highlightNavigation();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

console.log('Alessandro Donadio - Website loaded successfully! 🎉');
