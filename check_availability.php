<?php
// Database connection details
$servername = "localhost";
$dbUsername = "root";
$dbPassword = "";
$dbname = "vit-ap venue booking system";

try {
    $pdo = new PDO("mysql:host=$servername;dbname=$dbname", $dbUsername, $dbPassword);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(["message" => "Database connection failed: " . $e->getMessage(), "color" => "red"]);
    exit();
}

// Get form data
$venueName = $_POST['venue-name'];
$venueLocation = $_POST['venue-location'];
$startDate = $_POST['start-date'];
$endDate = $_POST['end-date'];

// Step 1: Retrieve the venue_id from the venues table based on the name and location
$sql = "SELECT venue_id FROM venues WHERE venue_name = :venue_type AND location = :location AND is_available = 1";
$stmt = $pdo->prepare($sql);
$stmt->bindParam(':venue_type', $venueName);
$stmt->bindParam(':location', $venueLocation);
$stmt->execute();
$venue = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$venue) {
    // Venue not found or not available
    echo json_encode([
        "message" => "Venue is not available to book at the moment.",
        "color" => "red"
    ]);
    exit();
}

$venueId = $venue['venue_id'];

// Step 2: Check for overlapping bookings in the bookings table for the retrieved venue_id
$sql = "SELECT * FROM bookings WHERE venue_id = :venue_id
        AND (booking_status = 'confirmed' OR booking_status = 'pending')
        AND ((start_time <= :end_date AND end_time >= :start_date))";
$stmt = $pdo->prepare($sql);
$stmt->bindParam(':venue_id', $venueId);
$stmt->bindParam(':start_date', $startDate);
$stmt->bindParam(':end_date', $endDate);
$stmt->execute();

// Step 3: Return availability status and color
if ($stmt->rowCount() > 0) {
    echo json_encode([
        "message" => "Venue is not available in the selected time slot.",
        "color" => "red"
    ]);
} else {
    echo json_encode([
        "message" => "Venue is available in the selected time slot.",
        "color" => "green"
    ]);
}
?>
