<?php
session_start();


header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");


if (isset($_SESSION["user_id"])) {
    unset($_SESSION["user_id"]);
    session_destroy();
    echo json_encode(["success" => true, "message" => "Вы успешно вышли из системы"]);
} else {
    echo json_encode(["success" => false, "message" => "Вы не авторизованы"]);
}
?>
