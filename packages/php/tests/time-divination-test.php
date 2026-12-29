<?php

if ($argc > 1 && $argv[1] === '--time-case') {
    [, , $month, $day, $hour] = $argv;
    $_GET = [
        'month' => $month,
        'day' => $day,
        'hour' => $hour,
    ];
    $_SERVER['PATH_INFO'] = '/time';
    include __DIR__ . '/../index.php';
    exit(0);
}

if ($argc > 1 && $argv[1] === '--grid-case') {
    [, , $position] = $argv;
    $_GET = [
        'n1' => $position,
        'n2' => 1,
        'n3' => 1,
    ];
    $_SERVER['PATH_INFO'] = '/divine';
    include __DIR__ . '/../index.php';
    exit(0);
}

function runCase(array $args): array
{
    $command = escapeshellarg(PHP_BINARY) . ' ' . escapeshellarg(__FILE__);
    foreach ($args as $arg) {
        $command .= ' ' . escapeshellarg((string)$arg);
    }

    $output = [];
    exec($command, $output, $status);
    if ($status !== 0) {
        throw new RuntimeException('PHP case process failed: ' . implode(' ', $args));
    }

    $result = json_decode(implode("\n", $output), true);
    if (!is_array($result)) {
        throw new RuntimeException('Invalid JSON for PHP case: ' . implode(' ', $args));
    }
    return $result;
}

$packageData = json_decode(file_get_contents(__DIR__ . '/../data.json'), true);
$sharedData = json_decode(file_get_contents(__DIR__ . '/../../shared/data.json'), true);
if ($packageData !== $sharedData) {
    throw new RuntimeException('PHP package data does not match shared source data.');
}

$nineGridMapping = [
    '大安', '留連', '速喜', '赤口', '小吉', '空亡', '病符', '桃花', '天德',
];
foreach ($nineGridMapping as $index => $expected) {
    $position = $index + 1;
    $gridName = $packageData['grid'][$position]['name'] ?? null;
    if ($gridName !== $expected) {
        throw new RuntimeException('Shared grid position ' . $position . ': expected ' . $expected . ', got ' . var_export($gridName, true));
    }

    $result = runCase(['--grid-case', $position]);
    $actual = $result['結論']['卦名'] ?? null;
    if ($actual !== $expected) {
        throw new RuntimeException('Grid position ' . $position . ': expected ' . $expected . ', got ' . var_export($actual, true));
    }
}

$timeCases = [
    [9, 10, 11, '大安'],
    [12, 30, 12, '病符'],
    [1, 1, 1, '大安'],
];
foreach ($timeCases as [$month, $day, $hour, $expected]) {
    $result = runCase(['--time-case', $month, $day, $hour]);
    $actual = $result['結論']['卦名'] ?? null;
    if ($actual !== $expected) {
        throw new RuntimeException("{$month}/{$day}/{$hour}: expected {$expected}, got " . var_export($actual, true));
    }
}

echo "All PHP nine-grid cases passed.\n";
