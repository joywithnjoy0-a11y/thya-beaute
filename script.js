(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById("site-header");
  function onScroll() {
    if (window.scrollY > 20) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("main-nav");

  function closeNav() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Ouvrir le menu");
    document.body.style.overflow = "";
  }
  function openNav() {
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Fermer le menu");
    document.body.style.overflow = "hidden";
  }
  toggle.addEventListener("click", function () {
    var isOpen = nav.classList.contains("is-open");
    if (isOpen) closeNav(); else openNav();
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeNav);
  });
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Contact form ---------- */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  var submitBtn = document.getElementById("submit-btn");

  function setError(fieldId, message) {
    var errEl = document.getElementById(fieldId + "-error");
    if (errEl) errEl.textContent = message || "";
  }

  function validate() {
    var valid = true;
    var name = document.getElementById("name");
    var phone = document.getElementById("phone");
    var email = document.getElementById("email");
    var consent = document.getElementById("consent");

    setError("name", ""); setError("phone", ""); setError("email", "");

    if (!name.value.trim()) {
      setError("name", "Merci d'indiquer votre nom.");
      valid = false;
    }
    var phoneDigits = phone.value.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      setError("phone", "Numéro de téléphone invalide.");
      valid = false;
    }
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      setError("email", "Adresse email invalide.");
      valid = false;
    }
    if (!consent.checked) {
      valid = false;
      status.textContent = "Merci de confirmer votre accord avant l'envoi.";
      status.className = "form-status error";
    }
    return valid;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) return;

      submitBtn.disabled = true;
      var label = submitBtn.querySelector(".btn-label");
      var originalLabel = label.textContent;
      label.textContent = "Envoi en cours…";
      status.textContent = "";
      status.className = "form-status";

      /*
        NOTE: ce formulaire n'a pas de backend d'envoi réel.
        Pour recevoir les demandes par email, connectez ce <form>
        à un service comme Formspree, Netlify Forms ou EmailJS
        (ajouter l'action/endpoint fourni par le service).
      */
      window.setTimeout(function () {
        submitBtn.disabled = false;
        label.textContent = originalLabel;
        status.textContent = "Merci ! Votre demande a bien été envoyée, nous revenons vers vous rapidement.";
        status.className = "form-status success";
        form.reset();
      }, 900);
    });
  }
})();
