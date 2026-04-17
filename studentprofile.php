<?php
session_start();

if (!isset($_SESSION['username'])) {
    header("Location: login.html");
    exit();
}

include 'database.php';

$sql = "SELECT * FROM stu_profile WHERE username = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $_SESSION['username']);
$stmt->execute();
$result = $stmt->get_result();
$student = $result->fetch_assoc();
$stmt->close();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Profile</title>
    <link rel="stylesheet" href="studentprofile.css"> 
</head>
<body>
        
    <!-- Main Content -->
    <h1>Student Profile</h1>
    <div class="content">
        <?php if ($student): ?>
            <form action="update_profile.php" method="post">
                <div class="form-group">
                    <label for="name">Name</label>
                    <input type="text" id="name" name="name" value="<?php echo htmlspecialchars($student['name']); ?>" disabled>
                </div>
                <div class="form-group">
                    <label for="address">Address</label>
                    <input type="text" id="address" name="address" value="<?php echo htmlspecialchars($student['address']); ?>" disabled>
                </div>
                <div class="form-group">
                    <label for="parent_name">Parent's Name</label>
                    <input type="text" id="parent_name" name="parent_name" value="<?php echo htmlspecialchars($student['parent_name']); ?>" disabled>
                </div>
                <div class="form-group">
                    <label for="class">Class</label>
                    <input type="text" id="class" name="class" value="<?php echo htmlspecialchars($student['class']); ?>" disabled>
                </div>
                <div class="form-group">
                    <label for="mobile">Mobile</label>
                    <input type="text" id="mobile" name="mobile" value="<?php echo htmlspecialchars($student['mobile']); ?>" disabled>
                </div>
                <div class="form-group">
                    <label for="username">Username</label>
                    <input type="text" id="username" name="username" value="<?php echo htmlspecialchars($student['username']); ?>" disabled>
                </div>
                <div class="form-group">
                    <label for="created_at">Password</label>
                    <input type="text" id="created_at" name="created_at" value="<?php echo htmlspecialchars($student['password']); ?>" disabled>
                </div>
            </form>
        <?php else: ?>
            <p>No student details found.</p>
        <?php endif; ?>
    </div>

    <!-- Footer -->
    <footer>
        <p>&copy; 2024 Genius Classes. All Rights Reserved.</p>
    </footer>
</body>
</html>

<?php
$conn->close();
?>
