const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    successMessage.textContent =
        "Thank you! Your message has been submitted successfully.";

    successMessage.style.color = "green";

    contactForm.reset();
});