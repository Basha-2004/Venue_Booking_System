// Function to toggle password visibility
function togglePasswordVisibility(passwordFieldId, iconId) {
    const passwordField = document.getElementById(passwordFieldId);
    const icon = document.getElementById(iconId);
    
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        icon.classList.remove('fa-lock');
        icon.classList.add('fa-unlock');
    } else {
        passwordField.type = 'password';
        icon.classList.remove('fa-unlock');
        icon.classList.add('fa-lock');
    }
}

// Event listener for the user password toggle
document.getElementById('togglePassword').addEventListener('click', function() {
    togglePasswordVisibility('password', 'togglePassword');
});

// Event listener for the admin password toggle
document.getElementById('toggleAdminPassword').addEventListener('click', function() {
    togglePasswordVisibility('adminPassword', 'toggleAdminPassword');
});

document.getElementById('backButton').addEventListener('click', function(event) {
    event.preventDefault(); // Prevent the default anchor behavior
    window.history.back(); // Go back to the previous page
});

// Validate form submission
document.getElementById('loginForm').addEventListener('submit', function(event) {
    // Determine which form is being submitted
    const isAdminForm = document.getElementById('admin').style.display === 'block';

    const username = isAdminForm ? document.getElementById('adminID').value.trim() : document.getElementById('username').value.trim();
    const password = isAdminForm ? document.getElementById('adminPassword').value.trim() : document.getElementById('password').value.trim(); // Get correct password field
    let errorMessage = '';

    // Check if username/admin ID is empty
    if (username === '') {
        errorMessage = isAdminForm ? 'Admin ID is required' : 'Username is required';
    }

    // Check if password is empty
    if (password === '') {
        errorMessage = 'Password is required';
    }

    // Display the error message and prevent form submission
    if (errorMessage !== '') {
        alert(errorMessage); // You can replace this with a better UI for error messages
        event.preventDefault(); // Prevent form submission
    }
});


// Clear input fields on page load
window.onload = function() {
    // Get all input fields in the form
    const inputs = document.querySelectorAll('input[type="text"], input[type="password"]');
    
    // Loop through each input and clear its value
    inputs.forEach(input => {
        input.value = '';
    });
};

// JavaScript to toggle between user and admin forms
document.addEventListener('DOMContentLoaded', function () {
    const userLink = document.querySelector('a[href="#user"]');
    const adminLink = document.querySelector('a[href="#admin"]');
    const userForm = document.getElementById('user');
    const adminForm = document.getElementById('admin');

    // Initially display the user form
    userLink.classList.add('selected');
    userForm.style.display = 'block';
    adminForm.style.display = 'none';

    // Function to show the user form with animation
    function showUserForm() {
        adminForm.style.opacity = '0'; // Fade out admin form
        adminForm.style.transform = 'translateX(100%)'; // Move admin off-screen to the right
        setTimeout(() => {
            adminForm.style.display = 'none'; // Hide admin after transition
            userForm.style.display = 'block'; // Show user form
            setTimeout(() => {
                userForm.style.opacity = '1'; // Fade in user form
                userForm.style.transform = 'translateX(0)'; // Bring user into view
            }, 50); // Small delay for smoother appearance
        }, 500); // Match the duration of the transition
        userLink.classList.add('selected');
        adminLink.classList.remove('selected');
    }

    // Function to show the admin form with animation
    function showAdminForm() {
        userForm.style.opacity = '0'; // Fade out user form
        userForm.style.transform = 'translateX(-100%)'; // Move user off-screen to the left
        setTimeout(() => {
            userForm.style.display = 'none'; // Hide user after transition
            adminForm.style.display = 'block'; // Show admin form
            setTimeout(() => {
                adminForm.style.opacity = '1'; // Fade in admin form
                adminForm.style.transform = 'translateX(0)'; // Bring admin into view
            }, 50); // Small delay for smoother appearance
        }, 500); // Match the duration of the transition
        adminLink.classList.add('selected');
        userLink.classList.remove('selected');
    }

    // Event listeners for the user and admin tabs
    userLink.addEventListener('click', function (e) {
        e.preventDefault();
        showUserForm();
    });

    adminLink.addEventListener('click', function (e) {
        e.preventDefault();
        showAdminForm();
    });
});

function handleuserLogin(event) {
    event.preventDefault(); // Prevent the default form submission

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    fetch('login.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }) // Send username and password to backend
    })
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            // Store the session token in sessionStorage
            sessionStorage.setItem('session_token', result.session_token);
            sessionStorage.setItem('username', username); // Store username

            window.location.href = 'Main.html'; // Redirect to the profile page
        } else {
            alert('Login failed: ' + result.message);
        }
    })
    .catch(error => console.error('Error during login:', error));
}

function handleAdminLogin(event) {
    event.preventDefault(); // Prevent the default form submission

    const adminID = document.getElementById('adminID').value;
    const adminPassword = document.getElementById('adminPassword').value;

    // Ensure the fields are not empty before making the request
    if (!adminID || !adminPassword) {
        alert('Please fill in all fields.');
        return;
    }

    // Make the fetch request to login.php
    fetch('login.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json', // Important: Set content type to JSON
        },
        body: JSON.stringify({ adminID, adminPassword }) // Correctly stringified JSON body
    })
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            // Store the session token in sessionStorage
            sessionStorage.setItem('session_token', result.session_token);
            sessionStorage.setItem('adminID', adminID); // Store adminID
            
            // Add console log for debugging
            console.log('Login successful, redirecting to AdminMain.html...');

            // Redirect to AdminMain.html after successful login
            window.location.href = 'AdminMain.html';
        } else {
            alert('Login failed: ' + result.message);
        }
    })
    .catch(error => console.error('Error during login:', error));
}
