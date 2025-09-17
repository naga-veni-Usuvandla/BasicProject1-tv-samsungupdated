
document.addEventListener("DOMContentLoaded", function() {
  const contactForm = document.querySelector(".contact-form");
  const thankYouMessage = document.getElementById("thankYouMessage");

  if (!contactForm) return; // Stop if form not found

  contactForm.addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent page reload

    // Check if form is valid
    if (!contactForm.checkValidity()) {
      alert("Please fill all fields correctly.");
      contactForm.reportValidity(); // Show native browser messages too
      return;
    }

    // Honeypot check (for bots)
    const honeypot = contactForm.querySelector('input[name="website"]');
    if (honeypot && honeypot.value) {
      console.warn("Bot detected!");
      return;
    }

    // Show thank-you message
    thankYouMessage.style.display = "block";

    // Reset form
    contactForm.reset();

    // Hide thank-you after 5 seconds
    setTimeout(() => {
      thankYouMessage.style.display = "none";
    }, 5000);
  });
});



