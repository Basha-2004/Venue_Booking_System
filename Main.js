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

document.getElementById('view-bookings').addEventListener('click', (event) => {
    event.preventDefault();
    // Add your view bookings logic here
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

// Function to view bookings
function viewBookings(event) {
    event.preventDefault();
    event.stopPropagation(); // Prevent document click handler from closing dropdown
    const dropdown = document.getElementById('profileDropdown');
    const bookingsView = document.getElementById('viewBookings');
    const backgroundDimmer = document.getElementById('backgroundDimmer');

    // Close the dropdown and open view bookings
    dropdown.classList.remove('show');
    dropdown.style.display = 'none';
    bookingsView.classList.add('open-bookings');  // Show bookings view with modal-like effect
    bookingsView.style.display = 'block';  // Ensure bookings view is visible
    backgroundDimmer.style.display = 'block'; // Dim background

    // Ensure only one is open at a time (close profile view/edit if open)
    const userInfoView = document.getElementById('userInfoContainer-view');
    const userInfoEdit = document.getElementById('userInfoContainer-edit');
    userInfoView.classList.remove('open-user-info');
    userInfoEdit.classList.remove('open-user-info');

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
        const bookingsView = document.getElementById('viewBookings'); // Include bookings view
        const backgroundDimmer = document.getElementById('backgroundDimmer');

        // Close profile modals, bookings, and dropdown if clicked outside
        if (!dropdown.contains(event.target) && !toggleButton.contains(event.target) &&
            !userInfoView.contains(event.target) && !userInfoEdit.contains(event.target) &&
            !bookingsView.contains(event.target)) {
            dropdown.classList.remove('show');
            userInfoView.classList.remove('open-user-info');
            userInfoEdit.classList.remove('open-user-info');
            bookingsView.classList.remove('open-bookings');  // Hide bookings view
            bookingsView.style.display = 'none'; // Ensure bookings view is hidden
            backgroundDimmer.style.display = 'none'; // Remove background dimming
        }
    });

    // Re-apply hover effect for dropdown
    const profileElement = document.querySelector('.profile');
    profileElement.removeEventListener('mouseover', showDropdown);  // Clear any old hover listeners
    profileElement.removeEventListener('mouseleave', hideDropdown); // Clear any old leave listeners

    profileElement.addEventListener('mouseover', function() {
        // Check if bookings view is visible and hide it
        const bookingsView = document.getElementById('viewBookings');
        const backgroundDimmer = document.getElementById('backgroundDimmer');

        if (bookingsView.style.display === 'block' || bookingsView.classList.contains('open-bookings')) {
            bookingsView.style.display = 'none'; // Hide bookings view if visible
            bookingsView.classList.remove('open-bookings');
            backgroundDimmer.style.display = 'none'; // Hide background dimmer
        }
        showDropdown(); // Call showDropdown after hiding bookings
    });

    profileElement.addEventListener('mouseleave', hideDropdown);
}

// Attach event listeners for showing/hiding dropdown
document.querySelector('.profile').addEventListener('mouseover', showDropdown);
document.querySelector('.profile').addEventListener('mouseleave', hideDropdown);

// Attach event listeners to view, edit profile, and view bookings links
document.getElementById('view-profile').addEventListener('click', viewProfile);
document.getElementById('edit-profile').addEventListener('click', editProfile);
document.getElementById('view-bookings').addEventListener('click', viewBookings);

// Add a background dimmer to dim when profile views or bookings are open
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
    const username = sessionStorage.getItem('username'); // Retrieve username from sessionStorage

    fetch('Main.php') // No need to pass username as a query parameter
        .then(response => response.json())
        .then(data => {
            console.log("Fetched user data:", data); // Debugging log
            if (data && data.user) {
                const user = data.user;
                const fullName = `${user.first_name} ${user.last_name}`;
                document.querySelector('.profile-user-info h3').textContent = fullName;

                // Populate user information
                document.getElementById('firstName').textContent = user.first_name || '';
                document.getElementById('lastName').textContent = user.last_name || '';
                document.getElementById('userName').textContent = user.username || '';
                document.getElementById('email').textContent = user.email || '';
                document.getElementById('phone').textContent = user.phone || '';

                // Reset form fields for editing
                document.getElementById('editFirstName').value = user.first_name || '';
                document.getElementById('editLastName').value = user.last_name || '';
                document.getElementById('editEmail').value = user.email || '';
                document.getElementById('editPhone').value = user.phone || '';
                document.getElementById('editPassword').value = user.password  || ''; // Empty for security
            } else {
                alert("User data not found!");
            }
        })
        .catch(error => console.error('Error fetching user data:', error));
}

function updateUserData() {
    const username = sessionStorage.getItem('username'); // Retrieve username from sessionStorage
    console.log("Username from sessionStorage:", username); // Debugging log

    if (!username) {
        console.error("Username is not set in sessionStorage!");
        alert("Username is required."); // User feedback
        return;
    }

    if (!validateForm()) {
        return;
    }

    const firstName = document.getElementById('editFirstName').value;
    const lastName = document.getElementById('editLastName').value;
    const email = document.getElementById('editEmail').value;
    const phone = document.getElementById('editPhone').value;
    const password = document.getElementById('editPassword').value;

    const data = {
        username: username, // Include username from sessionStorage
        first_name: firstName,
        last_name: lastName,
        email: email,
        phone: phone,
        password: password // Include password for update, but handle with care
    };

    fetch('Main.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            showPopup();
        } else {
            alert('Error updating profile: ' + result.message);
        }
    })
    .catch(error => console.error('Error updating user data:', error));
}

