<?php

declare(strict_types=1);

/**
 * Compiles Symfony YAML translation catalogs into canonical flattened JSON catalogs
 * shared by PHP, TypeScript, Go, Rust, and Static HTML Demo packages.
 *
 * Usage:
 *   php scripts/sync-i18n.php <source-translations-dir> [autoload-php]
 */

$srcDir = $argv[1] ?? null;
$autoload = $argv[2] ?? null;

if (!is_string($srcDir) || !is_dir($srcDir)) {
    fwrite(STDERR, "Usage: php scripts/sync-i18n.php <source-translations-dir> [vendor/autoload.php]\n");
    exit(1);
}

if (is_string($autoload) && is_file($autoload)) {
    require $autoload;
}

if (!class_exists(\Symfony\Component\Yaml\Yaml::class)) {
    fwrite(STDERR, "Symfony Yaml component is required to parse YAML catalogs.\n");
    exit(1);
}

/**
 * @param array<string|int, mixed> $arr
 * @return array<string, string>
 */
function flattenCatalog(array $arr, string $prefix = ''): array
{
    $out = [];
    foreach ($arr as $key => $value) {
        $fullKey = $prefix === '' ? (string) $key : $prefix . '.' . $key;
        if (is_array($value)) {
            $out += flattenCatalog($value, $fullKey);
        } else {
            $out[$fullKey] = (string) $value;
        }
    }

    return $out;
}

$dstDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'i18n';
if (!is_dir($dstDir)) {
    mkdir($dstDir, 0777, true);
}

$files = glob(rtrim($srcDir, '/\\') . '/LiveUXFileManagerBundle.*.yaml') ?: [];
sort($files);

$manifest = [];
foreach ($files as $file) {
    if (!preg_match('/LiveUXFileManagerBundle\.([^.]+)\.yaml$/', $file, $m)) {
        continue;
    }
    $locale = $m[1];
    $parsed = \Symfony\Component\Yaml\Yaml::parseFile($file);
    if (!is_array($parsed)) {
        continue;
    }
    $flat = flattenCatalog($parsed);
    ksort($flat);
    file_put_contents(
        $dstDir . DIRECTORY_SEPARATOR . $locale . '.json',
        json_encode($flat, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n"
    );
    $manifest[$locale] = count($flat);
}

ksort($manifest);
file_put_contents(
    $dstDir . DIRECTORY_SEPARATOR . 'manifest.json',
    json_encode([
        'specVersion' => '1.0.0',
        'locales' => array_keys($manifest),
        'rtl' => ['ar'],
        'keyCounts' => $manifest,
    ], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE) . "\n"
);

echo "Compiled " . count($manifest) . " locale catalogs:\n";
foreach ($manifest as $loc => $cnt) {
    echo sprintf("  %-6s => %d keys\n", $loc, $cnt);
}
