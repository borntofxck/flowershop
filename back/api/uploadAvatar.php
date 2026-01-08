<?php
session_start();
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Credentials: true");

require_once "db.php";

if (!isset($_SESSION["user_id"])) {
    echo json_encode(["success" => false, "message" => "Не авторизован"]);
    exit;
}

if (!isset($_FILES["avatar"])) {
    echo json_encode(["success" => false, "message" => "Файл не получен"]);
    exit;
}

$userId = $_SESSION["user_id"];
$file = $_FILES["avatar"];
$ext = pathinfo($file["name"], PATHINFO_EXTENSION);

$allowed = ["jpg", "jpeg", "png", "webp"];
if (!in_array(strtolower($ext), $allowed)) {
    echo json_encode(["success" => false, "message" => "Недопустимый формат"]);
    exit;
}

$filename = "avatar_" . $userId . "_" . time() . "." . $ext;
$path = "../media/avatars/" . $filename;

if (move_uploaded_file($file["tmp_name"], $path)) {
    $stmt = $conn->prepare("UPDATE users SET avatar = ? WHERE id = ?");
    $stmt->bind_param("si", $filename, $userId);
    $stmt->execute();

    echo json_encode(["success" => true, "avatar" => $filename]);
} else {
    echo json_encode(["success" => false, "message" => "Ошибка загрузки"]);
}
?>
