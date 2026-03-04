<?php
session_start();

// Database connection
$servername = "localhost";
$dbUsername = "root";
$dbPassword = ""; // Replace with your actual database password
$dbname = "vit-ap venue booking system"; // Replace with your actual database name

// Create connection
$conn = new mysqli($servername, $dbUsername, $dbPassword, $dbname);

// Check connection
if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "Connection failed: " . $conn->connect_error]));
}

// Get the input from either raw JSON or POST data
if ($_SERVER["CONTENT_TYPE"] === "application/json") {
    $data = json_decode(file_get_contents("php://input"), true);
} else {
    $data = $_POST;
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    if (isset($data['adminID']) && isset($data['adminPassword'])) {
        // Admin login handling
        $adminID = filter_var($data['adminID'], FILTER_SANITIZE_STRING);
        $password = $data['adminPassword'];

        // Prepare and bind SQL for admin login
        $stmt = $conn->prepare("SELECT * FROM users WHERE username = ? AND user_type = 'admin'");
        $stmt->bind_param("s", $adminID);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($result->num_rows == 1) {
            $row = $result->fetch_assoc();
            if ($password === $row['password']) {  // Check if the password matches
                $_SESSION['adminID'] = $row['username'];

                // Create session token for admin
                $session_token = bin2hex(random_bytes(32));
                $user_id = $row['id'];
                $expires_at = date('Y-m-d H:i:s', strtotime('+1 hour')); // Session expiration time
                $stmt_session = $conn->prepare("INSERT INTO sessions (user_id, username, user_role, session_token, expires_at) VALUES (?, ?, 'admin', ?, ?)");
                $stmt_session->bind_param("isss", $user_id, $adminID, $session_token, $expires_at);
                $stmt_session->execute();

                // Return a JSON response
                echo json_encode([
                    "success" => true,
                    "session_token" => $session_token
                ]);
                exit();
            } else {
                echo json_encode(["success" => false, "message" => "Invalid Admin password!"]);
            }
        } else {
            echo json_encode(["success" => false, "message" => "Admin ID not found!"]);
        }
    } elseif (isset($data['username']) && isset($data['password'])) {
        // User login handling
        $username = filter_var($data['username'], FILTER_SANITIZE_STRING);
        $password = $data['password']; // Get user password

        // Prepare and bind SQL for user login
        $stmt = $conn->prepare("SELECT * FROM users WHERE username = ? AND user_type = 'user'");
        $stmt->bind_param("s", $username);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($result->num_rows == 1) {
            $row = $result->fetch_assoc();
            if ($password === $row['password']) {
                $_SESSION['username'] = $row['username'];

                // Create session token for user
                $session_token = bin2hex(random_bytes(32));
                $user_id = $row['id'];
                $expires_at = date('Y-m-d H:i:s', strtotime('+1 hour')); // Session expiration time
                $stmt_session = $conn->prepare("INSERT INTO sessions (user_id, username, user_role, session_token, expires_at) VALUES (?, ?, 'user', ?, ?)");
                $stmt_session->bind_param("isss", $user_id, $username, $session_token, $expires_at);
                $stmt_session->execute();

                // Return a JSON response
                echo json_encode([
                    "success" => true,
                    "session_token" => $session_token
                ]);
                exit();
            } else {
                echo json_encode(["success" => false, "message" => "Invalid password!"]);
            }
        } else {
            echo json_encode(["success" => false, "message" => "Username not found!"]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "Please fill in all fields."]);
    }
}

$conn->close();
?>
