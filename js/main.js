// EDIT: the email address that receives contact form messages
var CONTACT_EMAIL = "contact.amconsultancy@gmail.com";
var t = window.amT || function (s) { return s; };

(function () {
  // Mobile menu
  var toggle = document.getElementById("menu-toggle");
  var menu = document.getElementById("menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Current year in footer
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Contact form: opens the visitor's email app with the message filled in.
  // GitHub Pages cannot run server code, so this needs no backend.
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();
      if (!name || !email || !message) {
        status.hidden = false;
        status.textContent = t("Please fill in your name, email and message.");
        return;
      }
      var subject = "Consultation request: " + form.service.value;
      var body =
        "Name: " + name + "\n" +
        "Phone: " + form.phone.value.trim() + "\n" +
        "Email: " + email + "\n" +
        "Service: " + form.service.value + "\n\n" +
        message;
      window.location.href =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      status.hidden = false;
      status.textContent = t("Your email app should open with the message ready to send. If it does not, email us at") + " " + CONTACT_EMAIL + ".";
    });
  }
})();
