<?php
// Database connection
$servername = "localhost"; // Change to your server name
$username = "root"; // Change to your database username
$password = ""; // Change to your database password
$dbname = "vit-ap venue booking system"; // Change to your database name

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Get form data
$form_location = $_POST['venue_location']; // Assuming location is passed from the form
$event_name = $_POST['event_name'];
$start_time = $_POST['start_time'];
$end_time = $_POST['end_time'];
$purpose = $_POST['purpose'];
$additional_requirements = $_POST['additional_requirements'];

// Validate input
if (empty($form_location) || empty($event_name) || empty($start_time) || empty($end_time) || empty($purpose)) {
    echo json_encode(['status' => 'error', 'message' => 'All fields are required.']);
    exit;
}

// Start the session
session_start(); 

// Check if the user is authenticated
if (!isset($_SESSION['username'])) {
    echo json_encode(['status' => 'error', 'message' => 'User is not authenticated.']);
    exit;
}

$username_from_session = $_SESSION['username']; // Fetch the username from session

// Retrieve user_id based on username
$stmt = $conn->prepare("SELECT id FROM users WHERE username = ?");
$stmt->bind_param("s", $username_from_session);
$stmt->execute();
$stmt->bind_result($user_id);
$stmt->fetch();
$stmt->close();

// Check if the user exists
if (!$user_id) {
    echo json_encode(['status' => 'error', 'message' => 'User not found.']);
    exit;
}

// Prepare and execute a query to get the venue_id based on partial location match
$stmt = $conn->prepare("SELECT venue_id FROM venues WHERE ? LIKE CONCAT('%', location, '%')");
$stmt->bind_param("s", $form_location);
$stmt->execute();
$stmt->bind_result($venue_id);

// Fetch the result
if ($stmt->fetch()) {
    $stmt->close();

    // Check if the venue is already booked in the selected time slot
    $stmt = $conn->prepare("SELECT COUNT(*) FROM bookings WHERE venue_id = ? AND 
                            ((start_time <= ? AND end_time > ?) OR 
                             (start_time < ? AND end_time >= ?))");
    $stmt->bind_param("issss", $venue_id, $end_time, $end_time, $start_time, $start_time);
    $stmt->execute();
    $stmt->bind_result($booking_count);
    $stmt->fetch();
    $stmt->close();

    // If booking_count is greater than 0, the venue is already booked
    if ($booking_count > 0) {
        echo json_encode(['status' => 'error', 'message' => 'Venue not available in the selected time slot.']);
        exit;
    }

    // Proceed with the booking using the matched venue_id
    $stmt = $conn->prepare("INSERT INTO bookings (user_id, username, venue_id, event_name, start_time, end_time, purpose, additional_requirements) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("isssssss", $user_id, $username_from_session, $venue_id, $event_name, $start_time, $end_time, $purpose, $additional_requirements);

    // Execute the statement
    if ($stmt->execute()) {
        echo json_encode(['status' => 'success', 'message' => 'Booking request sent successfully!']);
    } else {
        echo json_encode(['status' => 'error', 'message' => $stmt->error]);
    }

    $stmt->close();
} else {
    // No matching venue found
    echo json_encode(['status' => 'error', 'message' => 'Selected venue is not available to book.']);
}

// Close database connection
$conn->close();
?>
