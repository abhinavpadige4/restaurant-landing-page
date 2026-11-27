/* =========================================================
   Saffron & Sage — Restaurant Landing Page
   Interactivity: mobile nav toggle, menu rendering,
   form validation, smooth scroll, dynamic year.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");

  function closeMenu() {
    if (navMenu) {
      navMenu.classList.remove("open");
    }
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
    }
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when a nav link is clicked (mobile UX)
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
      if (
        navMenu.classList.contains("open") &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  /* ---------- Menu data & rendering ---------- */
  var menuItems = [
    {
      name: "Charred Octopus",
      description:
        "Grilled octopus, smoked paprika, fingerling potatoes, and a lemon-herb emulsion.",
      price: 24,
      tag: "Signature",
      image:
        "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Wild Mushroom Risotto",
      description:
        "Creamy arborio rice, roasted wild mushrooms, aged parmesan, and truffle oil.",
      price: 19,
      tag: "Vegetarian",
      image:
        "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Herb-Crusted Salmon",
      description:
        "Pan-seared salmon, charred asparagus, beurre blanc, and fresh dill.",
      price: 27,
      tag: "Chef's Pick",
      image:
        "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Braised Short Rib",
      description:
        "Slow-braised beef short rib, creamy polenta, roasted root vegetables, and red wine jus.",
      price: 32,
      tag: "Signature",
      image:
        "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Roasted Beet Salad",
      description:
        "Herbed goat cheese, candied walnuts, arugula, and a balsamic reduction.",
      price: 15,
      tag: "Vegetarian",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Seared Scallops",
      description:
        "Pan-seared scallops, cauliflower purée, crispy pancetta, and brown butter.",
      price: 29,
      tag: "Chef's Pick",
      image:
        "https://images.unsplash.com/photo-1559742811-3c1d48b21a54?auto=format&fit=crop&w=600&q=80"
    }
  ];

  function renderMenu() {
    var grid = document.getElementById("menuGrid");
    if (!grid) {
      return;
    }

    var html = menuItems
      .map(function (item) {
        return (
          '<article class="menu-card">' +
          '<div class="menu-card-image" style="background-image:url(\'' +
          item.image +
          '\')" role="img" aria-label="' +
          item.name +
          '"></div>' +
          '<div class="menu-card-body">' +
          '<div class="menu-card-top">' +
          '<h3 class="menu-card-name">' +
          item.name +
          "</h3>" +
          '<span class="menu-card-price">$' +
          item.price.toFixed(2) +
          "</span>" +
          "</div>" +
          '<p class="menu-card-desc">' +
          item.description +
          "</p>" +
          '<span class="menu-card-tag">' +
          item.tag +
          "</span>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    grid.innerHTML = html;
  }

  renderMenu();

  /* ---------- Contact form validation ---------- */
  var form = document.getElementById("contactForm");
  var successMsg = document.getElementById("formSuccess");

  var validators = {
    name: function (value) {
      if (!value.trim()) {
        return "Please enter your name.";
      }
      if (value.trim().length < 2) {
        return "Name must be at least 2 characters.";
      }
      return "";
    },
    email: function (value) {
      if (!value.trim()) {
        return "Please enter your email.";
      }
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value.trim())) {
        return "Please enter a valid email address.";
      }
      return "";
    },
    message: function (value) {
      if (!value.trim()) {
        return "Please enter a message.";
      }
      if (value.trim().length < 10) {
        return "Message must be at least 10 characters.";
      }
      return "";
    }
  };

  function setFieldError(field, error) {
    var errorEl = document.querySelector('[data-error-for="' + field.name + '"]');
    if (errorEl) {
      errorEl.textContent = error;
    }
    if (error) {
      field.classList.add("invalid");
    } else {
      field.classList.remove("invalid");
    }
  }

  function validateField(field) {
    var validator = validators[field.name];
    if (!validator) {
      return true;
    }
    var error = validator(field.value);
    setFieldError(field, error);
    return error === "";
  }

  if (form) {
    // Live validation on blur
    form.querySelectorAll("input, textarea").forEach(function (field) {
      field.addEventListener("blur", function () {
        validateField(field);
      });
      field.addEventListener("input", function () {
        if (field.classList.contains("invalid")) {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var fields = form.querySelectorAll("input, textarea");
      var allValid = true;
      var firstInvalid = null;

      fields.forEach(function (field) {
        var valid = validateField(field);
        if (!valid && !firstInvalid) {
          firstInvalid = field;
        }
        allValid = allValid && valid;
      });

      if (!allValid) {
        if (successMsg) {
          successMsg.hidden = true;
        }
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      // Simulate successful submission
      if (successMsg) {
        successMsg.hidden = false;
      }
      form.reset();
      fields.forEach(function (field) {
        field.classList.remove("invalid");
      });

      // Hide success message after a few seconds
      setTimeout(function () {
        if (successMsg) {
          successMsg.hidden = true;
        }
      }, 5000);
    });
  }

  /* ---------- Smooth scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      var targetId = anchor.getAttribute("href");
      if (targetId === "#") {
        return;
      }
      var target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  /* ---------- Dynamic year in footer ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
