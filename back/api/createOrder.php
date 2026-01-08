<?php
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

$host = 'localhost';
$db = 'flowershop';
$user = 'root';
$pass = ''; 
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

session_start(); 

try {
    $pdo = new PDO($dsn, $user, $pass, $options);

 
    if (!isset($_SESSION['user_id'])) {
        echo json_encode(['success' => false, 'message' => 'Не авторизован']);
        exit;
    }
    $userId = $_SESSION['user_id'];

  
    $data = json_decode(file_get_contents("php://input"), true);
    $products = $data['products'] ?? [];

    if (empty($products)) {
        echo json_encode(['success' => false, 'message' => 'Корзина пуста']);
        exit;
    }

    
    $total = 0;
    foreach ($products as $p) {
        $total += $p['price'] * $p['quantity'];
    }

  
    $stmt = $pdo->prepare("INSERT INTO orders (user_id, total) VALUES (?, ?)");
    $stmt->execute([$userId, $total]);
    $orderId = $pdo->lastInsertId();

   
    $stmtItem = $pdo->prepare("INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)");
    foreach ($products as $p) {
        $stmtItem->execute([$orderId, $p['id'], $p['quantity'], $p['price']]);
    }

    echo json_encode(['success' => true, 'order_id' => $orderId]);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
