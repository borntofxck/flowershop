<?php
require "../config.php";

$data = json_decode(file_get_contents("php://input"), true);
$id = $data["id"] ?? ($_GET["id"] ?? null);

if (!$id) {
    jsonResponse(false, ["message" => "Order ID required"]);
}


$stmt1 = $conn->prepare("DELETE FROM order_items WHERE order_id=?");
$stmt1->bind_param("i", $id);
$stmt1->execute();


$stmt2 = $conn->prepare("DELETE FROM orders WHERE id=?");
$stmt2->bind_param("i", $id);
$stmt2->execute();

jsonResponse(true, ["message" => "Order deleted"]);
