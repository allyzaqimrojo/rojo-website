const contactButton = document.querySelector("#contact-form button");
const formMessage = document.querySelector("#form-message");
const contactForm = document.querySelector("#contact-form");

// detect form submission 
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    contactButton.textContent = "Message Sent!";
    formMessage.textContent = "Thank you for reaching out! We'll get back to you as soon as possible.";

});

// update button and text after submission
