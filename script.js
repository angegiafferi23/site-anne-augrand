/* ============================================
   SITE ANNE AUGRAND — PSYCHOLOGUE
   JavaScript — Menu mobile, animations, formulaire
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------
     1. MENU MOBILE (BURGER)
  ---------------------------------------- */
  const burger = document.querySelector('.header__burger');
  const nav = document.querySelector('.header__nav');
  const overlay = document.querySelector('.overlay');

  if (burger && nav) {
    burger.addEventListener('click', function () {
      const isOpen = nav.classList.contains('open');
      nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', !isOpen);
      burger.setAttribute('aria-label', isOpen ? 'Ouvrir le menu' : 'Fermer le menu');

      if (overlay) {
        overlay.classList.toggle('active');
      }

      // Empêcher le scroll du body quand le menu est ouvert
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Fermer le menu au clic sur l'overlay
    if (overlay) {
      overlay.addEventListener('click', function () {
        nav.classList.remove('open');
        overlay.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', 'Ouvrir le menu');
        document.body.style.overflow = '';
      });
    }

    // Fermer le menu au clic sur un lien
    const navLinks = nav.querySelectorAll('.header__link');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', 'Ouvrir le menu');
        document.body.style.overflow = '';
      });
    });

    // Fermer avec la touche Échap
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', 'Ouvrir le menu');
        document.body.style.overflow = '';
        burger.focus();
      }
    });
  }


  /* ----------------------------------------
     2. ANIMATIONS AU SCROLL (Intersection Observer)
  ---------------------------------------- */
  const fadeElements = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window && fadeElements.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback : tout afficher si pas de support
    fadeElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }


  /* ----------------------------------------
     3. FORMULAIRE DE CONTACT (démo front-end)
  ---------------------------------------- */
  const form = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  if (form && formMessage) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Récupération des champs
      const nom = form.querySelector('#nom');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');

      // Validation simple
      let isValid = true;

      if (!nom.value.trim()) {
        highlightField(nom);
        isValid = false;
      } else {
        resetField(nom);
      }

      if (!email.value.trim() || !isValidEmail(email.value)) {
        highlightField(email);
        isValid = false;
      } else {
        resetField(email);
      }

      if (!message.value.trim()) {
        highlightField(message);
        isValid = false;
      } else {
        resetField(message);
      }

      if (!isValid) {
        formMessage.textContent = 'Veuillez remplir tous les champs obligatoires.';
        formMessage.className = 'form__message';
        formMessage.style.display = 'block';
        formMessage.style.backgroundColor = 'rgba(192, 87, 79, 0.1)';
        formMessage.style.color = '#C0574F';
        formMessage.style.border = '1px solid rgba(192, 87, 79, 0.2)';
        return;
      }

      // Simulation de l'envoi (pas de backend)
      const submitBtn = form.querySelector('.form__submit');
      submitBtn.textContent = 'Envoi en cours...';
      submitBtn.disabled = true;

      setTimeout(function () {
        formMessage.textContent = 'Merci pour votre message ! Je vous répondrai dans les plus brefs délais.';
        formMessage.className = 'form__message form__message--success';
        form.reset();
        submitBtn.textContent = 'Envoyer le message';
        submitBtn.disabled = false;
      }, 1200);
    });
  }

  /**
   * Vérifie qu'un email est valide
   * @param {string} email
   * @returns {boolean}
   */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /**
   * Met en surbrillance un champ invalide
   * @param {HTMLElement} field
   */
  function highlightField(field) {
    field.style.borderColor = '#C0574F';
    field.style.boxShadow = '0 0 0 3px rgba(192, 87, 79, 0.12)';
  }

  /**
   * Remet un champ en état normal
   * @param {HTMLElement} field
   */
  function resetField(field) {
    field.style.borderColor = '';
    field.style.boxShadow = '';
  }


  /* ----------------------------------------
     4. HEADER SCROLL EFFECT (ombre subtile)
  ---------------------------------------- */
  const header = document.querySelector('.header');

  if (header) {
    let lastScrollY = 0;

    window.addEventListener('scroll', function () {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 10) {
        header.style.boxShadow = '0 2px 16px rgba(58, 54, 51, 0.06)';
      } else {
        header.style.boxShadow = 'none';
      }

      lastScrollY = currentScrollY;
    }, { passive: true });
  }

});
