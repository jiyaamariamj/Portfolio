/* ---------------------------------
   JIYA'S PORTFOLIO — VANILLA JS
   Simple interactions, no libraries.
---------------------------------- */

// Mobile navigation: open/close the menu and close it after a link is chosen.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navigationLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// Highlight the navigation link for the section currently on screen.
const pageSections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navigationLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

pageSections.forEach((section) => sectionObserver.observe(section));

// Reveal cards and text as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));

// A small typing animation in the hero introduction.
const typingText = document.getElementById("typingText");
const phrases = ["BCA student", "curious learner", "future problem-solver"];
let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

function typePhrase() {
  const currentPhrase = phrases[phraseIndex];
  typingText.textContent = currentPhrase.substring(0, letterIndex);

  if (!deleting && letterIndex < currentPhrase.length) {
    letterIndex++;
    setTimeout(typePhrase, 90);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typePhrase, 45);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typePhrase, deleting ? 1200 : 250);
  }
}
if (typingText) typePhrase();

// Dark / light theme toggle. The dark palette is the default.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightMode = document.body.classList.contains("light-theme");
  themeToggle.textContent = lightMode ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", lightMode ? "Switch to dark theme" : "Switch to light theme");
});

// Back-to-top button appears after scrolling.
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// The demo project links are intentionally placeholders. Warn before following them.
document.querySelectorAll(".placeholder-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    alert("This is a sample project link. Replace it with your real GitHub repository or live demo URL.");
  });
});

// Certificate and achievement preview dialog.
const previewDialog = document.getElementById("previewDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogDescription = document.getElementById("dialogDescription");
const dialogClose = document.getElementById("dialogClose");

document.querySelectorAll(".cert-button, .proof-button").forEach((button) => {
  button.addEventListener("click", () => {
    dialogTitle.textContent = button.dataset.previewTitle || "Portfolio item";
    dialogDescription.textContent = button.dataset.previewDescription || "Add genuine details and proof for this item.";
    previewDialog.showModal();
  });
});

dialogClose.addEventListener("click", () => previewDialog.close());
previewDialog.addEventListener("click", (event) => {
  // Clicking the dark backdrop closes the dialog.
  if (event.target === previewDialog) previewDialog.close();
});

// Contact form validation. No server is connected, so nothing is sent.
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = [
    document.getElementById("contactName"),
    document.getElementById("contactEmail"),
    document.getElementById("contactSubject"),
    document.getElementById("contactMessage")
  ];

  let formIsValid = true;
  fields.forEach((field) => {
    const isValid = field.checkValidity() && field.value.trim() !== "";
    field.classList.toggle("invalid", !isValid);
    if (!isValid) formIsValid = false;
  });

  if (!formIsValid) {
    formMessage.textContent = "Please complete each field correctly. Use a valid email address and a message of at least 10 characters.";
    formMessage.style.color = "#e05b5b";
    contactForm.querySelector(":invalid")?.focus();
    return;
  }

  formMessage.textContent = "Your details look valid! This is a front-end demo only; no message has been sent. Add a backend or form service to receive submissions.";
  formMessage.style.color = "var(--accent-light)";
  contactForm.reset();
  fields.forEach((field) => field.classList.remove("invalid"));
});

// Keep the footer year current.
document.getElementById("currentYear").textContent = new Date().getFullYear();
