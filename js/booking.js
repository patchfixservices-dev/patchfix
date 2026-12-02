
(function () {
  // SUPABASE SETTINGS
  var SUPABASE_URL = "https://irckcsgpsrrbqvdicqiv.supabase.co";
  var SUPABASE_KEY = "sb_publishable_8diU0fZ9H8nrvkupyyVGrw_a6h7Qz-B";

  // EMAILJS SETTINGS
  var EMAIL_SERVICE_ID = "PatchFix_Booking_Email";
  var EMAIL_TEMPLATE_ID = "Booking Notification";
  var EMAIL_PUBLIC_KEY = "ojPvC5H-PzD6q0WQH";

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

  if (preset) select(preset);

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
    if (valid()) go(2);
  });

  back.addEventListener("click", function () {
    go(1);
  });

  function makeBookingCode() {
    return "PX-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  }

  submit.addEventListener("click", async function () {
    if (!valid() || state.submitting) return;

    state.submitting = true;
    submit.textContent = "Submitting...";
    refresh();
    err.textContent = "";

    var bookingCode = makeBookingCode();

    var booking = {
      booking_code: bookingCode,
      status: "pending",
      service: state.serviceName,
      specific_service: val("f-specific"),
      problem: val("f-problem"),
      customer_name: val("f-name"),
      phone: val("f-phone"),
      email: val("f-email") || null,
      address: val("f-address"),
      city: val("f-city"),
      pincode: val("f-pin"),
      booking_date: val("f-date"),
      booking_time: val("f-time"),
      notes: val("f-notes") || null
    };

    // FIRST: SAVE BOOKING IN SUPABASE
    try {
      var response = await fetch(
        SUPABASE_URL + "/rest/v1/bookings",
        {
          method: "POST",
          headers: {
            "apikey": SUPABASE_KEY,
            "Content-Type": "application/json",
            "Prefer": "return=minimal"
          },
          body: JSON.stringify(booking)
        }
      );

      if (!response.ok) {
        var errorText = await response.text();
        throw new Error(errorText || "Database save failed");
      }
    } catch (error) {
      console.error("Supabase booking error:", error);

      err.textContent =
        "Booking could not be saved. Please try again or contact PatchFix.";

      state.submitting = false;
      submit.textContent = "Submit Booking";
      refresh();
      return;
    }

    // SECOND: SEND BOOKING EMAIL THROUGH EMAILJS
    var emailSent = true;

    try {
      var emailResponse = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            service_id: EMAIL_SERVICE_ID,
            template_id: EMAIL_TEMPLATE_ID,
            user_id: EMAIL_PUBLIC_KEY,
            template_params: {
              booking_code: bookingCode,
              customer_name: val("f-name"),
              phone: val("f-phone"),
              customer_email: val("f-email") || "Not provided",
              service: state.serviceName,
              specific_service: val("f-specific"),
              problem: val("f-problem"),
              address: val("f-address"),
              city: val("f-city"),
              pincode: val("f-pin"),
              booking_date: val("f-date"),
              booking_time: val("f-time"),
              notes: val("f-notes") || "None"
            }
          })
        }
      );

      if (!emailResponse.ok) {
        var emailError = await emailResponse.text();
        throw new Error(emailError || "Email sending failed");
      }

    } catch (emailError) {
      emailSent = false;
      console.error("EmailJS error:", emailError);
    }

    // SAVE A COPY IN THE CUSTOMER'S BROWSER
    var savedBooking = {
      bookingCode: bookingCode,
      status: "New",
      service: state.serviceName,
      specificService: val("f-specific"),
      problem: val("f-problem"),
      fullName: val("f-name"),
      phone: val("f-phone"),
      email: val("f-email") || null,
      address: val("f-address"),
      city: val("f-city"),
      pincode: val("f-pin"),
      preferredDate: val("f-date"),
      preferredTime: val("f-time"),
      notes: val("f-notes") || null,
      createdAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(
        "patchfix_last_booking",
        JSON.stringify(savedBooking)
      );

      var all = JSON.parse(
        localStorage.getItem("patchfix_bookings") || "[]"
      );

      all.push(savedBooking);

      localStorage.setItem(
        "patchfix_bookings",
        JSON.stringify(all)
      );
    } catch (storageError) {
      console.warn("Browser storage unavailable:", storageError);
    }

    if (!emailSent) {
      alert(
        "Your booking was saved successfully, but the email notification could not be sent. Please check the EmailJS settings."
      );
    }

    location.href = "booking-confirmation.html";
  });

  refresh();
})();
