<?php
$db = new PDO('sqlite:database/database.sqlite');
$res = $db->query("SELECT name FROM sqlite_master WHERE type='table'");
while ($row = $res->fetch(PDO::FETCH_ASSOC)) {
    echo "Table: " . $row['name'] . "\n";
    $cols = $db->query("PRAGMA table_info(" . $row['name'] . ")");
    while ($col = $cols->fetch(PDO::FETCH_ASSOC)) {
        echo "  - " . $col['name'] . " (" . $col['type'] . ")\n";
    }
}
