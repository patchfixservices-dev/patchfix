
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("contact-form");

  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("c-name").value.trim();
    var phone = document.getElementById("c-ph").value.trim();
    var email = document.getElementById("c-em").value.trim();
    var service = document.getElementById("c-svc").value;
    var message = document.getElementById("c-msg").value.trim();

    if (!name || !phone || !message) {
      alert("Please fill in your name, phone number and message.");
      return;
    }

    var serviceNames = {
      electrical: "Electrical",
      plumbing: "Plumbing",
      appliances: "Appliances",
      cleaning: "Cleaning",
      "packers-movers": "Packers & Movers",
      other: "Other enquiry"
    };

    var selectedService = serviceNames[service] || "Not specified";

    var whatsappMessage =
      "NEW ENQUIRY - PATCHFIX\n\n" +
      "Name: " + name + "\n" +
      "Phone: " + phone + "\n" +
      "Email: " + (email || "Not provided") + "\n" +
      "Service: " + selectedService + "\n" +
      "Message: " + message + "\n\n" +
      "Sent through the PatchFix website.";

    var whatsappURL =
      "https://wa.me/918248194154?text=" +
      encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
});
