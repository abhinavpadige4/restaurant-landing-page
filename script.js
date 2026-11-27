document.addEventListener('DOMContentLoaded', function() {
  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
      navMenu.classList.toggle('open');
      navToggle.classList.toggle('active');
    });
    // Close menu when a nav link is clicked
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        navMenu.classList.remove('open');
        navToggle.classList.remove('active');
      });
    });
  }

  // Contact form validation
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      let valid = true;

      // Clear previous errors
      const errors = form.querySelectorAll('.error');
      errors.forEach(err => err.textContent = '');

      // Validate name
      if (!name.value.trim()) {
        showError(name, 'Name is required.');
        valid = false;
      }

      // Validate email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim()) {
        showError(email, 'Email is required.');
        valid = false;
      } else if (!emailPattern.test(email.value.trim())) {
        showError(email, 'Please enter a valid email address.');
        valid = false;
      }

      // Validate message
      if (!message.value.trim()) {
        showError(message, 'Message is required.');
        valid = false;
      }

      if (valid) {
        // Mock POST /contact
        // In a real app, you'd fetch('/contact', { method: 'POST', body: ... })
        // For this static demo, we'll just show a success message.
        const success = document.getElementById('form-status');
        if (success) {
          success.textContent = 'Thank you! Your message has been sent.';
          success.style.display = 'block';
        }
        form.reset();
      }
    });
  }

  function showError(input, message) {
    const error = input.parentElement.querySelector('.error');
    if (error) {
      error.textContent = message;
    }
  }
});