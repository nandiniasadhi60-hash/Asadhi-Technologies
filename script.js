
// ======================================
// ASADHI TECHNOLOGIES - JAVASCRIPT
// ======================================

// 1. Mobile Navigation Menu

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        // Update accessibility information
        const isOpen = navLinks.classList.contains("active");
        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    // Close menu after clicking a navigation link
    const navigationLinks = navLinks.querySelectorAll("a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}


// 2. Contact Form Demo

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Get form values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Check empty fields
        if (name === "" || email === "" || message === "") {
            formMessage.textContent = "Please fill in all fields.";
            return;
        }

        // Display confirmation
        formMessage.textContent =
            "Thank you, " + name + "! Your demo message has been received.";

        // Clear form fields
        contactForm.reset();
    });
}


// 3. Display Current Year in Console

const currentYear = new Date().getFullYear();

console.log("Welcome to Asadhi Technologies!");
console.log("Website running successfully.");
console.log("Current Year: " + currentYear);
