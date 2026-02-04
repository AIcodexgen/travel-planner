<?php
/*
 * fetch_transport.php
 * Handles AJAX requests to fetch transport details for a specific city.
 * Returns JSON data.
 */

include 'config.php';

// Set header to return JSON
header('Content-Type: application/json');

// Check if city parameter is set
if (isset($_GET['city']) && !empty($_GET['city'])) {
    // Sanitize input
    $city = $conn->real_escape_string($_GET['city']);

    // Prepare SQL query
    $sql = "SELECT * FROM transport WHERE city_name = '$city'";
    $result = $conn->query($sql);

    $data = array();

    if ($result) {
        if ($result->num_rows > 0) {
            // Fetch all rows
            while($row = $result->fetch_assoc()) {
                $data[] = $row;
            }
        }
        // Output data as JSON (empty array if no rows, populated array if rows exist)
        echo json_encode($data);
    } else {
        // SQL Error
        http_response_code(500);
        echo json_encode(["error" => "Database query failed"]);
    }
} else {
    // Invalid request
    echo json_encode([]);
}

// Close connection
$conn->close();
?>