<?php
$host = 'localhost';
$username = 'root';
$password = '';
$database = 'genius';

$conn = new mysqli($host, $username, $password, $database);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Handling Signup
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['txt'], $_POST['email'], $_POST['pswd'])) {
        $username = $conn->real_escape_string($_POST['txt']);
        $email = $conn->real_escape_string($_POST['email']);
        $password = password_hash($_POST['pswd'], PASSWORD_BCRYPT);

        // Check if the email already exists
        $checkQuery = "SELECT * FROM users WHERE email = '$email'";
        $result = $conn->query($checkQuery);

        if ($result->num_rows > 0) {
            echo "<script>
                    alert('Email already exists! Please try logging in.');
                    window.location.href = 'login3.html#chk'; // Redirect to login section
                  </script>";
        } else {
            // Insert the user into the database
            $insertQuery = "INSERT INTO users (username, email, password) VALUES ('$username', '$email', '$password')";

            if ($conn->query($insertQuery) === TRUE) {
                echo "<script>
                        alert('Registration successful! Please log in.');
                        window.location.href = 'login3.html#chk'; // Redirect to login section
                      </script>";
            } else {
                echo "<script>
                        alert('Error: Unable to register. Please try again later.');
                        window.location.href = 'login3.html'; // Redirect back to signup
                      </script>";
            }
        }
    }
}

$conn->close();
?>