const toggleBtn = document.getElementById("toggleMode");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});const readMoreButtons = document.querySelectorAll(".read-more-btn");

readMoreButtons.forEach(button => {
    button.addEventListener("click", () => {
        const moreText = button.previousElementSibling.querySelector(".more-text");
        const dots = button.previousElementSibling.querySelector(".dots");

        if (moreText.style.maxHeight && moreText.style.maxHeight !== "0px") {
            // Collapse
            moreText.style.maxHeight = "0";
            dots.style.display = "inline";
            button.textContent = "Read more";
        } else {
            // Expand
            moreText.style.maxHeight = moreText.scrollHeight + "px";
            dots.style.display = "none";
            button.textContent = "Read less";
        }
    });
});const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent page reload

    // Get input values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // Simple validation (already required in HTML)
    if(name && email && message) {
        formMessage.textContent = `Thank you, ${name}! Your message has been sent.`;
        formMessage.style.color = "green";

        // Clear form fields
        contactForm.reset();
    } else {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.style.color = "red";
    }
});window.addEventListener("scroll", () => {
    const contact = document.querySelector(".contact-section");
    const position = contact.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.2;

    if(position < screenPosition){
        contact.classList.add("visible");
    }
});