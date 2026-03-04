<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VIT Venue Booking</title>
    <link rel="stylesheet" href="Login.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"> <!-- Font Awesome for icons -->
</head>
<body>
    <div class="container">
        <div class="contents">
            <?php if (isset($message)) { ?>
                <div style="color: rgb(253, 138, 138); text-align: center; font-size: 20px; margin-bottom: 10px;">
                    <?= $message; ?>
                </div>
            <?php } ?>
            <div><h2>Login As</h2></div>
            <div class="userSwitch">
                <div><a href="#user">User</a></div>
                <div style="border-left: 2px solid white;"><a href="#admin">Admin</a></div>
            </div>
            <div>
                <form id="loginForm" action="Login.php" method="POST" autocomplete="on">
                    <div id="user">
                        <label for="username">Username</label>
                        <div class="input-container">
                            <i class="fas fa-user icon"></i>
                            <input type="text" id="username" name="username" placeholder="Enter your registered username" required>
                        </div>
        
                        <label for="password">Password</label>
                        <div class="input-container">
                            <i class="fas fa-lock icon" id="togglePassword"></i>
                            <input type="password" id="password" name="password" placeholder="Enter your password" required>
                        </div>
                        <p class="forgotpassword">Forgot password? <span><b>Reset Password!</b></span></p>
                        <div class="bp">
                            <button type="submit" id="submitBtn">Get Started</button>
            
                            <p class="createaccount">Don't have an account? <span onclick="window.location.href='Signup.html';"><b>Create an account!</b></span></p>
                        </div>
                    </div>
                </form>
            </div>
            <div>
                <form id="loginForm" action="Login.php" method="POST" autocomplete="on">
                    <div id="admin">
                        <label for="adminID">Admin ID</label>
                        <div class="input-container">
                            <i class="fas fa-user icon"></i>
                            <input type="text" id="adminID" name="adminID" placeholder="Enter admin ID" required>
                        </div>
        
                        <label for="password">Password</label>
                        <div class="input-container">
                            <i class="fas fa-lock icon" id="toggleAdminPassword"></i>
                            <input type="password" id="adminPassword" name="adminPassword" placeholder="Enter password" required>
                        </div>
                        <p class="forgotpassword">Forgot password? <span><b>Reset Password!</b></span></p>
                        <div class="bp">
                            <button type="submit" id="submitBtn">Login</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div>
    <img src="websitelogo.png" alt="VIT-Venue-Booking" onclick="window.location.href='index.html';">
    <a href="#" id="backButton" class="back-button">Back</a>
    <script src="Login.js"></script>
</body>
</html>
