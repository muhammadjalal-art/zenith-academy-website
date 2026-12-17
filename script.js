/* =========================================
   MOBILE NAVIGATION
========================================= */
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-nav');

if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!isOpen));
        primaryNav.classList.toggle('is-open', !isOpen);
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navToggle.setAttribute('aria-expanded', 'false');
            primaryNav.classList.remove('is-open');
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && primaryNav.classList.contains('is-open')) {
            navToggle.setAttribute('aria-expanded', 'false');
            primaryNav.classList.remove('is-open');
            navToggle.focus();
        }
    });
}

/* =========================================
   FOOTER YEAR (auto)
========================================= */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* =========================================
   CONTACT FORM VALIDATION
========================================= */
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

function setError(field, message) {
    const errEl = document.getElementById(`${field.id}-error`);
    if (errEl) errEl.textContent = message;
    field.setAttribute('aria-invalid', 'true');
}

function clearError(field) {
    const errEl = document.getElementById(`${field.id}-error`);
    if (errEl) errEl.textContent = '';
    field.removeAttribute('aria-invalid');
}

function validateField(field) {
    const value = field.value.trim();

    if (field.required && !value) {
        setError(field, 'This field is required.');
        return false;
    }

    if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setError(field, 'Please enter a valid email address.');
        return false;
    }

    if (field.type === 'tel' && value && !/^03[0-9]{9}$/.test(value)) {
        setError(field, 'Enter a valid Pakistani mobile number (03XXXXXXXXX).');
        return false;
    }

    if (field.minLength > 0 && value && value.length < field.minLength) {
        setError(field, `Minimum ${field.minLength} characters required.`);
        return false;
    }

    clearError(field);
    return true;
}

if (form) {
    const fields = form.querySelectorAll('input, textarea, select');

    fields.forEach((field) => {
        field.addEventListener('blur', () => {
            if (field.required || field.value.trim()) {
                validateField(field);
            }
        });

        field.addEventListener('input', () => {
            if (field.getAttribute('aria-invalid') === 'true') {
                validateField(field);
            }
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;
        fields.forEach((field) => {
            if (field.required && !validateField(field)) isValid = false;
        });

        if (!isValid) {
            statusEl.textContent = 'Please fix the errors above.';
            statusEl.className = 'form-status error';
            const firstInvalid = form.querySelector('[aria-invalid="true"]');
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        // TODO: yahan apna backend API call lagao (fetch / axios)
        // Example:
        // fetch('/api/contact', { method: 'POST', body: JSON.stringify({...}) })

        statusEl.textContent = 'Thank you! We will get back to you within 24 hours.';
        statusEl.className = 'form-status success';
        form.reset();
        fields.forEach(clearError);

        setTimeout(() => {
            statusEl.textContent = '';
            statusEl.className = 'form-status';
        }, 6000);
    });
}

/* =========================================
   SCROLL SPY — active nav link
========================================= */
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.primary-nav a[href^="#"]');

if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    navLinks.forEach((link) => {
                        const isActive = link.getAttribute('href') === `#${id}`;
                        link.classList.toggle('active', isActive);
                        if (isActive) link.setAttribute('aria-current', 'page');
                        else link.removeAttribute('aria-current');
                    });
                }
            });
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
}