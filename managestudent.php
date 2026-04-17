<?php
include 'database.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $id = $_POST['id'];

    if (isset($_POST['update'])) {
        $name = $_POST['name'];
        $address = $_POST['address'];
        $parent_name = $_POST['parent_name'];
        $class = $_POST['class'];
        $mobile = $_POST['mobile'];

        $sql = "UPDATE stu_profile SET name = ?, address = ?, parent_name = ?, class = ?, mobile = ? WHERE id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("sssssi", $name, $address, $parent_name, $class, $mobile, $id);

        if ($stmt->execute()) {
            echo "<script>alert('Student Profile Updated Successfully !')</script>";
            echo "<script>window.open('managestudent.html','_self')</script>";
        } else {
            echo "<script>alert('Sorry, Something Went Wrong !')</script>";
            echo "<script>window.open('managestudent.html','_self')</script>";        
        }

        $stmt->close();
    } elseif (isset($_POST['delete'])) {
        $sql = "DELETE FROM stu_profile WHERE id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("i", $id);

        if ($stmt->execute()) {
            echo "<script>alert('Student Profile Deleted Successfully !')</script>";
            echo "<script>window.open('managestudent.html','_self')</script>";        } else {
                echo "<script>alert('Sorry Something Went Wrong !')</script>";
                echo "<script>window.open('managestudent.html','_self')</script>";
        }

        $stmt->close();
    }

    $conn->close();
}
?>
