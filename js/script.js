// Nimbus IT - training site behaviour

// 1. Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
// Close menu after choosing a link
nav.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// 2. Contact form validation (client-side demo only)
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(id, text) {
  const input = document.getElementById(id);
  document.getElementById(id + "Err").textContent = text;
  input.classList.toggle("invalid", Boolean(text));
  input.setAttribute("aria-invalid", text ? "true" : "false");
  return !text;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  status.textContent = "";

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  const okName = setError("name", name ? "" : "Error: please enter your name.");
  const okEmail = setError("email",
    !email ? "Error: please enter your email." :
    !emailPattern.test(email) ? "Error: enter a valid email, like name@example.com." : "");
  const okMsg = setError("message", message ? "" : "Error: please write a message.");

  if (okName && okEmail && okMsg) {
    // No backend here, so nothing is sent or stored.
    status.textContent = "Demo only: the form is valid, but no message was sent or saved.";
    form.reset();
  }
});
