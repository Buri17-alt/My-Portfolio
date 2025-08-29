document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const message = document.getElementById("formMessage");

    if (form) {
        form.addEventListener("submit",  (e) => {
            e.preventDefault();
            message.textContent = "Thank You! Your message has been sent.";
            form.reset();
        })
    }
})
// Mobile menu toggle
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
  
    if (menuToggle) {
      menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
      });
    }
  
    // Contact form simulation
    const form = document.getElementById("contactForm");
    const message = document.getElementById("formMessage");
  
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        message.textContent = "✅ Thank you! Your message has been sent.";
        form.reset();
      });
    }
  });