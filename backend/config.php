<?php
/*
 * Database Configuration
 * Update these credentials to match your local MySQL server (XAMPP/WAMP)
 */

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "travel_planner";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    // Return a 500 error if database connection fails
    http_response_code(500);
    die("Connection failed: " . $conn->connect_error);
}
?>