<?php
session_start();

$frontendOrigin = "http://localhost:3000"; 

header("Access-Control-Allow-Origin: $frontendOrigin");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$host = "localhost";
$user = "root";
$pass = "";
$db   = "flowershop";

$conn = new mysqli($host, $user, $pass, $db);
$conn->set_charset("utf8");

function jsonResponse($success, $data = []) {
    echo json_encode(array_merge(["success" => $success], $data));
    exit;
}
