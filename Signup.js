document.getElementById('createAccountForm').addEventListener('submit', function(event) {
    // Clear previous error messages
    const errorMessageDiv = document.getElementById('errorMessage');
    errorMessageDiv.style.display = 'none';
    errorMessageDiv.innerHTML = '';

    // Get the form values
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();

    // Initialize an array to store validation messages
    let messages = [];

    // Validate first name and last name (non-empty and at least 2 characters)
    if (firstName.length < 2) {
        messages.push("*First Name must be at least 2 characters.");
    }

    if (lastName.length < 2) {
        messages.push("*Last Name must be at least 2 characters.");
    }

    // Validate phone number (exactly 10 digits)
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        messages.push("*Phone number must be exactly 10 digits.");
    }

    // Validate email using a basic email pattern
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailPattern.test(email)) {
        messages.push("*Please enter a valid email address.");
    }

    // Validate username (at least 5 characters)
    if (username.length < 4) {
        messages.push("*Username must be at least 4 characters long.");
    }

    // Validate password (at least 6 characters)
    const passwordPattern = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])[A-Za-z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{8,16}$/;
    if (!passwordPattern.test(password)) {
        messages.push("*Password must contain 8-16 characters, including one uppercase and one special character.");
    }

    // Validate confirm password (must match the password)
    if (password !== confirmPassword) {
        messages.push("*Passwords do not match.");
    }

    // If there are any validation errors, prevent form submission and show error messages
    if (messages.length > 0) {
        event.preventDefault(); // Prevent form submission

        // Show the error messages
        errorMessageDiv.style.display = 'block';
        errorMessageDiv.innerHTML = messages.join('<br>'); // Display each message on a new line
    }
});

document.addEventListener('DOMContentLoaded', function() {
    // Get the password fields and toggle icons
    const passwordField = document.getElementById('password');
    const confirmPasswordField = document.getElementById('confirmPassword');
    const togglePassword = document.getElementById('togglePassword');
    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');

    // Function to toggle password visibility
    function toggleVisibility(field, icon) {
        if (field.type === 'password') {
            field.type = 'text';
            icon.classList.remove('fa-lock');
            icon.classList.add('fa-unlock');
        } else {
            field.type = 'password';
            icon.classList.remove('fa-unlock');
            icon.classList.add('fa-lock');
        }
    }

    // Add event listeners to toggle icons
    togglePassword.addEventListener('click', function() {
        toggleVisibility(passwordField, togglePassword);
    });

    toggleConfirmPassword.addEventListener('click', function() {
        toggleVisibility(confirmPasswordField, toggleConfirmPassword);
    });
});

// Clear input fields on page load
window.onload = function() {
    // Get all input fields in the form
    const inputs = document.querySelectorAll('input[type="text"], input[type="tel"], input[type="email"], input[type="password"]');

    // Loop through each input and clear its value
    inputs.forEach(input => {
        input.value = '';
    });
};

document.getElementById('backButton').addEventListener('click', function(event) {
    event.preventDefault(); // Prevent the default anchor behavior
    window.history.back(); // Go back to the previous page
});