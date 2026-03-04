<?php
header('Content-Type: application/json');

// Database connection
$servername = "localhost";
$dbUsername = "root"; // Replace with your actual database username
$dbPassword = ""; // Replace with your actual database password
$dbname = "vit-ap venue booking system"; // Use correct database name

$conn = new mysqli($servername, $dbUsername, $dbPassword, $dbname);

if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

// Handle GET request to fetch admin data based on adminID stored in the 'username' column
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['adminID'])) {
    $adminID = $conn->real_escape_string($_GET['adminID']);
    
    // Retrieve admin details from the sessions table using adminID from the 'username' column
    $sql = "SELECT username, password FROM users WHERE username = '$adminID'";
    $result = $conn->query($sql);

    if ($result && $result->num_rows > 0) {
        $user = $result->fetch_assoc();
        echo json_encode($user);
    } else {
        echo json_encode(["error" => "User not found."]);
    }
}

// Handle POST request to update admin data
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);

    // Log incoming data for debugging
    error_log(print_r($data, true)); // This will write to your error log

    // Validate that username (adminID) is set
    if (!isset($data['username'])) {
        echo json_encode(["success" => false, "message" => "Username (adminID) is required."]);
        exit;
    }

    // If password is provided, hash it and update it
    if (!empty($data['password'])) {
        $username = $conn->real_escape_string($data['username']);
        $password = $conn->real_escape_string($data['password']); // Consider using password hashing for security
        $sql = "UPDATE users SET password='$password' WHERE username = '$username'";
    } else {
        echo json_encode(["success" => false, "message" => "Password is required to update."]);
        exit;
    }

    if ($conn->query($sql) === TRUE) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "message" => $conn->error]);
    }
}

$conn->close();
?>
