<?php
include 'database.php';

// Collect form data
$name = $_POST['name'];
$address = $_POST['address'];
$parent_name = $_POST['parent_name'];
$class = $_POST['class'];
$mobile = $_POST['mobile'];
$user = $_POST['username'];
$pass = $_POST['password'];

// Prepare SQL query
$sql = "INSERT INTO stu_profile (name, address, parent_name, class, mobile, username, password) 
        VALUES ('$name', '$address', '$parent_name', '$class', '$mobile', '$user', '$pass')";

if ($conn->query($sql) === TRUE) {
    echo "<script>alert('Student Added Successfully !')</script>";
    echo "<script>window.open('adminpanel.html','_self')</script>";
} else {
    if ($conn->errno === 1062) {
        echo "<script>alert('User Already Exist !')</script>";
        echo "<script>window.open('adminpanel.html','_self')</script>";
    } else {
        echo "<script>alert('Sorry Something Went Wrong !')</script>";
        echo "<script>window.open('adminpanel.html','_self')</script>";
    }
}

// Close connection
$conn->close();
?>
