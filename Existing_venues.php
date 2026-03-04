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

// Fetch all existing venues from the database
$sql = "SELECT venue_id, venue_name, venue_type, capacity, location FROM venues";
$venues_result = $conn->query($sql);

// Define a variable to track if a deletion was successful
$deletion_success = false;

// Check if the delete form is submitted
if (isset($_POST['delete_venue'])) {
    // Get the venue_id from the form
    $venue_id = $_POST['venue_id'];

    // Prepare the delete statement
    $stmt = $conn->prepare("DELETE FROM venues WHERE venue_id = ?");
    $stmt->bind_param("i", $venue_id);

    // Execute the statement
    if ($stmt->execute()) {
        // Set the deletion success to true
        $deletion_success = true;
    } else {
        echo "Error deleting venue: " . $conn->error;
    }

    // Close the statement
    $stmt->close();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Venues</title>
    <link rel="stylesheet" href="Existing_venues.css">
    <style>
        /* Popup modal styling */
        #success-popup {
            display: none; /* Hidden by default */
            position: fixed;
            z-index: 999; /* High z-index to appear above all content */
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            width: 300px;
            padding: 30px;
            background-color: #fff;
            box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
            text-align: center;
            border-radius: 10px;
            animation: fadeOut 0.3s ease;
        }

        .popup-content {
            text-align: center;
        }

        .checkmark {
            font-size: 50px;
            color: #28a745;
            margin-bottom: 10px;
        }

        /* Button styling */
        .popup-button {
            padding: 10px 20px;
            background-color: #007bff;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }

        .popup-button:hover {
            background-color: #0056b3;
        }

        /* Fade-in animation specific to the popup */
        @keyframes popupFadeOut {
            0% {
                opacity: 0;
                transform: translate(-50%, -60%); /* Start slightly above the center */
            }
            100% {
                opacity: 1;
                transform: translate(-50%, -50%); /* End exactly at the center */
            }
        }
    </style>
</head>
<body>
    <div class="page-content">
        <div id="existingVenues" class="existingVenues">
            <h3>Existing Venues</h3>
            <table>
                <thead>
                    <tr>
                        <th>Venue Name</th>
                        <th>Type</th>
                        <th>Capacity</th>
                        <th>Location</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <?php if ($venues_result->num_rows > 0): ?>
                        <?php while ($venue = $venues_result->fetch_assoc()): ?>
                            <tr>
                                <td><?php echo htmlspecialchars($venue['venue_name']); ?></td>
                                <td><?php echo htmlspecialchars($venue['venue_type']); ?></td>
                                <td><?php echo htmlspecialchars($venue['capacity']); ?></td>
                                <td><?php echo htmlspecialchars($venue['location']); ?></td>
                                <td>
                                    <form action="Existing_venues.php" method="POST" style="display:inline;">
                                        <input type="hidden" name="venue_id" value="<?php echo $venue['venue_id']; ?>">
                                        <button type="submit" name="delete_venue">Delete</button>
                                    </form>
                                </td>
                            </tr>
                        <?php endwhile; ?>
                    <?php else: ?>
                        <tr>
                            <td colspan="6">No venues are added</td>
                        </tr>
                    <?php endif; ?>
                </tbody>
            </table>
        </div>

        <!-- Success Popup Modal -->
        <div id="success-popup">
            <div class="popup-content">
                <div class="checkmark">✔</div>
                <p>Venue deleted successfully!</p>
            </div>
        </div> 
    </div>

    <script>
        // Variable to track if the popup has already been displayed
        var popupDisplayed = false;

        // Function to show the success popup
        function showSuccessPopup() {
            // Check if the popup was already displayed to prevent multiple occurrences
            if (!popupDisplayed) {
                popupDisplayed = true; // Set this to true to prevent showing the popup again

                var popup = document.getElementById('success-popup');
                var overlay = document.createElement('div'); // Create a dimmed background overlay

                // Set overlay styles for dimming the background
                overlay.id = 'dim-overlay';
                overlay.style.position = 'fixed';
                overlay.style.top = 0;
                overlay.style.left = 0;
                overlay.style.width = '100%';
                overlay.style.height = '100%';
                overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.7)'; // Semi-transparent black background
                overlay.style.zIndex = '998'; // Place under the popup but over other content

                document.body.appendChild(overlay); // Add the overlay to the document

                // Show the popup with a higher z-index to ensure it's on top of the overlay
                popup.style.zIndex = '999';
                popup.style.display = 'block'; 

                // Automatically close the popup after 5 seconds
                setTimeout(function() {
                    closePopup();
                }, 5000);

                // If the user clicks outside the popup, close the popup
                overlay.addEventListener('click', function() {
                    closePopup();
                });
            }
        }

        // Function to manually close the popup
        function closePopup() {
            var popup = document.getElementById('success-popup');
            var overlay = document.getElementById('dim-overlay');
            
            popup.style.display = 'none'; // Hide the popup

            // Remove the dimmed overlay
            if (overlay) {
                document.body.removeChild(overlay);
            }

            // Redirect after the popup is closed
            window.location.href = "Existing_venues.php?deleted=1";
        }

        // Show the success popup if deletion was successful (only once)
        <?php if ($deletion_success): ?>
            if (!popupDisplayed) {
                showSuccessPopup();
            }
        <?php endif; ?>
    </script>
</body>
</html>

<?php
// Close the database connection
$conn->close();
?>
