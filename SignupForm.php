<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Create Account</title>
    <link rel="stylesheet" href="Signup.css">
</head>
<body>
    <img src="websitelogo.png" alt="VIT-Venue-Booking">
    <div class="container">
    <form id="createAccountForm" action="Signup.php" method="POST" autocomplete="on">
            <?php if (isset($messageAccount)) { ?>
                <div style="color: <?= $messageColor; ?>; font-size: 20px; text-align: center; margin-bottom: 10px;">
                    <?= $messageAccount; ?>
                </div>
            <?php } ?>
            <h2>Create Your Account</h2>
            <div>
                <div class="name">
                    <div style="margin-right: 10px;">
                        <label for="firstName">First Name</label>
                        <input type="text" id="firstName" name="firstName" placeholder="Enter First Name" required>
                    </div>
                    <div style="margin-left: 10px;">
                        <label for="lastName">Last Name</label>
                        <input type="text" id="lastName" name="lastName" placeholder="Enter Last Name" required>
                    </div>
                </div>
                <div class="other">
                    <label for="username">Username</label>
                    <div class="input-container">
                        <i class="fas fa-user"></i>
                        <input type="text" id="username" name="username" placeholder="Create Username (e.g. registration ID)" required>
                    </div>
                    <?php if (isset($messageUsername)) { ?>
                        <div style="color: <?= $messageColor; ?>; font-size: 13px; text-align: left; margin: 0px 0px 10px 10px;">
                            <?= $messageUsername; ?>
                        </div>
                    <?php } ?>

                    <label for="phone">Phone Number</label>
                    <div class="input-container">
                        <i class="fas fa-phone"></i>
                        <input type="tel" id="phone" name="phone" placeholder="Enter Phone Number" pattern="[0-9]{10}" required>
                    </div>
    
                    <label for="email">Email</label>
                    <div class="input-container">
                        <i class="fas fa-envelope"></i>
                        <input type="email" id="email" name="email" placeholder="Enter Your Email (e.g. college mail ID)" required>
                    </div>

                    <label for="password">Password</label>
                    <div class="input-container">
                        <i class="fas fa-lock" id="togglePassword"></i>
                        <input type="password" id="password" name="password" placeholder="Create Password" required>
                    </div>
    
                    <label for="confirmPassword">Confirm Password</label>
                    <div class="input-container">
                        <i class="fas fa-lock" id="toggleConfirmPassword"></i>
                        <input type="password" id="confirmPassword" name="confirmPassword" placeholder="Confirm Password" required>
                    </div>
    
                    <div style="color: rgb(253, 27, 27); margin-left: 10px; font-size: 13px;" id="errorMessage"></div>
                </div>
                <div class="bp">
                    <button type="submit" id="submitBtn">Create Account</button>
    
                    <p>Already have an account? <span onclick="window.location.href='Login.html';"><b>Login!</b></span></p>
                </div>
            </div>
        </form>
    </div>
    <script src="Signup.js"></script>
</body>
</html>


        