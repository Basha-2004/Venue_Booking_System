<?php
// Database connection
$servername = "localhost";
$username = "root";   // Replace with your DB username
$password = "";       // Replace with your DB password
$dbname = "vit-ap venue booking system"; // Replace with your database name

$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Define a variable to hold the success message or error message
$successMessage = false;
$errorMessage = "";

// Check if the form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Retrieve form data
    $venue_name = $_POST['venue_name'];
    $venue_type = $_POST['venue_type'];
    $capacity = $_POST['capacity'];
    $location = $_POST['location'];
    $is_available = isset($_POST['is_available']) ? 1 : 0; // Checkbox: 1 if checked, 0 otherwise

    // Check if venue already exists
    $checkQuery = "SELECT * FROM venues WHERE venue_name = ? AND location = ?";
    $checkStmt = $conn->prepare($checkQuery);
    $checkStmt->bind_param("ss", $venue_name, $location);
    $checkStmt->execute();
    $checkResult = $checkStmt->get_result();

    if ($checkResult->num_rows > 0) {
        // Venue already exists
        $errorMessage = "Venue already added.";
    } else {
        // Venue does not exist, proceed to insert
        $stmt = $conn->prepare("INSERT INTO venues (venue_name, venue_type, capacity, location, is_available) VALUES (?, ?, ?, ?, ?)");
        $stmt->bind_param("ssiss", $venue_name, $venue_type, $capacity, $location, $is_available);

        // Execute the statement
        if ($stmt->execute()) {
            $successMessage = "Venue added successfully!";
        } else {
            $errorMessage = "Error: " . $stmt->error;
        }

        // Close the statement
        $stmt->close();
    }

    // Close the check statement and connection
    $checkStmt->close();
    $conn->close();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Venues</title>
    <link rel="stylesheet" href="Manage_venues.css">
    <style>
        /* Popup modal styling */
        #success-popup {
            display: none;
            position: fixed;
            z-index: 999;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            width: 300px;
            padding: 20px;
            background-color: #fff;
            box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
            text-align: center;
            border-radius: 10px;
            animation: fadeIn 0.3s ease;
        }

        .popup-content {
            text-align: center;
        }

        .checkmark {
            font-size: 50px;
            color: #28a745;
            margin-bottom: 10px;
        }

        /* Fade-in animation specific to the popup */
        @keyframes popupFadeIn {
            0% {
                opacity: 0;
                transform: translate(-50%, -60%);
            }
            100% {
                opacity: 1;
                transform: translate(-50%, -50%);
            }
        }

        .error-message {
            color: red;
            font-size: 0.9em;
        }
    </style>
