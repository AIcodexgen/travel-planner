<?php
/*
 * index.php
 * Main entry point.
 * Fetches the list of cities from the database to populate the dropdown.
 */

include 'config.php';

// Initialize cities array
$cities = [];

// Fetch unique cities for the dropdown
$sql = "SELECT DISTINCT city_name FROM transport ORDER BY city_name ASC";
$result = $conn->query($sql);

if ($result) {
    while($row = $result->fetch_assoc()) {
        $cities[] = $row['city_name'];
    }
} else {
    // If table doesn't exist or connection issues, we handle it gracefully in UI
    $error_msg = "Could not fetch cities. Please ensure database is imported.";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Travel Planner - Transport Guide</title>
    <link rel="stylesheet" href="assets/style.css">
</head>
<body>

    <div class="container">
        <!-- Header Section -->
        <header>
            <h1>Transport Information</h1>
            <p>Compare fares and pass costs across major cities</p>
        </header>

        <!-- Search Controls -->
        <div class="controls">
            <form id="transportForm">
                <div class="form-group">
                    <label for="citySelect">Select Destination</label>
                    <select id="citySelect" name="city" required>
                        <option value="" disabled selected>-- Choose a City --</option>
                        <?php
                        if (!empty($cities)) {
                            foreach($cities as $city) {
                                echo '<option value="' . htmlspecialchars($city) . '">' . htmlspecialchars($city) . '</option>';
                            }
                        }
                        ?>
                    </select>
                </div>
                <button type="submit" class="btn">View Transport Options</button>
            </form>
        </div>

        <?php if (isset($error_msg)): ?>
            <div class="error" style="margin-bottom: 20px;">
                <?php echo $error_msg; ?>
            </div>
        <?php endif; ?>

        <!-- Results Display Area -->
        <div id="resultsArea" class="results-grid">
            <div class="placeholder-text">
                Please select a city above to view transport details.
            </div>
        </div>
    </div>

    <!-- Frontend Script -->
    <script>
        document.getElementById('transportForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const citySelect = document.getElementById('citySelect');
            const city = citySelect.value;
            const resultsArea = document.getElementById('resultsArea');

            if (!city) {
                alert("Please select a city first.");
                return;
            }

            // Show Loading State
            resultsArea.innerHTML = '<div class="loading">Fetching data for ' + city + '...</div>';

            // Fetch Data via AJAX
            fetch('fetch_transport.php?city=' + encodeURIComponent(city))
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.json();
                })
                .then(data => {
                    resultsArea.innerHTML = ''; // Clear loading

                    if (data.length === 0) {
                        resultsArea.innerHTML = '<div class="no-data">No transport data available for ' + city + '</div>';
                        return;
                    }

                    // Render Cards
                    data.forEach(item => {
                        const card = document.createElement('div');
                        card.className = 'transport-card';
                        
                        // Handle Monthly Pass display
                        const monthlyPass = parseFloat(item.monthly_pass);
                        const passDisplay = monthlyPass > 0 ? monthlyPass : 'N/A';
                        
                        // Determine card class for color based on mode
                        const modeClass = item.transport_mode.toLowerCase().split(' ')[0]; // simple class extraction

                        card.innerHTML = `
                            <div class="card-header ${modeClass}">
                                <span>${item.transport_mode}</span>
                            </div>
                            <div class="card-body">
                                <div class="fare-row">
                                    <span>Min Fare</span>
                                    <strong>${item.min_fare}</strong>
                                </div>
                                <div class="fare-row">
                                    <span>Max Fare</span>
                                    <strong>${item.max_fare}</strong>
                                </div>
                                <div class="fare-row">
                                    <span>Monthly Pass</span>
                                    <strong>${passDisplay}</strong>
                                </div>
                            </div>
                        `;
                        resultsArea.appendChild(card);
                    });
                })
                .catch(error => {
                    console.error('Error:', error);
                    resultsArea.innerHTML = '<div class="error">Error connecting to server. Please check config.php and database.</div>';
                });
        });
    </script>
</body>
</html>