<?php
require "../config.php";

$data = json_decode(file_get_contents("php://input"), true);
$id = $data["id"] ?? ($_GET["id"] ?? null);

if (!$id) {
    jsonResponse(false, ["message" => "User ID required"]);
}

$stmt = $conn->prepare("DELETE FROM users WHERE id=?");
$stmt->bind_param("i", $id);
$stmt->execute();

jsonResponse(true, ["message" => "User deleted"]);
