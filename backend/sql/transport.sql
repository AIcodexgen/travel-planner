-- Database Creation
CREATE DATABASE IF NOT EXISTS travel_planner;
USE travel_planner;

-- Table Creation
CREATE TABLE IF NOT EXISTS transport (
    id INT AUTO_INCREMENT PRIMARY KEY,
    city_name VARCHAR(100) NOT NULL,
    transport_mode VARCHAR(50) NOT NULL,
    min_fare DECIMAL(10, 2) NOT NULL,
    max_fare DECIMAL(10, 2) NOT NULL,
    monthly_pass DECIMAL(10, 2) DEFAULT 0.00
);

-- Insert Sample Data
INSERT INTO transport (city_name, transport_mode, min_fare, max_fare, monthly_pass) VALUES 
('Tokyo', 'Metro', 170.00, 320.00, 17300.00),
('Tokyo', 'Bus', 210.00, 210.00, 9200.00),
('Tokyo', 'Taxi', 500.00, 5000.00, 0.00),
('Rome', 'Metro', 1.50, 1.50, 35.00),
('Rome', 'Bus', 1.50, 1.50, 35.00),
('Rome', 'Taxi', 10.00, 50.00, 0.00),
('Sydney', 'Metro', 3.79, 7.65, 200.00),
('Sydney', 'Bus', 2.24, 4.80, 160.00),
('Sydney', 'Ferry', 6.43, 8.04, 250.00),
('Paris', 'Metro', 2.10, 2.10, 84.10),
('Paris', 'Bus', 2.10, 2.10, 84.10),
('Paris', 'Tram', 2.10, 2.10, 84.10),
('Delhi', 'Metro', 10.00, 60.00, 1200.00),
('Delhi', 'Bus', 5.00, 25.00, 800.00),
('Delhi', 'Auto', 25.00, 200.00, 0.00),
('Mumbai', 'Train', 5.00, 35.00, 600.00),
('Mumbai', 'Bus', 5.00, 20.00, 750.00),
('Mumbai', 'Auto', 23.00, 300.00, 0.00),
('Varanasi', 'Auto', 20.00, 150.00, 0.00),
('Varanasi', 'Bus', 10.00, 30.00, 500.00),
('Jaipur', 'Metro', 6.00, 18.00, 600.00),
('Jaipur', 'Bus', 10.00, 35.00, 800.00),
('Jaipur', 'Auto', 30.00, 200.00, 0.00),
('Manali', 'Bus', 20.00, 100.00, 0.00),
('Manali', 'Taxi', 200.00, 1500.00, 0.00),
('Kerala', 'Metro', 10.00, 60.00, 1000.00),
('Kerala', 'Bus', 10.00, 50.00, 600.00),
('Kerala', 'Auto', 30.00, 250.00, 0.00),
('Goa', 'Bus', 10.00, 40.00, 0.00),
('Goa', 'Taxi', 300.00, 2000.00, 0.00),
('Goa', 'Auto', 100.00, 800.00, 0.00),
('London', 'Metro', 2.70, 6.70, 160.00),
('London', 'Bus', 1.75, 1.75, 94.90),
('London', 'Train', 3.50, 12.00, 200.00),
('Berlin', 'Metro', 2.20, 3.20, 86.00),
('Berlin', 'Bus', 2.20, 3.20, 86.00),
('Berlin', 'Tram', 2.20, 3.20, 86.00),
('Madrid', 'Metro', 1.50, 2.00, 54.60),
('Madrid', 'Bus', 1.50, 1.50, 54.60),
('Santorini', 'Bus', 1.80, 2.50, 0.00),
('Santorini', 'Taxi', 15.00, 40.00, 0.00),
('Bali', 'Bus', 4400.00, 4400.00, 0.00),
('Bali', 'Taxi', 50000.00, 300000.00, 0.00),
('Amsterdam', 'Metro', 1.08, 3.20, 85.00),
('Amsterdam', 'Tram', 1.08, 3.20, 85.00),
('Amsterdam', 'Ferry', 0.00, 0.00, 0.00);
