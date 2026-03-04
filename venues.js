document.addEventListener('DOMContentLoaded', function () {
    // Existing code setup
    // Restrict past date/time in input fields
    function restrictPastDateTime(fieldId) {
        const now = new Date().toISOString().slice(0, 16);
        document.getElementById(fieldId).setAttribute('min', now);
    }

    restrictPastDateTime('start_time');
    restrictPastDateTime('end_time');
    restrictPastDateTime('start-date');
    restrictPastDateTime('end-date');

    // Populate venue and location dropdown only when needed
    function populateVenueAndLocation(button, venueDropdownId, locationDropdownId) {
        const venueName = button.getAttribute('data-venue-name');
        const roomNumbers = button.getAttribute('data-room-numbers') ? button.getAttribute('data-room-numbers').split(',') : [];
        
        const venueDropdown = document.getElementById(venueDropdownId);
        const locationDropdown = document.getElementById(locationDropdownId);

        // Reset dropdowns
        venueDropdown.innerHTML = '';
        locationDropdown.innerHTML = '';

        // Set selected venue
        const venueOption = document.createElement('option');
        venueOption.value = venueName;
        venueOption.text = venueName;
        venueDropdown.appendChild(venueOption);

        // Populate room numbers
        roomNumbers.forEach(room => {
            const locationOption = document.createElement('option');
            locationOption.value = room;
            locationOption.text = room;
            locationDropdown.appendChild(locationOption);
        });
    }

    // Booking Form - Show popup and populate venue/location
    document.querySelectorAll('.book-btn').forEach(button => {
        button.addEventListener('click', () => {
            populateVenueAndLocation(button, 'venue-select', 'venue_location');
            resetBookingForm();
            document.getElementById('booking').style.display = 'flex';
        });
    });

    // Availability Form - Show popup and populate venue/location
    document.querySelectorAll('.view-btn').forEach(button => {
        button.addEventListener('click', () => {
            populateVenueAndLocation(button, 'venue-name', 'venue-location');
            resetAvailabilityForm();
            document.getElementById('availability').style.display = 'flex';
        });
    });

    // Booking form submission with validation
    const bookingForm = document.getElementById("booking-form");
    const successPopup = document.getElementById('success-popup');

    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();
        let errorFlag = false;
        document.querySelectorAll(".error-message").forEach(error => error.innerText = "");

        const venueSelect = document.getElementById("venue-select");
        if (venueSelect.value === "") {
            document.getElementById("venue_error").innerText = "Please select a venue.";
            errorFlag = true;
        }

        const locationSelect = document.getElementById("venue_location");
        if (locationSelect.value === "") {
            document.getElementById("location_error").innerText = "Please select a location.";
            errorFlag = true;
        }

        const eventName = document.getElementById("event_name").value;
        const namePattern = /^[A-Za-z\s]{10,}$/;
        if (!namePattern.test(eventName)) {
            document.getElementById("event_name_error").innerText = "Event name should contain only alphabets, spaces & not <10 chars.";
            errorFlag = true;
        }

        const startTime = document.getElementById("start_time").value;
        const endTime = document.getElementById("end_time").value;
        if (startTime === "") {
            document.getElementById("start_time_error").innerText = "Start time cannot be empty.";
            errorFlag = true;
        }
        if (endTime === "") {
            document.getElementById("end_time_error").innerText = "End time cannot be empty.";
            errorFlag = true;
        }

        const purpose = document.getElementById("purpose").value;
        const purposePattern = /^([A-Za-z\W]+\s+){4,}[A-Za-z\W]+$/;
        if (!purposePattern.test(purpose)) {
            document.getElementById("purpose_error").innerText = "Purpose should contain atleast 5 words, and no digits are allowed.";
            errorFlag = true;
        }


        const additionalRequirements = document.getElementById("additional_requirements").value;
        if (additionalRequirements && !namePattern.test(additionalRequirements)) {
            document.getElementById("additional_requirements_error").innerText = "Additional requirements should contain only alphabets, spaces and not < 10 characters.";
            errorFlag = true;
        }

        if (!errorFlag) {
            const formData = new FormData(bookingForm);
            fetch('process_booking.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    document.getElementById('booking').style.display = 'none';
                    successPopup.style.display = 'flex';

                    setTimeout(function () {
                        successPopup.style.display = 'none';
                    }, 5000);
                } else {
                    alert(data.message);
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('There was an error processing your request.');
            });
        }
    });

    // Close popups when clicking outside
    window.addEventListener('click', function (event) {
        const bookingPopup = document.getElementById('booking');
        const availabilityPopup = document.getElementById('availability');
        const successPopup = document.getElementById('success-popup');

        const bookingForm = bookingPopup.querySelector('form');
        const successContent = successPopup.querySelector('.popup-content');
        const availabilityForm = availabilityPopup.querySelector('form');
        const availabilityMessage = document.getElementById('availability-message');

        if (bookingPopup.style.display === 'flex' && !bookingForm.contains(event.target) && !event.target.classList.contains('book-btn')) {
            bookingPopup.style.display = 'none';
        }

        if (successPopup.style.display === 'flex' && !successContent.contains(event.target)) {
            successPopup.style.display = 'none';
        }

        if (availabilityPopup.style.display === 'flex' && !availabilityForm.contains(event.target) && !event.target.classList.contains('view-btn')) {
            availabilityPopup.style.display = 'none';
            availabilityMessage.style.display = 'none';
        }
    });
});

// Reset booking form
function resetBookingForm() {
    document.getElementById("event_name").value = "";
    document.getElementById("start_time").value = "";
    document.getElementById("end_time").value = "";
    document.getElementById("purpose").value = "";
    document.getElementById("additional_requirements").value = "";
}

// Reset availability form
function resetAvailabilityForm() {
    document.getElementById("availability-message").innerHTML = "";
    document.getElementById("availability-message").style.display = 'none';
    document.getElementById("venue-name").selectedIndex = 0;
    document.getElementById("venue-location").selectedIndex = 0;
    document.getElementById("start-date").value = "";
    document.getElementById("end-date").value = "";
}

document.getElementById('check-availability-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const venueName = document.getElementById('venue-name').value;
    const venueLocation = document.getElementById('venue-location').value;
    const startDate = document.getElementById('start-date').value;
    const endDate = document.getElementById('end-date').value;
    const availabilityMessage = document.getElementById('availability-message');

    fetch('check_availability.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: `venue-name=${venueName}&venue-location=${venueLocation}&start-date=${startDate}&end-date=${endDate}`
    })
    .then(response => response.json())
    .then(data => {
        availabilityMessage.innerHTML = data.message;
        availabilityMessage.style.color = data.color;
        availabilityMessage.style.display = 'block';
    })
    .catch(error => {
        console.error('Error:', error);
        availabilityMessage.innerHTML = 'An error occurred. Please try again.';
        availabilityMessage.style.color = 'red';
        availabilityMessage.style.display = 'block';
    });
});
