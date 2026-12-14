
document.addEventListener('DOMContentLoaded', () => {

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const form = document.getElementById('message-form');

    // Validate name
    name.addEventListener('input', () => {
        name.setCustomValidity(
            name.value.trim() === "" ? "Please enter your name." : ""
        );
    });

    // Validate email
    email.addEventListener('input', () => {
        email.setCustomValidity(
            email.value.trim() === "" ? "Please enter your email address." : ""
        );
    });

    // Validate message
    message.addEventListener('input', () => {
        message.setCustomValidity(
            message.value.trim() === "" ? "Please enter your message." : ""
        );
    });

    // Validate before submission
    form.addEventListener('submit', (event) => {

        if (!name.value.trim()) {
            name.setCustomValidity("Please enter your name.");
        }

        if (!email.value.trim()) {
            email.setCustomValidity("Please enter your email address.");
        }

        if (!message.value.trim()) {
            message.setCustomValidity("Please enter your message.");
        }

        if (!form.reportValidity()) {
            event.preventDefault();
        }
    });

});
