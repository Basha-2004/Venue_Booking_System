<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "vit-ap venue booking system";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if (isset($_POST['booking_id']) && isset($_POST['action'])) {
    $booking_id = intval($_POST['booking_id']);
    
    if ($_POST['action'] === 'accept') {
        $sql = "UPDATE bookings SET booking_status = 'Confirmed' WHERE booking_id = $booking_id";
        echo $conn->query($sql) === TRUE ? "Booking accepted." : "Error: " . $conn->error;
        
    } elseif ($_POST['action'] === 'reject' && isset($_POST['reason'])) {
        $reason = $conn->real_escape_string($_POST['reason']);
        
        // Ensure booking_status is updated to 'rejected'
        $sql = "UPDATE bookings SET booking_status = 'Cancelled', rejection_reason = '$reason' WHERE booking_id = $booking_id";
        echo $conn->query($sql) === TRUE ? "Booking rejected with reason." : "Error: " . $conn->error;
    }
}

$conn->close();
?>