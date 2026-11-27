<?php
/**
 * Builds the official Teeny CMS extras for GitHub Pages (teenycms.github.io/extras/).
 *
 *   php build.php <output-folder>
 *
 * Writes into the output folder:
 * - one zip per theme (themes/<id>) and plugin (plugins/<id>)
 * - catalog.json, read by "Get more themes / plugins" and the update notice in Teeny Studio,
 *   with a SHA-256 checksum for every zip
 * - teeny-themes.zip and teeny-plugins.zip, all themes or all plugins in one download
 * - index.html, a page listing everything with download links
 *
 * The latest Teeny version for the update notice comes from the TEENY_LATEST environment
 * variable (the publish workflow reads it from Teeny's latest release), or latest.txt.
 * Needs PHP 8.1+ with the zip extension.
 */
declare(strict_types=1);

$out = $argv[1] ?? '';
if ($out === '') { fwrite(STDERR, "Usage: php build.php <output-folder>\n"); exit(1); }
if (!class_exists('ZipArchive')) { fwrite(STDERR, "The PHP zip extension is needed.\n"); exit(1); }
$root = __DIR__;
$latest = trim((string)(getenv('TEENY_LATEST') ?: @file_get_contents("$root/latest.txt")));
if (!preg_match('/^\d+\.\d+\.\d+$/', $latest)) { fwrite(STDERR, "No valid Teeny version (set TEENY_LATEST or latest.txt).\n"); exit(1); }
@mkdir($out, 0777, true);
$base = 'https://teenycms.github.io/extras/';
$e = static fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');

/** Zip a folder with sorted names and a fixed time, so an unchanged extra always gets the same checksum. */
function zipFolder(string $dir, string $top, string $dest): void
{
    @unlink($dest);
    $z = new ZipArchive();
    $z->open($dest, ZipArchive::CREATE);
    $files = [];
    foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($dir, FilesystemIterator::SKIP_DOTS)) as $f) $files[] = $f->getPathname();
    sort($files);
    foreach ($files as $f) {
        $rel = str_replace('\\', '/', substr($f, strlen($dir) + 1));
        $z->addFile($f, $top . '/' . $rel);
        $z->setMtimeName($top . '/' . $rel, 1735689600);
    }
    $z->close();
}

