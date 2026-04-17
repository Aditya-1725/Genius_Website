<?php
include 'database.php';

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $student_name = $_POST['student_name'];
    $age = $_POST['age'];
    $dob = $_POST['dob'];
    $class = $_POST['class'];
    $parent_name = $_POST['parent_name'];
    $contact = $_POST['contact'];
    $email = $_POST['email'];
    $time = $_POST['time'];

    $sql = "INSERT INTO enquiry (student_name, age, dob, class, parent_name, contact, email, meeting_time) 
            VALUES ('$student_name', '$age', '$dob', '$class', '$parent_name', '$contact', '$email', '$time')";

    if ($conn->query($sql) === TRUE) {
        echo "<script>alert('Enquiry Sent Successfully !')</script>";
        echo "<script>window.open('home.html','_self')</script>";
    } else {
        echo "<script>alert('Sorry, Something Went Wrong')</script>";
        echo "<script>window.open('enquiry.html','_self')</script>";
    }

    $conn->close();
}
?>
