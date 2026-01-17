<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, ngrok-skip-browser-warning");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$truckFile = "truck.txt";

// Handle GET request - retrieve truck location
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
  if (file_exists($truckFile)) {
    $data = file_get_contents($truckFile);
    echo $data;
  } else {
    echo json_encode(["error" => "No GPS data"]);
  }
  exit;
}

// Handle POST request - save truck location
$data = json_decode(file_get_contents("php://input"), true);

$lat = $data["lat"] ?? null;
$lng = $data["lng"] ?? null;

if (!$lat || !$lng) {
  echo json_encode(["error" => "No GPS data"]);
  exit;
}

// Save GPS to file (for now)
file_put_contents(
  $truckFile,
  json_encode(["lat" => $lat, "lng" => $lng])
);

echo json_encode(["status" => "Truck GPS saved"]);
