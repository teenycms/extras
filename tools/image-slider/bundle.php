<?php
/**
 * Rebuilds the image-slider plugin's widget.js and widget.css from TeenySlider's
 * dist build, so the bundled copy never drifts from the library by hand.
 *
 *   php bundle.php [path-to-teenyslider/dist]   # rewrite the plugin files
 *   php bundle.php --check [path]                # verify they are up to date (no write)
 *
 * Each output file is: a one-line attribution header (with TeenySlider's version,
 * read from its dist banner) + the minified dist file verbatim + the plugin's own
 * adapter (adapter.js / adapter.css in this folder). Nothing is fetched from a network.
 *
 * --check: when teenyslider/dist is reachable it compares byte-for-byte; when it is
 * not (e.g. CI for this repo alone, where the library is not checked out) it still
 * verifies the committed widget files begin with a valid header and end with the
 * current adapter, so a hand-edit that bypasses this script is caught either way.
 *
 * Default dist path: ./vendor (a pinned, purpose-built TeenySlider bundle this plugin
 * ships: core + only the library styles the plugin exposes, not all 30, so widget.css
 * stays under the 30 KB sanitizer cap. Built by vendor/build.sh and committed alongside
 * the plugin so the build is reproducible and the plugin tracks the library on purpose,
 * never by accident). To change the styles or upgrade the library, edit the style list in
 * vendor/build.sh and run it (or drop a teenyslider.min.js / .css into ./vendor, or pass a
 * teenyslider/dist path as the argument / TEENYSLIDER_DIST), then re-run this script.
 * After a real run: add any new styles to plugin.json, raise its version, and rebuild
 * the catalog (php build.php <out>) to check the plugin zip stays under 250 KB.
 */
declare(strict_types=1);

$here   = __DIR__;
$plugin = $here . '/../../plugins/image-slider';

$args  = array_values(array_filter(array_slice($argv, 1), static fn($a) => $a !== ''));
$check = in_array('--check', $args, true);
$args  = array_values(array_filter($args, static fn($a) => $a !== '--check'));
$dist  = rtrim($args[0] ?? getenv('TEENYSLIDER_DIST') ?: $here . '/vendor', '/\\');

function fail(string $msg): never { fwrite(STDERR, "bundle: $msg\n"); exit(1); }

foreach (['adapter.js', 'adapter.css'] as $f) {
    if (!is_file("$here/$f")) fail("missing $here/$f (the plugin's own code to append after the library).");
}
$adapters  = ['js' => (string)file_get_contents("$here/adapter.js"), 'css' => (string)file_get_contents("$here/adapter.css")];
$haveDist  = is_file("$dist/teenyslider.min.js") && is_file("$dist/teenyslider.min.css");

// CI / library-not-present: check only that the committed files still match the adapter + header.
if ($check && !$haveDist) {
    $problems = [];
    foreach ($adapters as $ext => $adapter) {
        $name = "widget.$ext";
        $cur  = (string)@file_get_contents("$plugin/$name");
        if ($cur === '') { $problems[] = "$name is missing or empty"; continue; }
        if (!preg_match('~^/\* TeenySlider \d+\.\d+\.\d+ \(Apache-2\.0\) bundled[^\n]*\n~', $cur)) {
            $problems[] = "$name: attribution header missing or malformed";
        }
        if (!str_ends_with($cur, $adapter)) {
            $problems[] = "$name: does not end with tools/image-slider/adapter.$ext (re-run: php bundle.php)";
        }
    }
    if ($problems) fail(implode("\n        ", $problems));
    echo "image-slider bundle matches its header + adapter sources (teenyslider/dist not present for a full check).\n";
    exit(0);
}

// A real build, or a full --check, needs the dist.
if (!$haveDist) fail("cannot find teenyslider.min.js / .css in $dist (pass the teenyslider/dist path as an argument).");
$distJs  = (string)file_get_contents("$dist/teenyslider.min.js");
$distCss = (string)file_get_contents("$dist/teenyslider.min.css");

if (!preg_match('/TeenySlider v(\d+\.\d+\.\d+)/', $distJs, $m)) {
    fail('could not read the TeenySlider version from the dist banner.');
}
$version = $m[1];
$header  = "/* TeenySlider $version (Apache-2.0) bundled for the Teeny image-slider plugin. Source: github.com/teenycms/teenyslider */\n";
$targets = [
    'widget.js'  => $header . $distJs  . $adapters['js'],
    'widget.css' => $header . $distCss . $adapters['css'],
];

if ($check) {
    $stale = [];
    foreach ($targets as $name => $want) {
        if ((string)@file_get_contents("$plugin/$name") !== $want) $stale[] = $name;
    }
    if ($stale) fail('out of date: ' . implode(', ', $stale) . '. Run: php bundle.php');
    echo "up to date with TeenySlider $version (widget.js, widget.css)\n";
    exit(0);
}

foreach ($targets as $name => $data) {
    if (file_put_contents("$plugin/$name", $data) === false) fail("could not write $plugin/$name.");
    echo "wrote $name  " . strlen($data) . " bytes\n";
}
echo "bundled TeenySlider $version into the image-slider plugin.\n";
echo "Next: expose any new styles in plugin.json, raise its version, then rebuild the catalog.\n";
