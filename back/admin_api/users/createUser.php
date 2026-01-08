<?php
require "../config.php";

$data = json_decode(file_get_contents("php://input"), true);

$username = $data["username"] ?? null;
$password = $data["password"] ?? null;
$email    = $data["email"] ?? null;
$role     = $data["role"] ?? "user";

if (!$username || !$password) {
    jsonResponse(false, ["message" => "Username and password required"]);
}


$check = $conn->prepare("SELECT id FROM users WHERE username=?");
$check->bind_param("s", $username);
$check->execute();

if ($check->get_result()->num_rows > 0) {
    jsonResponse(false, ["message" => "Username already exists"]);
}

$stmt = $conn->prepare("
    INSERT INTO users (username, password, email, role)
    VALUES (?, ?, ?, ?)
");
$stmt->bind_param("ssss", $username, $password, $email, $role);
$stmt->execute();

jsonResponse(true, ["message" => "User created"]);
