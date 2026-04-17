<?php
include 'database.php';

$deleteOldEntries = "DELETE FROM enquiry WHERE created_at < NOW() - INTERVAL 7 DAY";
$conn->query($deleteOldEntries);

$sql = "SELECT * FROM enquiry ORDER BY created_at DESC";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        echo "<tr>
                <td>{$row['id']}</td>
                <td>{$row['student_name']}</td>
                <td>{$row['age']}</td>
                <td>{$row['dob']}</td>
                <td>{$row['class']}</td>
                <td>{$row['parent_name']}</td>
                <td>{$row['contact']}</td>
                <td>{$row['email']}</td>
                <td>{$row['meeting_time']}</td>
                <td>{$row['created_at']}</td>
              </tr>";
    }
} else {
    echo "<tr><td colspan='10'>No enquiries found.</td></tr>";
}

$conn->close();
?>
