
(function () {
  var WHATSAPP_NUMBER = "918248194154";

  var state = {
    service: "",
    serviceName: "",
    step: 1,
    submitting: false
  };

  var $ = function (id) {
    return document.getElementById(id);
  };

  var cards = document.querySelectorAll(".choice-card");
  var step1 = $("step1");
  var step2 = $("step2");
  var next = $("btn-next");
  var back = $("btn-back");
  var submit = $("btn-submit");
  var hint = $("hint");
  var err = $("form-error");

  function val(id) {
    return $(id).value.trim();
  }

  function select(slug) {
    state.service = slug;

    cards.forEach(function (card) {
      var selected = card.dataset.slug === slug;
      card.classList.toggle("selected", selected);

      if (selected) {
        state.serviceName = card.dataset.name;
      }
    });

    refresh();
  }

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      select(card.dataset.slug);
    });
  });

  var preset = new URLSearchParams(location.search).get("service");

  if (preset) {
    select(preset);
  }

  function valid() {
    if (state.step === 1) {
      return !!(state.service && val("f-specific"));
    }

    return !!(
      val("f-problem") &&
      val("f-name") &&
      val("f-phone") &&
      val("f-address") &&
      val("f-city") &&
      val("f-pin") &&
      val("f-date") &&
      val("f-time")
    );
  }

  function refresh() {
    var ok = valid();

    next.disabled = !ok || state.submitting;
    submit.disabled = !ok || state.submitting;

    if (hint) {
      hint.style.display = ok ? "none" : "";
    }
  }

  document.querySelectorAll("input, textarea, select").forEach(function (el) {
    el.addEventListener("input", refresh);
    el.addEventListener("change", refresh);
  });

  function go(n) {
    state.step = n;

    step1.hidden = n !== 1;
    step2.hidden = n !== 2;

    back.hidden = n !== 2;
    next.hidden = n !== 1;
    submit.hidden = n !== 2;

    $("p2").classList.toggle("active", n === 2);

    err.textContent = "";
    refresh();
  }

  next.addEventListener("click", function () {
    if (valid()) {
      go(2);
    }
  });

  back.addEventListener("click", function () {
    go(1);
  });

  submit.addEventListener("click", function () {
    if (!valid() || state.submitting) {
      return;
    }

    state.submitting = true;
    submit.textContent = "Opening WhatsApp...";
    refresh();
    err.textContent = "";

    var message = [
      "Hello PatchFix! I would like to book a service.",
      "",
      "CUSTOMER DETAILS",
      "Name: " + val("f-name"),
      "Phone: " + val("f-phone"),
      "Email: " + (val("f-email") || "Not provided"),
      "City: " + val("f-city"),
      "Pincode: " + val("f-pin"),
      "",
      "SERVICE DETAILS",
      "Service: " + state.serviceName,
      "Specific Service: " + val("f-specific"),
      "Problem: " + val("f-problem"),
      "",
      "BOOKING SCHEDULE",
      "Preferred Date: " + val("f-date"),
      "Preferred Time: " + val("f-time"),
      "",
      "ADDRESS",
      val("f-address"),
      "",
      "Additional Notes: " + (val("f-notes") || "None"),
      "",
      "Please contact me to confirm this booking.",
      "",
      "Thank you!",
      "PatchFix Customer Booking"
    ].join("\n");

    var whatsappURL =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    window.location.href = whatsappURL;
  });

  refresh();
})();
