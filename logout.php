<?php
session_start();

// Database connection
$servername = "localhost";
$dbUsername = "root"; // Replace with your actual database username
$dbPassword = ""; // Replace with your actual database password
$dbname = "vit-ap venue booking system"; // Use the correct database name

$conn = new mysqli($servername, $dbUsername, $dbPassword, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Check if the session username is set
if (isset($_SESSION['username'])) {
    $username = $conn->real_escape_string($_SESSION['username']);

    // Attempt to delete the session record from the session table
    $sql = "DELETE FROM sessions WHERE username = '$username'"; // Replace with your actual session table name
    if ($conn->query($sql) === FALSE) {
        // Log the error if deletion fails
        error_log("Error deleting session record for $username: " . $conn->error);
    }
}

// Check if the session username is set
if (isset($_SESSION['adminID'])) {
    $username = $conn->real_escape_string($_SESSION['adminID']);

    // Attempt to delete the session record from the session table
    $sql = "DELETE FROM sessions WHERE username = '$username'"; // Replace with your actual session table name
    if ($conn->query($sql) === FALSE) {
        // Log the error if deletion fails
        error_log("Error deleting session record for $username: " . $conn->error);
    }
}

// Unset all session variables
session_unset(); // Unset $_SESSION variables
session_destroy(); // Destroy the session

// Send a response back indicating success
http_response_code(200); // Set HTTP response code to 200 OK
exit(); // End the script to ensure no further output
?>
