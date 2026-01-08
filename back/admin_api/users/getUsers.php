<?php
require "../config.php";

$sql = "
    SELECT 
        id,
        username,
        email,
        role,
        created_at,
        avatar
    FROM users
    ORDER BY id DESC
";

$res = $conn->query($sql);

$users = [];

while ($row = $res->fetch_assoc()) {
    $users[] = $row;
}

jsonResponse(true, ["users" => $users]);
?>