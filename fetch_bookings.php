<?php
session_start();
$servername = "localhost";
$dbUsername = "root"; // Replace with your actual database username
$dbPassword = ""; // Replace with your actual database password
$dbname = "vit-ap venue booking system"; // Use the correct database name

$conn = new mysqli($servername, $dbUsername, $dbPassword, $dbname);

// Initialize error or success message
$message = '';

if (isset($_SESSION['username'])) {
    $username = $_SESSION['username'];

    // Prepare the SQL query to get the id from the users table
    $query = "SELECT id FROM users WHERE username = ?";
    if ($stmt = $conn->prepare($query)) {
        $stmt->bind_param("s", $username);
        $stmt->execute();
        $result = $stmt->get_result();

        // Check if user exists
        if ($result->num_rows > 0) {
            $row = $result->fetch_assoc();
            $user_id = $row['id'];

            // Prepare the SQL query to get bookings along with venue details
            $bookingsQuery = "SELECT b.event_name, b.venue_id, b.start_time, b.end_time, b.booking_status, 
                                     b.rejection_reason, b.purpose, b.additional_requirements, 
                                     v.venue_name, v.location
                              FROM bookings AS b
                              JOIN venues AS v ON b.venue_id = v.venue_id
                              WHERE b.user_id = ?";
                              
            if ($bookingsStmt = $conn->prepare($bookingsQuery)) {
                $bookingsStmt->bind_param("i", $user_id);
                $bookingsStmt->execute();
                $bookingsResult = $bookingsStmt->get_result();

                // Fetch all bookings with venue details
                $bookings = [];
                while ($booking = $bookingsResult->fetch_assoc()) {
                    $bookings[] = $booking;
                }

                // Send the bookings as JSON response
                header('Content-Type: application/json'); // Set the content type to JSON
                echo json_encode($bookings);

                // Log the output for debugging
                error_log("Bookings JSON: " . json_encode($bookings));
            } else {
                die("Error preparing bookings query: " . $conn->error);
            }
        } else {
            $message = "User not found!";
            error_log($message); // Log the error
        }

        // Close statements
        $stmt->close();
        if (isset($bookingsStmt)) {
            $bookingsStmt->close();
        }
    } else {
        die("Error preparing user query: " . $conn->error);
    }
} else {
    $message = "User is not logged in!";
    error_log($message); // Log the error
}

$conn->close();
?>