console.log("Fetched user data:", data); // Should show user data
console.log("Fetched bookings data:", data.bookings); // Should show bookings data


function validateForm() {
    let isValid = true;

    const firstName = document.getElementById('editFirstName').value;
    const lastName = document.getElementById('editLastName').value;
    const email = document.getElementById('editEmail').value;
    const phone = document.getElementById('editPhone').value;
    const password = document.getElementById('editPassword').value;

    const nameRegex = /^[a-zA-Z ]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.{8,16})/;

    // First Name Validation
    if (!nameRegex.test(firstName) || firstName.length < 5) {
        showError('editFirstNameError', '*First name must be at least 5 characters long and contain only letters.');
        isValid = false;
    } else {
        clearError('editFirstNameError');
    }

    // Last Name Validation
    if (!nameRegex.test(lastName) || lastName.length < 5) {
        showError('editLastNameError', '*Last name must be at least 5 characters long and contain only letters.');
        isValid = false;
    } else {
        clearError('editLastNameError');
    }

    // Email Validation
    if (!emailRegex.test(email)) {
        showError('editEmailError', '*Please enter a valid email.');
        isValid = false;
    } else {
        clearError('editEmailError');
    }

    // Phone Number Validation
    if (!phoneRegex.test(phone)) {
        showError('editPhoneError', '*Please enter a valid 10-digit phone number.');
        isValid = false;
    } else {
        clearError('editPhoneError');
    }

    // Password Validation (only if password is provided)
    if (password && !passwordRegex.test(password)) {
        showError('editPasswordError', '*Password must contain 8-16 characters, including one uppercase and one special character.');
        isValid = false;
    } else {
        clearError('editPasswordError');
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

function showError(elementId, message) {
    document.getElementById(elementId).textContent = message;
}

function clearError(elementId) {
    document.getElementById(elementId).textContent = '';
}

function clearAllErrors() {
    const errorIds = ['editFirstNameError', 'editLastNameError', 'editEmailError', 'editPhoneError', 'editPasswordError'];
    errorIds.forEach(clearError);
}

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

// Attach input listeners to clear error messages as user types
function attachInputListeners() {
    const inputs = ['editFirstName', 'editLastName', 'editEmail', 'editPhone', 'editPassword'];
    inputs.forEach(inputId => {
        document.getElementById(inputId).addEventListener('input', function () {
            clearAllErrors();  // Clear all error messages when typing in any input field
        });
    });
}

function openBookingsPopup() {
    // Show the bookings popup
    const viewBookingsDiv = document.getElementById('viewBookings');
    viewBookingsDiv.classList.add('open-bookings');
    
    // Fetch bookings data using AJAX
    fetchBookings();
}

function fetchBookings() {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "fetch_bookings.php", true); // URL for fetching bookings from code-3
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const bookings = JSON.parse(xhr.responseText);
            populateBookingsTable(bookings);
        }
    };
    xhr.send();
}

function populateBookingsTable(bookings) {
    const tableBody = document.getElementById("bookings-table").getElementsByTagName("tbody")[0];

    // Clear the existing table rows to prevent duplication
    tableBody.innerHTML = "";

    if (bookings.length > 0) {
        bookings.forEach(booking => {
            const row = tableBody.insertRow();

            row.insertCell(0).innerText = booking.event_name;
            row.insertCell(1).innerText = booking.venue_name;
            row.insertCell(2).innerText = booking.location;
            row.insertCell(3).innerText = booking.start_time;
            row.insertCell(4).innerText = booking.end_time;
            row.insertCell(5).innerText = booking.booking_status;
            row.insertCell(6).innerText = booking.rejection_reason || "-";
            row.insertCell(7).innerText = booking.purpose;
            row.insertCell(8).innerText = booking.additional_requirements || "-";
        });

        // Add scrollable functionality if rows exceed 6
        if (bookings.length > 6) {
            tableBody.parentElement.style.maxHeight = "450px"; // Set max height
            tableBody.parentElement.style.overflowY = "auto"; // Enable vertical scroll
            tableBody.parentElement.style.display = "block"; // Ensure the tbody is treated as a block
        } else {
            // Reset if there are 6 or fewer rows
            tableBody.parentElement.style.maxHeight = "";
            tableBody.parentElement.style.overflowY = "";
            tableBody.parentElement.style.display = "";
        }
    } else {
        const row = tableBody.insertRow();
        const cell = row.insertCell(0);
        cell.colSpan = 8;
        cell.innerText = "No bookings found.";
    }
}


/*1.Profile dropdown should open if it is not displayed when user clicks on profile image and should close if it is displayed when user clicks on profile image.
2.If "View Profile" is clicked, the dropdown should close, and the view profile should be displayed. The background should slightly dim but not the view profile dropdown.
3.If "Edit Profile" is clicked, the dropdown should close, and the edit profile should be displayed. The background should again slightly dim but not the edit profile dropdown.
4.Clicking anywhere outside on the web page other than the dropdowns, the dropdowns should be closed.
5.Only one of the dropdowns (the dropdown, view, or edit profile) should be visible at a time.*/
