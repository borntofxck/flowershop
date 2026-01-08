<?php
session_start();
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");

require_once "db.php"; 


$data = json_decode(file_get_contents("php://input"), true);
$username = $data["username"] ?? "";
$password = $data["password"] ?? "";


if (!$username || !$password) {
    echo json_encode(["success" => false, "message" => "Заполните все поля"]);
    exit;
}


$sql = "SELECT id, username, role, avatar FROM users WHERE username=? AND password=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ss", $username, $password); 
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();
    $_SESSION["user_id"] = $user["id"];
    echo json_encode(["success" => true, "message" => "Авторизация успешна", "user" => $user]);
} else {
    echo json_encode(["success" => false, "message" => "Неверный логин или пароль"]);
}
?>
