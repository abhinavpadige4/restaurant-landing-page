document.addEventListener('DOMContentLoaded', function() {
    // Mobile nav toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function() {
            navLinks.classList.toggle('open');
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !expanded);
        });
    }

    // Smooth scroll for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
                // Close mobile nav if open
                if (navLinks && navLinks.classList.contains('open')) {
                    navLinks.classList.remove('open');
                    if (navToggle) {
                        navToggle.setAttribute('aria-expanded', 'false');
                    }
                }
            }
        });
    });

    // Form validation
    const form = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    if (form && formMessage) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            let valid = true;
            let errorMessage = '';

            if (!name.value.trim()) {
                valid = false;
                errorMessage = 'Please enter your name.';
            } else if (!email.value.trim() || !isValidEmail(email.value)) {
                valid = false;
                errorMessage = 'Please enter a valid email address.';
            } else if (!message.value.trim()) {
                valid = false;
                errorMessage = 'Please enter a message.';
            }

            if (!valid) {
                formMessage.textContent = errorMessage;
                formMessage.style.color = 'red';
            } else {
                formMessage.textContent = 'Thank you! Your message has been sent.';
                formMessage.style.color = 'green';
                form.reset();
            }
        });
    }

    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});