</head>
<body>
    <div class="page-content">
        <div id="manageVenues" class="manageVenues">
            <h3>Add Venues Manually</h3>
            <div id="venue_name_error" class="error-message" style="text-align:center;font-size:18px;">
                <?php echo $errorMessage; ?>
            </div>
            <form id="venue-form" action="" method="POST">
                <label for="venue_name">Venue Name:</label>
                <input type="text" name="venue_name" id="venue_name" required>
                <div id="venue_name_error" class="error-message"></div>

                <label for="venue_type">Venue Type:</label>
                <select name="venue_type" id="venue_type" required>
                    <option value="select" selected>Select venue type..</option>
                    <option value="gallery_rooms">Gallery Room</option>
                    <option value="auditorium">Auditorium</option>
                    <option value="amphitheatre">Amphitheatre</option>
                    <option value="classroom">Class Room</option>
                    <option value="seminar_halls">Seminar Hall</option>
                </select>
                <div id="venue_type_error" class="error-message"></div>

                <label for="capacity">Capacity:</label>
                <input type="number" name="capacity" id="capacity" required>
                <div id="capacity_error" class="error-message"></div>

                <label for="location">Location:</label>
                <select id="location" name="location" required>
                    <option value="" selected>Select a venue location...</option>
                </select>
                <div id="location_error" class="error-message"></div>

                <div class="avail-container">
                    <div><label for="is_available">Available:</label></div>
                    <div><input type="checkbox" name="is_available" checked></div>
                </div>

                <button type="submit">Add Venue</button>
            </form>
        </div>
        <!-- Success Popup Modal -->
        <div id="success-popup">
            <div class="popup-content">
                <div class="checkmark">✔</div>
                <p><?php echo $successMessage; ?></p>
            </div>
        </div> 
    </div>
    <script>
        document.getElementById("venue-form").addEventListener("submit", function(event) {
            let errorFlag = false;
            document.querySelectorAll(".error-message").forEach(error => error.innerText = "");

            const venueName = document.getElementById("venue_name").value;
            const venueNamePattern = /^[a-zA-Z\s]+$/;
            if (!venueNamePattern.test(venueName)) {
                document.getElementById("venue_name_error").innerText = "Venue name should contain only uppercase alphabets and spaces.";
                errorFlag = true;
            }

            const venueType = document.getElementById("venue_type").value;
            if (venueType === "select") {
                document.getElementById("venue_type_error").innerText = "Please select a venue type.";
                errorFlag = true;
            }

            const capacity = document.getElementById("capacity").value;
            if (!/^\d+$/.test(capacity)) {
                document.getElementById("capacity_error").innerText = "Capacity should contain only digits.";
                errorFlag = true;
            }

            /*const location = document.getElementById("location").value;
            const locationPattern = /^(CB-[G0-9]+|AB[1-2]-[G0-9]+|AB-2 Backside)$/;
            if (!locationPattern.test(location)) {
                document.getElementById("location_error").innerText = "Location format is invalid. Examples: CB-G09, AB1-216, AB-2 Backside.";
                errorFlag = true;
            }*/

            if (errorFlag) {
                event.preventDefault();
            }
        });

        const venueTypeDropdown = document.getElementById('venue_type');
        const locationDropdown = document.getElementById('location');

        const locationOptions = {
            "gallery_rooms": ["Select a venue location...", "CB-G09", "CB-G20", "CB-305"],
            "auditorium": ["Select a venue location...", "AB2-304"],
            "amphitheatre": ["Select a venue location...", "AB2-Backside"],
            "classroom": ["Select a venue location...", "CB-G14", "CB-111", "CB-215", "CB-317", "CB-423", "AB1-G02", "AB1-113", "AB1-214", "AB1-312", "AB1-415", "AB2-G02", "AB2-113", "AB2-214", "AB2-312", "AB2-415"],
            "seminar_halls": ["Select a venue location...", "AB1-201", "AB1-401"]
        };

        function populateLocationOptions(selectedType) {
            locationDropdown.innerHTML = "";
            const locations = locationOptions[selectedType] || ["Select a venue location..."];
            locations.forEach(location => {
                const option = document.createElement("option");
                option.value = location;
                option.text = location;
                locationDropdown.appendChild(option);
            });
        }

        venueTypeDropdown.addEventListener('change', function () {
            populateLocationOptions(this.value);
        });

        function showSuccessPopup() {
            var popup = document.getElementById('success-popup');
            var overlay = document.createElement('div');
            overlay.id = 'dim-overlay';
            overlay.style.position = 'fixed';
            overlay.style.top = 0;
            overlay.style.left = 0;
            overlay.style.width = '100%';
            overlay.style.height = '100%';
            overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
            overlay.style.zIndex = '998';
            document.body.appendChild(overlay);
            popup.style.display = 'block';

            setTimeout(function() {
                closePopup();
            }, 5000);

            overlay.addEventListener('click', function() {
                closePopup();
            });
        }

        function closePopup() {
            var popup = document.getElementById('success-popup');
            popup.style.display = 'none';
            var overlay = document.getElementById('dim-overlay');
            if (overlay) {
                document.body.removeChild(overlay);
            }
        }

        <?php if ($successMessage) { ?>
            showSuccessPopup();
        <?php } ?>
    </script>
</body>
</html>