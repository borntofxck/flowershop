<?php
require "../config.php";

$data = json_decode(file_get_contents("php://input"), true);
$id = $data["id"] ?? ($_GET["id"] ?? null);

if (!$id) {
    jsonResponse(false, ["message" => "Product ID required"]);
}


$check = $conn->prepare("SELECT id FROM order_items WHERE product_id=?");
$check->bind_param("i", $id);
$check->execute();
$res = $check->get_result();

if ($res->num_rows > 0) {
    jsonResponse(false, ["message" => "Товар есть в заказах — удалить нельзя"]);
}


$stmt = $conn->prepare("DELETE FROM products WHERE id=?");
$stmt->bind_param("i", $id);
$stmt->execute();

jsonResponse(true, ["message" => "Product deleted"]);
