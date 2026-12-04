document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
var nav = document.getElementById("public-nav");
document.getElementById("menu-btn").addEventListener("click", function () {
  nav.classList.toggle("public-nav-open");
});
nav.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () { nav.classList.remove("public-nav-open"); });
});

// FAQ accordion
document.querySelectorAll(".faq-item button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var item = btn.parentElement;
    var wasOpen = item.classList.contains("faq-open");
    document.querySelectorAll(".faq-item").forEach(function (i) { i.classList.remove("faq-open"); });
    if (!wasOpen) item.classList.add("faq-open");
  });
});


/* PATCHFIX - WHY SECTION SCROLL ANIMATION */

document.addEventListener("DOMContentLoaded", function () {
  const reasons = document.querySelectorAll(".reveal-reason");

  if (!reasons.length) return;

  if (!("IntersectionObserver" in window)) {
    reasons.forEach(item => item.classList.add("show-reason"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show-reason");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  reasons.forEach(item => observer.observe(item));
});


/* PatchFix - How it works scroll animation */

function initPatchfixProcessAnimation() {
  const section = document.querySelector("#how-it-works");

  if (!section || !("IntersectionObserver" in window)) {
    return;
  }

  const steps = section.querySelectorAll(".process-step");

  if (!steps.length) {
    return;
  }

  section.classList.add("patchfix-process-reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -35px 0px"
  });

  steps.forEach((step) => {
    observer.observe(step);
  });
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initPatchfixProcessAnimation
  );
} else {
  initPatchfixProcessAnimation();
}


/* PatchFix - Why Patchfix scroll animation */

function initPatchfixWhyAnimation() {
  const grid = document.querySelector(
    ".story-copy .reason-grid"
  );

  if (!grid) return;

  const items = grid.querySelectorAll(".reason-item");

  if (!items.length) return;

  if (!("IntersectionObserver" in window)) return;

  grid.classList.add("patchfix-why-reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("patchfix-why-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  items.forEach((item) => observer.observe(item));
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initPatchfixWhyAnimation
  );
} else {
  initPatchfixWhyAnimation();
}
