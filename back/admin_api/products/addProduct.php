<?php
require "../../config.php";

header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Credentials: true");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    jsonResponse(false, ["message" => "POST only"]);
}


$name = $_POST["name"] ?? "";
$type = $_POST["type"] ?? "";
$description = $_POST["description"] ?? "";
$price = $_POST["price"] ?? "";

if (!$name || !$type || !$price) {
    jsonResponse(false, ["message" => "Name, type and price required"]);
}


if (!isset($_FILES["image"])) {
    jsonResponse(false, ["message" => "Image required"]);
}

$image = $_FILES["image"];
$uploadDir = "../../uploads/products/";


if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}


$ext = pathinfo($image["name"], PATHINFO_EXTENSION);
$filename = uniqid() . "." . $ext;
$uploadPath = $uploadDir . $filename;


if (!move_uploaded_file($image["tmp_name"], $uploadPath)) {
    jsonResponse(false, ["message" => "Image upload failed"]);
}


$stmt = $conn->prepare("INSERT INTO products (name, type, description, price, image) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("sssss", $name, $type, $description, $price, $filename);
$stmt->execute();

jsonResponse(true, ["message" => "Product added successfully"]);
