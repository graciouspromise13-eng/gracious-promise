
const welcomeButton = document.getElementById("welcomeButton");

const welcomeMessage = document.getElementById("welcomeMessage");

welcomeButton.addEventListener("click", function() {

    welcomeMessage.textContent =
    "Thank you for visiting GRACIOUS PROMISE!";

});
welcomeMessage();

// "Click Here" button in the welcome area
const welcomeButton = document.getElementById('welcomeButton');
const welcomeMessage = document.getElementById('welcomeMessage');

if (welcomeButton && welcomeMessage) {
    welcomeButton.addEventListener('click', function () {
        welcomeMessage.textContent = 'Thank you for visiting GRACIOUS PROMISE!';
    });
}

// "Choose" buttons scroll down to the contact form
function contactUs() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Send the contact form to your WhatsApp
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        const text = 'Hello, my name is ' + name + ' (' + email + '). ' + message;
        window.open('https://wa.me/233593423583?text=' + encodeURIComponent(text), '_blank');

        this.reset();
    });
}