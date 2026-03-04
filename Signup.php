<?php
// Database connection details
$servername = "localhost";
$dbUsername = "root";
$dbPassword = ""; // Replace with your actual database password
$dbname = "vit-ap venue booking system"; // Replace with your actual database name

// Create connection
$conn = new mysqli($servername, $dbUsername, $dbPassword, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Initialize variables for message and color
$messageAccount = '';
$messageUsername = '';
$messageColor = '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Sanitize and validate input data
    $firstName = filter_var($_POST['firstName'], FILTER_SANITIZE_STRING);
    $lastName = filter_var($_POST['lastName'], FILTER_SANITIZE_STRING);
    $username = filter_var($_POST['username'], FILTER_SANITIZE_STRING);
    $phone = filter_var($_POST['phone'], FILTER_SANITIZE_STRING);
    $email = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
    $password =$_POST['password'];

    // Check if the username already exists
    $checkUserQuery = "SELECT * FROM users WHERE username = ?";
    $stmtCheck = $conn->prepare($checkUserQuery);
    $stmtCheck->bind_param("s", $username);
    $stmtCheck->execute();
    $result = $stmtCheck->get_result();

    if ($result->num_rows > 0) {
        // Username exists, return error message
        $messageUsername = "Username already exists. Create a new one!";
        $messageColor = "rgb(187, 14, 14)";
    } else {
        // Insert data into the database using prepared statements
        $stmt = $conn->prepare("INSERT INTO users (first_name, last_name, username, phone, email, password, user_type) VALUES (?, ?, ?, ?, ?, ?, 'user')");
        $stmt->bind_param("ssssss", $firstName, $lastName, $username, $phone, $email, $password);

        // Execute the query
        if ($stmt->execute()) {
            $messageAccount = "Account created successfully!";
            $messageColor = "lightgreen";
             // Redirect to login after successful signup
            exit();
        } else {
            $messageUsername = "Error: " . $stmt->error;
            $messageColor = "rgb(187, 14, 14)";
        }

        $stmt->close();
    }

    $stmtCheck->close();
}

// Close the database connection
$conn->close();

// Re-display the form with the message
include('SignupForm.php'); // Assuming your signup form HTML is in "SignupForm.php"
?>
