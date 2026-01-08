<?php
require "../config.php";

$sql = "
    SELECT 
        o.id,
        o.user_id,
        u.username,
        o.status,
        o.total,
        o.created_at
    FROM orders o
    JOIN users u ON o.user_id = u.id
    ORDER BY o.id DESC
";

$result = $conn->query($sql);

$orders = [];

while ($row = $result->fetch_assoc()) {

    
    $items = [];
    $stmt = $conn->prepare("
        SELECT 
            oi.id,
            oi.product_id,
            p.name,
            oi.quantity,
            oi.price
        FROM order_items oi
        JOIN products p ON oi.product_id = p.id
        WHERE oi.order_id = ?
    ");
    $stmt->bind_param("i", $row["id"]);
    $stmt->execute();
    $itemsRes = $stmt->get_result();

    while ($i = $itemsRes->fetch_assoc()) {
        $items[] = $i;
    }

    $row["items"] = $items;
    $orders[] = $row;
}

jsonResponse(true, ["orders" => $orders]);
?>