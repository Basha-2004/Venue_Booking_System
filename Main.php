<?php
header('Content-Type: application/json');

// Database connection
$servername = "localhost";
$dbUsername = "root"; // Replace with your actual database username
$dbPassword = ""; // Replace with your actual database password
$dbname = "vit-ap venue booking system"; // Use the correct database name

$conn = new mysqli($servername, $dbUsername, $dbPassword, $dbname);

if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

// Start session and get username from session
session_start();
$username = isset($_SESSION['username']) ? $_SESSION['username'] : null;

// Handle GET request to fetch user data based on username
if ($_SERVER['REQUEST_METHOD'] === 'GET' && $username) {
    // Initialize response array
    $response = [];

    // Retrieve user details from the database using the username
    $userSql = "SELECT id, username, first_name, last_name, phone, email, password FROM users WHERE username = '$username'";
    $userResult = $conn->query($userSql);

    if ($userResult && $userResult->num_rows > 0) {
        $response['user'] = $userResult->fetch_assoc();
    } else {
        $response['user'] = ["error" => "User not found."];
    }

    echo json_encode($response);
    exit;
}

// Handle POST request to update user data
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    // Validate input
    if (!isset($data['username'])) {
        echo json_encode(["success" => false, "message" => "Username is required."]);
        exit;
    }

    $username = $conn->real_escape_string($data['username']);
    $firstName = $conn->real_escape_string($data['first_name']);
    $lastName = $conn->real_escape_string($data['last_name']);
    $email = $conn->real_escape_string($data['email']);
    $phone = $conn->real_escape_string($data['phone']);
    
    // If password is provided, update it
    if (!empty($data['password'])) {
        $password = $conn->real_escape_string($data['password']);
        $sql = "UPDATE users SET first_name='$firstName', last_name='$lastName', email='$email', phone='$phone', password='$password' WHERE username = '$username'";
    } else {
        $sql = "UPDATE users SET first_name='$firstName', last_name='$lastName', email='$email', phone='$phone' WHERE username = '$username'";
    }

    if ($conn->query($sql) === TRUE) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "message" => $conn->error]);
    }
}

$conn->close();
?>
