
document.addEventListener("DOMContentLoaded", function () {

  // Update footer year
  var year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Mobile menu
  var nav = document.getElementById("public-nav");
  var menuButton = document.getElementById("menu-btn");

  if (nav && menuButton) {
    menuButton.addEventListener("click", function () {
      nav.classList.toggle("public-nav-open");
    });

    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("public-nav-open");
      });
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-item button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.parentElement;
      var wasOpen = item.classList.contains("faq-open");

      document.querySelectorAll(".faq-item").forEach(function (i) {
        i.classList.remove("faq-open");
      });

      if (!wasOpen) {
        item.classList.add("faq-open");
      }
    });
  });

  // Shared scroll animation support
  if (!("IntersectionObserver" in window)) {
    return;
  }

  // HOW IT WORKS animation
  function initPatchfixProcessAnimation() {
    var section = document.querySelector("#how-it-works");

    if (!section) return;

    var steps = section.querySelectorAll(".process-step");

    if (!steps.length) return;

    section.classList.add("patchfix-process-reveal");

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
        }, {
      threshold: 0.01,
      rootMargin: "0px 0px 0px 0px"
    });

    steps.forEach(function (step) {
      observer.observe(step);
    });
  }

  // WHY PATCHFIX animation
  function initPatchfixWhyAnimation() {
    var grid = document.querySelector(".story-copy .reason-grid");

    if (!grid) return;

    var items = grid.querySelectorAll(".reason-item");

    if (!items.length) return;

    grid.classList.add("patchfix-why-reveal");

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("patchfix-why-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  // Start both animations
  initPatchfixProcessAnimation();
  initPatchfixWhyAnimation();

});
