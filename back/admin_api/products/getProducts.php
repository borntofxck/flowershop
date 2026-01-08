<?php
require "../config.php";

$sql = "
    SELECT 
        id,
        name,
        type,
        description,
        price,
        image
    FROM products
    ORDER BY id DESC
";

$res = $conn->query($sql);

$products = [];

while ($row = $res->fetch_assoc()) {
    $products[] = $row;
}

jsonResponse(true, ["products" => $products]);
?>