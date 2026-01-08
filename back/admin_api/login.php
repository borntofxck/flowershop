<?php
require "config.php";

$data = json_decode(file_get_contents("php://input"), true);

$username = $data['username'] ?? null;
$password = $data['password'] ?? null;

if (!$username || !$password) {
    jsonResponse(false, ["message" => "Заполните все поля"]);
}

$sql = "SELECT id, username, password, role, avatar FROM users WHERE username=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    jsonResponse(false, ["message" => "Неверный логин или пароль"]);
}

$user = $result->fetch_assoc();


if ($user['password'] !== $password && !password_verify($password, $user['password'])) {
    jsonResponse(false, ["message" => "Неверный логин или пароль"]);
}


$_SESSION['user_id'] = $user['id'];
$_SESSION['role'] = $user['role'];

jsonResponse(true, [
    "message" => "Авторизация успешна",
    "user" => [
        "id" => $user['id'],
        "username" => $user['username'],
        "role" => $user['role'],
        "avatar" => $user['avatar']
    ]
]);
