<?php
require "config.php";

if (!isset($_SESSION['user_id'])) {
    jsonResponse(false, ["message" => "Not logged in"]);
}

jsonResponse(true, [
    "user_id" => $_SESSION['user_id'],
    "role" => $_SESSION['role']
]);
?>