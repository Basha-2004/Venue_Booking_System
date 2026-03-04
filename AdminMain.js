let hideTimeout = null;

// Function to show the dropdown on hover
function showDropdown() {
    const dropdown = document.getElementById('profileDropdown');
    clearTimeout(hideTimeout); // Clear any existing hide timeout
    dropdown.style.display = 'block'; // Show dropdown immediately
    dropdown.classList.add('show'); // Add class to show dropdown
    dropdown.classList.remove('hide'); // Remove hide class if it exists
}

// Function to hide the dropdown with a delay
function hideDropdown() {
    const dropdown = document.getElementById('profileDropdown');
    hideTimeout = setTimeout(() => {
        dropdown.classList.remove('show');
        dropdown.classList.add('hide');
        setTimeout(() => {
            dropdown.style.display = 'none';
        }, 200); // Hide after the transition
    }, 200); // Delay hiding for 200ms
}

// Attach event listeners for showing/hiding dropdown
const profileElement = document.querySelector('.profile');
const dropdown = document.getElementById('profileDropdown');

// Show dropdown on mouse enter
profileElement.addEventListener('mouseenter', showDropdown);
dropdown.addEventListener('mouseenter', showDropdown); // Ensure it stays open on hover

// Hide dropdown on mouse leave
profileElement.addEventListener('mouseleave', hideDropdown);
dropdown.addEventListener('mouseleave', hideDropdown); // Hide when leaving dropdown

// Attach other event listeners as needed
document.getElementById('view-profile').addEventListener('click', (event) => {
    event.preventDefault();
    // Add your view profile logic here
});

document.getElementById('edit-profile').addEventListener('click', (event) => {
    event.preventDefault();
    // Add your edit profile logic here
});

// Reset dropdown hover functionality
function resetHoverDropdown() {
    // Re-apply hover effect for dropdown
    const profileElement = document.querySelector('.profile');
    profileElement.removeEventListener('mouseover', showDropdown);
    profileElement.removeEventListener('mouseleave', hideDropdown);

    profileElement.addEventListener('mouseenter', showDropdown);
    profileElement.addEventListener('mouseleave', hideDropdown);
}

// Call resetHoverDropdown() initially if needed
resetHoverDropdown();


// Function to view profile
function viewProfile(event) {
    event.preventDefault();
    event.stopPropagation(); // Prevent document click handler from closing dropdown
    const dropdown = document.getElementById('profileDropdown');
    const userInfoView = document.getElementById('userInfoContainer-view');
    const backgroundDimmer = document.getElementById('backgroundDimmer');

    // Close the dropdown and open view profile
    dropdown.classList.remove('show');
    dropdown.style.display = 'none';
    userInfoView.classList.add('open-user-info');
    backgroundDimmer.style.display = 'block'; // Dim background

    // Ensure only one is open at a time (close edit profile if open)
    const userInfoEdit = document.getElementById('userInfoContainer-edit');
    userInfoEdit.classList.remove('open-user-info');

    // Enable hover effect after closing modals
    resetHoverDropdown();
}

// Function to edit profile
function editProfile(event) {
    event.preventDefault();
    event.stopPropagation(); // Prevent document click handler from closing dropdown
    const dropdown = document.getElementById('profileDropdown');
    const userInfoEdit = document.getElementById('userInfoContainer-edit');
    const backgroundDimmer = document.getElementById('backgroundDimmer');

    // Close the dropdown and open edit profile
    dropdown.classList.remove('show');
    dropdown.style.display = 'none';
    userInfoEdit.classList.add('open-user-info');
    backgroundDimmer.style.display = 'block'; // Dim background

    // Ensure only one is open at a time (close view profile if open)
    const userInfoView = document.getElementById('userInfoContainer-view');
    userInfoView.classList.remove('open-user-info');

    // Enable hover effect after closing modals
    resetHoverDropdown();
}

