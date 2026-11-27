/* ============================================
   La Bella Cucina — Interactivity
   Mobile nav toggle, form validation, smooth scroll
   ============================================ */

document.addEventListener("DOMContentLoaded", function () {
  // ---------- Mobile nav toggle ----------
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when a nav link is clicked (mobile)
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Smooth scroll (fallback for older browsers) ----------
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  // ---------- Contact form validation ----------
  const form = document.getElementById("contact-form");
  if (form) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    const status = document.getElementById("form-status");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validateName() {
      const value = nameInput.value.trim();
      if (value.length === 0) {
        nameError.textContent = "Please enter your name.";
        return false;
      }
      if (value.length < 2) {
        nameError.textContent = "Name must be at least 2 characters.";
        return false;
      }
      nameError.textContent = "";
      return true;
    }

    function validateEmail() {
      const value = emailInput.value.trim();
      if (value.length === 0) {
        emailError.textContent = "Please enter your email.";
        return false;
      }
      if (!emailRegex.test(value)) {
        emailError.textContent = "Please enter a valid email address.";
        return false;
      }
      emailError.textContent = "";
      return true;
    }

    function validateMessage() {
      const value = messageInput.value.trim();
      if (value.length === 0) {
        messageError.textContent = "Please enter a message.";
        return false;
      }
      if (value.length < 10) {
        messageError.textContent = "Message must be at least 10 characters.";
        return false;
      }
      messageError.textContent = "";
      return true;
    }

    // Live validation on blur
    nameInput.addEventListener("blur", validateName);
    emailInput.addEventListener("blur", validateEmail);
    messageInput.addEventListener("blur", validateMessage);

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const nameOk = validateName();
      const emailOk = validateEmail();
      const messageOk = validateMessage();

      if (nameOk && emailOk && messageOk) {
        status.textContent = "Thank you! Your message has been sent. We'll be in touch soon.";
        status.className = "form-status success";
        form.reset();
      } else {
        status.textContent = "Please fix the errors above and try again.";
        status.className = "form-status error";
      }
    });
  }
});
