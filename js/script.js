/* ══════════════════════════════════════════
   script.js — Pool Safety Inspections GC
══════════════════════════════════════════ */

"use strict";

/* ─── Navbar: sticky + scroll class ─── */
(function initNavbar() {
  const navbar   = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  if (!navbar) return;

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  // Hamburger toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      const open = hamburger.classList.toggle("open");
      mobileMenu.classList.toggle("open", open);
      hamburger.setAttribute("aria-expanded", String(open));
      mobileMenu.setAttribute("aria-hidden", String(!open));
    });

    // Close on mobile link click
    mobileMenu.querySelectorAll(".mobile-link").forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("open");
        mobileMenu.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
        mobileMenu.setAttribute("aria-hidden", "true");
      });
    });
  }
})();

/* ─── Smooth scroll for anchor links ─── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
})();

/* ─── Scroll Reveal Animations ─── */
(function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach(el => observer.observe(el));
})();

/* ─── Interactive Checklist ─── */
(function initChecklist() {
  const checkboxes   = document.querySelectorAll(".check-input");
  const progressFill = document.getElementById("progressFill");
  const progressScore = document.getElementById("progressScore");
  const progressBar  = document.getElementById("progressBar");
  const resultMsg    = document.getElementById("resultMessage");
  const resultCta    = document.getElementById("resultCta");
  const resultIcon   = document.getElementById("resultIcon");

  if (!checkboxes.length) return;

  const total = checkboxes.length;

  function getCheckCount() {
    return Array.from(checkboxes).filter(cb => cb.checked).length;
  }

  function updateProgress() {
    const checked = getCheckCount();
    const pct = Math.round((checked / total) * 100);

    progressFill.style.width = pct + "%";
    progressScore.textContent = `${checked} / ${total} checked`;
    progressBar.setAttribute("aria-valuenow", pct);

    // Update result message
    if (checked === 0) {
      resultIcon.innerHTML = "";
      resultMsg.textContent = "Tick each item to see how ready your pool is for inspection.";
      if (resultCta) resultCta.style.display = "none";
    } else if (checked < 4) {
      resultIcon.innerHTML = "⚠️";
      resultMsg.innerHTML = `<strong>Several items still to check.</strong> Your pool may need attention before inspection. Download our free checklist for guidance.`;
      if (resultCta) { resultCta.style.display = "inline-flex"; resultCta.textContent = "Get Free Guidance"; }
    } else if (checked < total) {
      resultIcon.innerHTML = "👍";
      resultMsg.innerHTML = `<strong>Looking good!</strong> ${total - checked} item${total - checked > 1 ? "s" : ""} still to review. Book your inspection and we'll help with the rest.`;
      if (resultCta) { resultCta.style.display = "inline-flex"; resultCta.textContent = "Book Inspection"; }
    } else {
      resultIcon.innerHTML = "🎉";
      resultMsg.innerHTML = `<strong>Your pool looks ready!</strong> Book your inspection now and there's a great chance you'll pass first time.`;
      if (resultCta) { resultCta.style.display = "inline-flex"; resultCta.textContent = "Book Inspection Now"; }
    }
  }

  checkboxes.forEach(cb => {
    cb.addEventListener("change", updateProgress);
  });

  // Init
  updateProgress();
})();

/* ─── FAQ Accordion ─── */
(function initFAQ() {
  const buttons = document.querySelectorAll(".faq-question");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const answerId = btn.getAttribute("aria-controls");
      const answer   = document.getElementById(answerId);

      // Close all
      buttons.forEach(b => {
        b.setAttribute("aria-expanded", "false");
        const a = document.getElementById(b.getAttribute("aria-controls"));
        if (a) a.classList.remove("open");
      });

      // Toggle current
      if (!expanded) {
        btn.setAttribute("aria-expanded", "true");
        if (answer) answer.classList.add("open");
      }
    });
  });
})();

/* ─── Booking Form Validation & Submit ─── */
(function initBookingForm() {
  const form      = document.getElementById("bookingForm");
  const submitBtn = document.getElementById("submitBtn");
  const success   = document.getElementById("formSuccess");

  if (!form) return;

  function validateField(field) {
    const val = field.value.trim();
    if (!val && field.required) {
      field.classList.add("error");
      return false;
    }
    if (field.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      field.classList.add("error");
      return false;
    }
    if (field.type === "tel" && val && !/^[\d\s\+\-\(\)]{8,}$/.test(val)) {
      field.classList.add("error");
      return false;
    }
    field.classList.remove("error");
    return true;
  }

  // Realtime validation on blur
  form.querySelectorAll("input, select, textarea").forEach(field => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.classList.contains("error")) validateField(field);
    });
  });

  form.addEventListener("submit", e => {
    e.preventDefault();

    let valid = true;
    form.querySelectorAll("input[required], select[required], textarea[required]").forEach(field => {
      if (!validateField(field)) valid = false;
    });

    if (!valid) {
      // Shake invalid fields
      form.querySelectorAll(".error").forEach(el => {
        el.style.animation = "none";
        el.offsetHeight; // reflow
        el.style.animation = "shake .35s ease";
      });
      return;
    }

    // Simulate submission (replace with real backend)
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation:spin .7s linear infinite" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke-dasharray="30 70"/>
      </svg>
      Sending…`;

    setTimeout(() => {
      form.style.display = "none";
      success.style.display = "block";

      // Optional: track conversion
      if (typeof gtag !== "undefined") {
        gtag("event", "form_submit", { event_category: "booking", event_label: "pool_inspection" });
      }
    }, 1400);
  });
})();

/* ─── Footer year ─── */
(function initYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
})();

/* ─── Shake keyframe via JS (for form errors) ─── */
(function injectShakeKeyframe() {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      20%      { transform: translateX(-6px); }
      40%      { transform: translateX(6px); }
      60%      { transform: translateX(-4px); }
      80%      { transform: translateX(4px); }
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
})();

/* ─── Highlight active nav link on scroll ─── */
(function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.style.color = "";
            link.style.background = "";
            if (link.getAttribute("href") === `#${entry.target.id}`) {
              link.style.color = "var(--blue)";
              link.style.background = "var(--bg)";
            }
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(s => observer.observe(s));
})();

/* ─── Pricing card hover lift ─── */
(function initPricingHover() {
  document.querySelectorAll(".pricing-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.transition = "transform .25s cubic-bezier(.4,0,.2,1), box-shadow .25s cubic-bezier(.4,0,.2,1), border-color .25s";
    });
  });
})();
