<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Retrieve Enquiries</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css" integrity="sha512-Kc323vGBEqzTmouAECnVceyQqyqdsSiqLQISBL29aUW4U/M7pSPA/gEUZQqv1cwx4OnYxTxve5UMg5GT6L4JJg==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="stylesheet" href="viewenquiry.css">
</head>
<body>
    <div class="container">
        <!-- Side Panel -->
        <div class="side-panel">
            <h2>Admin Panel</h2>
            <ul class="nav-tabs">
                <li><a href="adminpanel.html">Add Student Profile</a></li>
                <li><a href="managestudent.html">Manage Student Profile</a></li>
                <li><a href="viewenquiry.html">View Entered Enquiries</a></li>
            </ul>
            <div class="logout">
                <a href="index.html" class="logout-btn">Logout</a>
            </div>
        </div>

        <!-- Main Content -->
        <div class="main-content">
            <h1>Enquiries</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Student Name</th>
                        <th>Age</th>
                        <th>DOB</th>
                        <th>Class</th>
                        <th>Parent Name</th>
                        <th>Contact</th>
                        <th>Email</th>
                        <th>Meeting Time</th>
                        <th>Submitted On</th>
                    </tr>
                </thead>
                <tbody>
                    <?php include 'viewenquiry.php'; ?>
                </tbody>
            </table>
        </div>
    </div>
</body>
</html>
