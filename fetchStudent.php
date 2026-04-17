<?php
include 'database.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['fetch'])) {
    $username = $_POST['username'];
    $password = $_POST['password'];

    $sql = "SELECT * FROM stu_profile WHERE username = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {
        $student = $result->fetch_assoc();

        if ($student['password'] === $password) {
            ?>
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Update Student Profile</title>
                <link rel="stylesheet" href="adminpanel.css">
                <link rel="stylesheet" href="manageStudent.css">
                <script>
                    function confirmDelete() {
                        return confirm("Are you sure you want to delete this profile?");
                    }
                </script>
            </head>
            <body>
                <div class="container">
                    <div class="side-panel">
                        <h2>Admin Panel</h2>
                        <ul class="nav-tabs">
                            <li><a href="adminpanel.html">Add Student Profile</a></li>
                            <li><a href="managestudent.html">Manage Student Profile</a></li>
                            <li><a href="#view-enquiries">View Entered Enquiries</a></li>
                        </ul>
                        <div class="logout">
                            <a href="index.html" class="logout-btn">Logout</a>
                        </div>
                    </div>

                    <div class="main-content">
                        <div class="form-container">
                            <h1>Update Student Profile</h1>
                            <form action="managestudent.php" method="post">
                                <input type="hidden" name="id" value="<?php echo $student['id']; ?>">

                                <label for="name">Student Name:</label>
                                <input type="text" id="name" name="name" value="<?php echo $student['name']; ?>" required>

                                <label for="address">Address:</label>
                                <textarea id="address" name="address" rows="4" required><?php echo $student['address']; ?></textarea>

                                <label for="parent_name">Parent Name:</label>
                                <input type="text" id="parent_name" name="parent_name" value="<?php echo $student['parent_name']; ?>" required>

                                <label for="class">Class:</label>
                                <input type="text" id="class" name="class" value="<?php echo $student['class']; ?>" required>

                                <label for="mobile">Mobile Number:</label>
                                <input type="text" id="mobile" name="mobile" value="<?php echo $student['mobile']; ?>" required>

                                <button type="submit" name="update">Update Profile</button>
                                <button type="submit" name="delete" class="delete-btn" onclick="return confirmDelete()">Delete Profile</button>
                            </form>
                        </div>
                    </div>
                </div>
            </body>
            </html>
            <?php
        } else {
            echo "Incorrect password.";
        }
    } else {
        echo "Student not found.";
    }

    $stmt->close();
    $conn->close();
}
?>
