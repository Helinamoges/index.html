<?php
include 'db.php';

$receiver = $_GET['receiver']; // e.g., "Department Y"

$result = $conn->query("SELECT * FROM messages WHERE receiver='$receiver' ORDER BY sent_at DESC");

$messages = [];
while($row = $result->fetch_assoc()) {
    $messages[] = $row;
}

echo json_encode($messages);
?>