$catalog = ['latest' => ['version' => $latest], 'themes' => [], 'plugins' => []];
$packs = ['themes' => [], 'plugins' => []];
foreach (['themes' => ['theme', 'theme.json'], 'plugins' => ['plugin', 'plugin.json']] as $list => [$kind, $manifestName]) {
    $dirs = glob("$root/$list/*", GLOB_ONLYDIR) ?: [];
    sort($dirs);
    foreach ($dirs as $dir) {
        $id = basename($dir);
        $man = json_decode((string)file_get_contents("$dir/$manifestName"), true);
        if (!is_array($man)) { fwrite(STDERR, "$list/$id/$manifestName is not valid JSON.\n"); exit(1); }
        $file = "$kind-$id.zip";
        zipFolder($dir, $id, "$out/$file");
        $packs[$list][] = "$out/$file";
        $entry = ['id' => $id, 'name' => $man['name'] ?? $id, 'description' => $man['description'] ?? '', 'version' => $man['version'] ?? '1.0',
            'minTeeny' => $man['minTeeny'] ?? '1.6.0', 'zip' => $base . $file, 'sha256' => hash_file('sha256', "$out/$file")];
        if ($kind === 'theme') {
            $d = $man['defaults'] ?? [];
            $entry['colors'] = ['bg' => $d['bg'] ?? '', 'text' => $d['text'] ?? '', 'accent' => $d['accent'] ?? '', 'surface' => $d['surface'] ?? ''];
        } else {
            $entry['tag'] = isset($man['widget']) ? 'interactive' : '';
        }
        $catalog[$list][] = $entry;
        echo "$file  " . filesize("$out/$file") . " bytes\n";
    }
}
file_put_contents("$out/catalog.json", json_encode($catalog, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "\n");

$readme = [
    'themes' => "Teeny CMS themes\n\nEach .zip here is one theme. In Teeny Studio, open Style, scroll to Your themes, and upload the .zip under \"Add a theme\".\nOr unzip it and copy the folder into themes/ by FTP.\n",
    'plugins' => "Teeny CMS plugins\n\nEach .zip here is one plugin. In Teeny Studio, open Plugins and upload the .zip under \"Add a plugin\". New plugins start switched off.\nOr unzip it and copy the folder into plugins/ by FTP.\n",
];
foreach ($packs as $list => $zips) {
    $dest = "$out/teeny-$list.zip";
    @unlink($dest);
    $z = new ZipArchive();
    $z->open($dest, ZipArchive::CREATE);
    foreach ($zips as $f) { $z->addFile($f, "teeny-$list/" . basename($f)); $z->setMtimeName("teeny-$list/" . basename($f), 1735689600); }
    $z->addFromString("teeny-$list/README.txt", $readme[$list]);
    $z->setMtimeName("teeny-$list/README.txt", 1735689600);
    $z->close();
    echo basename($dest) . "  " . filesize($dest) . " bytes\n";
}

// a simple page listing everything, so people can download without the Studio
$rows = static function (array $items, string $kind) use ($e): string {
    $h = '';
    foreach ($items as $it) {
        $sw = '';
        if ($kind === 'theme') {
            $c = $it['colors'];
            $sw = '<span class="sw" style="background:' . $e($c['bg']) . ';color:' . $e($c['text']) . '"><b>Aa</b><i style="background:' . $e($c['accent']) . '"></i></span>';
        } else {
            $sw = '<span class="sw sw--p">' . $e(strtoupper(substr($it['name'], 0, 1))) . '</span>';
        }
        $h .= '<li>' . $sw . '<span class="t"><strong>' . $e($it['name']) . ' <span class="v">' . $e($it['version']) . '</span></strong><small>' . $e($it['description']) . '</small></span>'
            . '<a class="dl" href="' . $e(basename($it['zip'])) . '" download>Download</a></li>' . "\n";
    }
    return $h;
};
$page = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Themes and plugins · Teeny CMS</title><meta name="description" content="Official themes and plugins for Teeny CMS.">
<link rel="icon" href="https://teenycms.github.io/assets/logo-mark.svg">
<style>
:root{--bg:#f7f5f1;--card:#fff;--ink:#1b1a17;--muted:#6b655b;--line:#e7e2d9;--accent:#7d6238}
@media (prefers-color-scheme:dark){:root{--bg:#161513;--card:#201e1b;--ink:#ece8e1;--muted:#aaa398;--line:#34302b;--accent:#e0b06e}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:860px;margin:0 auto;padding:48px max(16px,env(safe-area-inset-left)) 64px}
h1{font:600 clamp(28px,5vw,40px)/1.15 Georgia,serif;margin:0 0 10px}h2{font:600 22px/1.3 Georgia,serif;margin:40px 0 12px}
p{margin:0 0 12px;color:var(--muted)}a{color:var(--accent)}
ul{list-style:none;margin:0;padding:0;background:var(--card);border:1px solid var(--line);border-radius:12px}
li{display:flex;align-items:center;gap:14px;padding:14px 16px;border-top:1px solid var(--line)}li:first-child{border-top:0}
.sw{flex:none;position:relative;display:grid;place-items:center;width:48px;height:40px;border-radius:8px;border:1px solid var(--line);font:600 15px Georgia,serif}
.sw i{position:absolute;left:8px;bottom:6px;width:16px;height:4px;border-radius:2px}.sw--p{background:var(--bg);color:var(--accent)}
.t{flex:1;min-width:0;display:flex;flex-direction:column}.t small{color:var(--muted);font-size:14px}
.v{display:inline-block;margin-left:4px;padding:0 6px;border-radius:5px;background:var(--bg);color:var(--muted);font:500 12px/1.6 ui-monospace,Consolas,monospace;vertical-align:2px}
.dl{flex:none;padding:8px 14px;border:1px solid var(--line);border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;color:var(--ink);min-height:40px;display:inline-flex;align-items:center}
.dl:hover,.dl:focus-visible{border-color:var(--accent);outline:none}
.packs{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}
@media (max-width:520px){li{flex-wrap:wrap}.t{flex-basis:calc(100% - 62px)}li .dl{margin-left:62px}}
</style></head><body><main>
<p><a href="https://teenycms.github.io">Teeny CMS</a></p>
<h1>Themes and plugins</h1>
<p>Official extras for Teeny CMS. The easiest way to add one is in your Studio: <strong>Style → Get more themes</strong> or <strong>Plugins → Get more plugins</strong>. Updates show up there too.</p>
<p>You can also download a .zip here and upload it in your Studio. Themes contain only design files, and plugins can’t run code on your server.</p>
<div class="packs"><a class="dl" href="teeny-themes.zip" download>All themes (.zip)</a><a class="dl" href="teeny-plugins.zip" download>All plugins (.zip)</a></div>
<h2>Themes</h2>
<ul>' . "\n" . $rows($catalog['themes'], 'theme') . '</ul>
<h2>Plugins</h2>
<ul>' . "\n" . $rows($catalog['plugins'], 'plugin') . '</ul>
<p style="margin-top:32px">Need Teeny itself? <a href="https://github.com/teenycms/teeny/releases/latest">Download the latest version</a>. Source of these extras: <a href="https://github.com/teenycms/extras">github.com/teenycms/extras</a>.</p>
</main></body></html>
';
file_put_contents("$out/index.html", $page);
echo "catalog.json and index.html written (latest Teeny $latest)\n";
