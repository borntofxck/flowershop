<?php
require "../config.php";

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $data["user_id"] ?? null;
$items   = $data["items"] ?? [];

if (!$user_id || empty($items)) {
    jsonResponse(false, ["message" => "Missing fields"]);
}


$stmt = $conn->prepare("INSERT INTO orders (user_id, status, total) VALUES (?, 'new', 0)");
$stmt->bind_param("i", $user_id);
$stmt->execute();

$order_id = $stmt->insert_id;


$total = 0;

foreach ($items as $item) {
    $product_id = $item["product_id"];
    $quantity   = $item["quantity"];

  
    $p = $conn->prepare("SELECT price FROM products WHERE id=?");
    $p->bind_param("i", $product_id);
    $p->execute();

    $price = $p->get_result()->fetch_assoc()["price"];

   
    $stmt2 = $conn->prepare("
        INSERT INTO order_items (order_id, product_id, quantity, price)
        VALUES (?, ?, ?, ?)
    ");
    $stmt2->bind_param("iiid", $order_id, $product_id, $quantity, $price);
    $stmt2->execute();

    $total += $price * $quantity;
}


$upd = $conn->prepare("UPDATE orders SET total=? WHERE id=?");
$upd->bind_param("di", $total, $order_id);
$upd->execute();

jsonResponse(true, ["message" => "Order created", "order_id" => $order_id]);
