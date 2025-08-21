<?php
// Database credentials
$host = 'localhost';
$dbname = 'advertising_db';
$username = 'root'; // XAMPP/WAMP default
$password = '';     // Leave blank unless you've set a MySQL root password

// Create connection
$conn = new mysqli($host, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

// Collect and sanitize POST data
$name = $_POST['name'] ?? '';
$email = $_POST['email'] ?? '';
$phone = $_POST['phone'] ?? '';
$service = $_POST['service'] ?? '';
$message = $_POST['message'] ?? '';

// Prepare SQL statement
$stmt = $conn->prepare("INSERT INTO contact_submissions(name, email, phone, service, message) VALUES (?, ?, ?, ?, ?)");

// Bind parameters
$stmt->bind_param("sssss", 
  $name, $email, $phone, $service, $message
);

// Execute and check result
if ($stmt->execute()) {
  echo "<script>alert('submitted successful! Thank you, $name.'); window.location.href='index.html';</script>";
} else {
  echo "Error: " . $stmt->error;
}

// Close connection
$stmt->close();
$conn->close();
?>
