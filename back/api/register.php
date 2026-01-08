<?php
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");


$host = "localhost";
$dbname = "flowershop";
$user = "root";
$pass = ""; 

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "Ошибка подключения к базе данных"]));
}


$data = json_decode(file_get_contents("php://input"), true);

$username = trim($data['username'] ?? '');
$email = trim($data['email'] ?? '');
$password = $data['password'] ?? '';
$confirmPassword = $data['confirmPassword'] ?? '';

if (!$username || !$email || !$password || !$confirmPassword) {
    echo json_encode(["success" => false, "message" => "Все поля обязательны"]);
    exit;
}

if ($password !== $confirmPassword) {
    echo json_encode(["success" => false, "message" => "Пароли не совпадают"]);
    exit;
}


$stmt = $conn->prepare("SELECT id FROM users WHERE username = ? OR email = ?");
$stmt->bind_param("ss", $username, $email);
$stmt->execute();
$stmt->store_result();

if ($stmt->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Пользователь с таким логином или email уже существует"]);
    $stmt->close();
    $conn->close();
    exit;
}
$stmt->close();





$stmt = $conn->prepare("INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, 'user')");
$stmt->bind_param("sss", $username, $password, $email);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Регистрация успешна"]);
} else {
    echo json_encode(["success" => false, "message" => "Ошибка при регистрации"]);
}

$stmt->close();
$conn->close();
?>