// Function to reset dropdown hover functionality
function resetHoverDropdown() {
    document.addEventListener('click', function(event) {
        const dropdown = document.getElementById('profileDropdown');
        const toggleButton = document.getElementById('profileImg');
        const userInfoView = document.getElementById('userInfoContainer-view');
        const userInfoEdit = document.getElementById('userInfoContainer-edit');
        const backgroundDimmer = document.getElementById('backgroundDimmer');

        // Close profile modals, and dropdown if clicked outside
        if (!dropdown.contains(event.target) && !toggleButton.contains(event.target) &&
            !userInfoView.contains(event.target) && !userInfoEdit.contains(event.target)) {
            dropdown.classList.remove('show');
            userInfoView.classList.remove('open-user-info');
            userInfoEdit.classList.remove('open-user-info');
            backgroundDimmer.style.display = 'none'; // Remove background dimming
        }
    });

    // Re-apply hover effect for dropdown
    const profileElement = document.querySelector('.profile');
    profileElement.removeEventListener('mouseover', showDropdown);  // Clear any old hover listeners
    profileElement.removeEventListener('mouseleave', hideDropdown); // Clear any old leave listeners

    profileElement.addEventListener('mouseover', showDropdown);
    profileElement.addEventListener('mouseleave', hideDropdown);
}

// Attach event listeners for showing/hiding dropdown
document.querySelector('.profile').addEventListener('mouseover', showDropdown);
document.querySelector('.profile').addEventListener('mouseleave', hideDropdown);

// Attach event listeners to view and edit profile links
document.getElementById('view-profile').addEventListener('click', viewProfile);
document.getElementById('edit-profile').addEventListener('click', editProfile);

// Add a background dimmer to dim when profile views are open
const backgroundDimmer = document.createElement('div');
backgroundDimmer.id = 'backgroundDimmer';
backgroundDimmer.style.position = 'fixed';
backgroundDimmer.style.top = '0';
backgroundDimmer.style.left = '0';
backgroundDimmer.style.width = '100%';
backgroundDimmer.style.height = '100%';
backgroundDimmer.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
backgroundDimmer.style.zIndex = '99';
backgroundDimmer.style.transition = 'all 0.8s ease-in-out';
backgroundDimmer.style.display = 'none'; // Start hidden
document.body.appendChild(backgroundDimmer);

// Example function to log out (customize as needed)
function logout() {
    // Send a request to the server to destroy the session
    fetch('logout.php', {
        method: 'POST',
        credentials: 'same-origin', // To include session cookies
    })
    .then(response => {
        if (response.ok) {
            // Redirect to login page after successful logout
            window.location.href = 'index.html';
        } else {
            alert('Logout failed. Please try again.');
        }
    })
    .catch(error => {
        console.error('Error during logout:', error);
        alert('An error occurred. Please try again.');
    });
}


// Using AJAX retriving user data into profile
document.addEventListener("DOMContentLoaded", function () {
    // Initially load user data on page load
    fetchUserData();

    // Attach event listener to the "Edit Profile" button
    document.getElementById('editProfileButton').addEventListener('click', function () {
        // Reload data from the database each time the Edit Profile button is clicked
        fetchUserData();

        // Show the edit profile container if it's hidden
        document.getElementById('userInfoContainer-edit').style.display = 'block';

        // Clear all error messages when opening the edit profile
        clearAllErrors();
    });

    // Attach event listeners to clear errors when user types
    attachInputListeners();
});

document.addEventListener('DOMContentLoaded', function () {
    fetchUserData(); // Fetch user data as soon as the page loads
});

function fetchUserData() {
    console.log("Fetching user data...");
    const adminID = sessionStorage.getItem('adminID'); // Retrieve adminID from sessionStorage

    fetch(`AdminMain.php?adminID=${adminID}`) // Pass adminID as a query parameter
        .then(response => response.json())
        .then(data => {
            console.log("Fetched user data:", data); // Debugging log
            if (data && Object.keys(data).length > 0) {

                // Populate admin information
                document.getElementById('userName').textContent = data.username || '';
                document.getElementById('password').textContent = data.password || '';

                // Reset form fields for editing
                document.getElementById('editPassword').value = data.password || ''; // Clear for security reasons

            } else {
                alert("Admin data not found!");
            }
        })
        .catch(error => console.error('Error fetching admin data:', error));
}


function updateUserData() {

    if (!validateForm()) {
        return; // If validation fails, stop the function from proceeding
    }

    const adminID = sessionStorage.getItem('adminID'); // Retrieve adminID from sessionStorage
    console.log("AdminID from sessionStorage:", adminID); // Debugging log

    if (!adminID) {
        console.error("AdminID is not set in sessionStorage!");
        alert("AdminID is required."); // User feedback
        return;
    }

    const password = document.getElementById('editPassword').value;

    const data = {
        username: adminID, // Include adminID from sessionStorage as username
        password: password // Include password for update
    };

    fetch('AdminMain.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            alert('Password updated successfully!');
        } else {
            alert('Error updating password: ' + result.message);
        }
    })
    .catch(error => console.error('Error updating admin password:', error));

    // Reload the page
    window.location.reload(); // Reload the page
}


