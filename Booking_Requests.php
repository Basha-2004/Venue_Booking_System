<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Venues</title>
    <link rel="stylesheet" href="Booking_Requests.css">
</head>
<body>
    <div class="page-content">
        <div id="bookingRequests" class="bookingRequests">
            <h3>Booking Requests</h3>
            <?php
                // Database connection
                $servername = "localhost";
                $username = "root";
                $password = "";
                $dbname = "vit-ap venue booking system";

                $conn = new mysqli($servername, $username, $password, $dbname);

                if ($conn->connect_error) {
                    die("Connection failed: " . $conn->connect_error);
                }

                // Query to fetch pending booking requests
                $sql = "
                    SELECT 
                        b.booking_id, 
                        b.event_name, 
                        b.start_time, 
                        b.end_time, 
                        b.username, 
                        b.purpose, 
                        b.additional_requirements, 
                        v.venue_name, 
                        v.location 
                    FROM 
                        bookings b 
                    JOIN 
                        venues v 
                    ON 
                        b.venue_id = v.venue_id 
                    WHERE 
                        b.booking_status = 'pending'
                ";
                $booking_requests_result = $conn->query($sql);
                $conn->close(); // Move close connection here to avoid closing before checking results
            ?>

            <table>
                <thead>
                    <tr>
                        <th>Booking ID</th>
                        <th>User</th>
                        <th>Venue</th>
                        <th>Location</th>
                        <th>Event Name</th>
                        <th>Start Time</th>
                        <th>End Time</th>
                        <th>Purpose</th>
                        <th>Additional Requirements</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <?php
                        if ($booking_requests_result === false) {
                            echo "Error: " . $conn->error;
                        } else {
                            if ($booking_requests_result->num_rows > 0):
                                while ($booking = $booking_requests_result->fetch_assoc()):
                    ?>
                                    <tr id="booking_<?php echo $booking['booking_id']; ?>">
                                        <td><?php echo htmlspecialchars($booking['booking_id']); ?></td>
                                        <td><?php echo htmlspecialchars($booking['username']); ?></td>
                                        <td><?php echo htmlspecialchars($booking['venue_name']); ?></td>
                                        <td><?php echo htmlspecialchars($booking['location']); ?></td>
                                        <td><?php echo htmlspecialchars($booking['event_name']); ?></td>
                                        <td><?php echo htmlspecialchars($booking['start_time']); ?></td>
                                        <td><?php echo htmlspecialchars($booking['end_time']); ?></td>
                                        <td><?php echo htmlspecialchars($booking['purpose']); ?></td>
                                        <td><?php echo !empty($booking['additional_requirements']) ? htmlspecialchars($booking['additional_requirements']) : '-'; ?></td>
                                        <td>
                                            <div style="display:flex;">
                                                <a href="javascript:void(0);" onclick="acceptBooking(<?php echo $booking['booking_id']; ?>)" id="accept">Accept</a>
                                                <a href="javascript:void(0);" onclick="showRejectionModal(<?php echo $booking['booking_id']; ?>)" id="reject">Reject</a>
                                            </div>
                                        </td>
                                    </tr>
                    <?php
                                endwhile;
                            else:
                    ?>
                                <!-- Move this message outside the table -->
                                <tr>
                                    <td colspan="10" style="text-align:center;">No pending booking requests found.</td>
                                </tr>
                    <?php
                            endif;
                        }
                    ?>
                </tbody>
            </table>
        </div>
        
        <div class="overlay" onclick="hideAllPopups()"></div>
        <div class="popup" id="acceptPopup">
            <div class="checkmark">✔</div>
            <p>Booking Accepted!</p>
        </div>

        <div class="rejection-container" style="display: none;">
            <h3>Enter Rejection Reason:</h3>
            <form onsubmit="rejectBooking(event)">
                <input type="hidden" id="rejectBookingId">
                <textarea id="rejectionReason" required></textarea>
                <button type="submit">Reject Booking</button>
            </form>
        </div>
    </div>

    <script>
        function acceptBooking(booking_id) {
            fetch("Accept&Reject.php", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: "booking_id=" + booking_id + "&action=accept"
            })
            .then(response => response.text())
            .then(data => {
                if (data.trim() === "Booking accepted.") {
                    showPopup('acceptPopup');
                    document.getElementById("booking_" + booking_id).remove();
                } else {
                    alert("Error: " + data);
                }
            })
            .catch(error => console.error("Error:", error));
        }

        function showRejectionModal(booking_id) {
            document.querySelector(".overlay").style.display = "block";
            document.querySelector(".rejection-container").style.display = "block";
            document.querySelector("#rejectBookingId").value = booking_id;
        }

        function hideRejectionModal() {
            document.querySelector(".overlay").style.display = "none";
            document.querySelector(".rejection-container").style.display = "none";
        }

        function rejectBooking(event) {
            event.preventDefault();
            const booking_id = document.querySelector("#rejectBookingId").value;
            const reason = document.querySelector("#rejectionReason").value;

            if (reason.trim().split(" ").length < 3) {
                alert("Rejection reason must be at least three words.");
                return;
            }

            fetch("Accept&Reject.php", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: "booking_id=" + booking_id + "&reason=" + encodeURIComponent(reason) + "&action=reject"
            })
            .then(response => response.text())
            .then(data => {
                if (data.trim() === "Booking rejected with reason.") {
                    // Redirect to the same page
                    window.location.reload();  // This reloads the page, reflecting the rejection
                } else {
                    alert("Error: " + data);
                }
            })
            .catch(error => console.error("Error:", error));
        }

        function showPopup(popupId) {
            const popup = document.getElementById(popupId);
            const overlay = document.querySelector(".overlay");
            overlay.style.display = "block";
            popup.style.display = "block";

            setTimeout(() => {
                hideAllPopups();
            }, 5000);
        }

        function hideAllPopups() {
            document.querySelector(".overlay").style.display = "none";
            document.querySelectorAll(".popup").forEach(popup => popup.style.display = "none");
            hideRejectionModal(); // also hide the rejection modal if it's open
        }

        document.querySelector(".overlay").addEventListener("click", hideAllPopups);
    </script>
</body>
</html>
