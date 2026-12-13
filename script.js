const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const nav = document.querySelector(".nav");

function updateNavbar() {
  nav?.classList.toggle("scrolled", window.scrollY > 20);
}

updateNavbar();
window.addEventListener("scroll", updateNavbar, { passive: true });

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});


const contactForm = document.querySelector("#contact-form");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector(".submit-btn");
  const status = contactForm.querySelector(".form-status");
  submitButton.textContent = "Message sent!";
  status.textContent = "Demo form submitted. No message was sent.";
  submitButton.disabled = true;
  contactForm.reset();
  window.setTimeout(() => {
    submitButton.textContent = "Get started";
    status.textContent = "";
    submitButton.disabled = false;
  }, 3000);
});
