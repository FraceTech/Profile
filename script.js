(function () {
  'use strict';

  // Current year in footer
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Nav scroll state
  var nav = document.querySelector('.nav');
  if (nav) {
    function updateNavScroll() {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }
    window.addEventListener('scroll', updateNavScroll, { passive: true });
    updateNavScroll();
  }

  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('open', !expanded);
    });
    document.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
      });
    });
  }

  // Smooth scroll for anchor links (enhance native scroll-behavior)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    var id = anchor.getAttribute('href');
    if (id === '#') return;
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Contact form: front-end only feedback
  var form = document.getElementById('contact-form');
  var feedback = document.getElementById('form-feedback');
  if (form && feedback) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.querySelector('#name') || {}).value;
      var email = (form.querySelector('#email') || {}).value;
      var message = (form.querySelector('#message') || {}).value;
      if (!name.trim() || !email.trim() || !message.trim()) {
        feedback.textContent = 'Please fill in all fields.';
        feedback.style.color = 'var(--accent)';
        return;
      }
      feedback.textContent = "Thanks! This form doesn't send anywhere. Email me directly at iamjaymarfrace@yahoo.com";
      feedback.style.color = 'var(--text-muted)';
      form.reset();
    });
  }
})();