function validateForm() {
    let isValid = true;

    const password = document.getElementById('editPassword').value;
    const confirmPassword = document.getElementById('editconfirmPassword').value;

    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.{8,16})/;

    // Password Validation (only if password is provided)
    if (password && !passwordRegex.test(password)) {
        showError('editPasswordError', '*Password must contain 8-16 characters, including one uppercase and one special character.');
        isValid = false;
    } else {
        clearError('editPasswordError');
    }

    if (password != confirmPassword) {
        showError('editconfirmPasswordError', '*Password does not match.');
        isValid = false;
    } else {
        clearError('editconfirmPasswordError');
    }

    return isValid;
}

function toggleeditPasswordVisibility() {
    const passwordInput = document.getElementById('editPassword');
    const toggleIcon = document.getElementById('toggleeditPassword');

    // Check the current type of the password input
    if (passwordInput.type === 'password') {
        // Change the input type to text to show the password
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye-slash'); // Change icon to eye
        toggleIcon.classList.add('fa-eye'); // Show password icon
    } else {
        // Change the input type back to password to hide the password
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye'); // Change icon to eye slash
        toggleIcon.classList.add('fa-eye-slash'); // Hide password icon
    }
}

function toggleeditconfirmPasswordVisibility() {
    const passwordInput = document.getElementById('editconfirmPassword');
    const toggleIcon = document.getElementById('toggleeditconfirmPassword');

    // Check the current type of the password input
    if (passwordInput.type === 'password') {
        // Change the input type to text to show the password
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye-slash'); // Change icon to eye
        toggleIcon.classList.add('fa-eye'); // Show password icon
    } else {
        // Change the input type back to password to hide the password
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye'); // Change icon to eye slash
        toggleIcon.classList.add('fa-eye-slash'); // Hide password icon
    }
}

function showError(elementId, message) {
    document.getElementById(elementId).textContent = message;
}

function clearError(elementId) {
    document.getElementById(elementId).textContent = '';
}

function clearAllErrors() {
    const errorIds = ['editPasswordError', 'editconfirmPasswordError']; // Fixed typo here
    errorIds.forEach(clearError);
}

// Attach input listeners to clear error messages as the user types
function attachInputListeners() {
    const inputs = ['editPassword', 'editconfirmPassword']; // Corrected input ID
    inputs.forEach(inputId => {
        document.getElementById(inputId).addEventListener('input', function () {
            clearAllErrors();  // Clear all error messages when typing in any input field
        });
    });
}

// Call this function when the document is ready to set up event listeners
document.addEventListener('DOMContentLoaded', attachInputListeners);

function showPopup() {
    const popup = document.getElementById('successPopup');
    popup.style.display = 'block';

    // Hide the edit profile container
    document.getElementById('userInfoContainer-edit').style.display = 'none';

    // Close popup after 3 seconds
    setTimeout(function () {
        closePopup();
    }, 3000);

    // Close popup on click anywhere outside the popup-content
    document.addEventListener('click', closePopupOnClick);
}

function closePopup() {
    const popup = document.getElementById('successPopup');
    popup.style.display = 'none';

    // Remove click event listener to avoid multiple triggers
    document.removeEventListener('click', closePopupOnClick);

    // Reload the page
    window.location.reload(); // Reload the page
}

function closePopupOnClick(event) {
    const popupContent = document.querySelector('.popup-content');
    // Only close the popup if the click is outside the popup content
    if (!popupContent.contains(event.target)) {
        closePopup();
    }
}

/*1.Profile dropdown should open if it is not displayed when user clicks on profile image and should close if it is displayed when user clicks on profile image.
2.If "View Profile" is clicked, the dropdown should close, and the view profile should be displayed. The background should slightly dim but not the view profile dropdown.
3.If "Edit Profile" is clicked, the dropdown should close, and the edit profile should be displayed. The background should again slightly dim but not the edit profile dropdown.
4.Clicking anywhere outside on the web page other than the dropdowns, the dropdowns should be closed.
5.Only one of the dropdowns (the dropdown, view, or edit profile) should be visible at a time.*/
