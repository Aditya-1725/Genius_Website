<?php
session_start();
include 'database.php';

if (isset($_POST['submit'])) {
    $username = $_POST['username'];
    $password = $_POST['password'];

    // Sanitize the inputs to prevent SQL Injection
    $username = $conn->real_escape_string($username);
    $password = $conn->real_escape_string($password);

    // SQL query to check if the user exists
    $sql = "SELECT * FROM stu_profile WHERE username = '$username' AND password = '$password'";
    $result = $conn->query($sql);

    // If a matching user is found
    if ($result->num_rows > 0) {
        $_SESSION['username'] = $username;

        // Optional: If the user selected 'Remember Me'
        if (isset($_POST['remember_me']) && $_POST['remember_me'] == 1) {
            setcookie('username', $username, time() + (86400 * 30), "/"); // 30 days
        }

        // Redirect to a protected page (like a dashboard)
        header("Location: homeloged.html"); // Change to the page you want to redirect to
        exit();
    } else {
        // If no user is found, show an error message
        echo "<script>alert('Invalid Username or Password')</script>";
        echo "<script>window.open('login.html','_self')</script>";
    }

    // Close the connection
    $conn->close();
}
?>
