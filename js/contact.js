// Contact Form Validation

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    // Check for empty fields
    if (!fullName || !email || !phone || !message) {
        formMessage.textContent = "All fields are required.";
        formMessage.style.color = "red";
        return;
    }

    // Validate email format
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "red";
        return;
    }

    // Validate phone number (digits only)
    const phonePattern = /^[0-9]+$/;
    if (!phonePattern.test(phone)) {
        formMessage.textContent = "Phone number must contain digits only.";
        formMessage.style.color = "red";
        return;
    }

    // Success message
    formMessage.textContent = "Message sent successfully! Thank you for contacting me.";
    formMessage.style.color = "green";

    // Reset form
    contactForm.reset();
});
