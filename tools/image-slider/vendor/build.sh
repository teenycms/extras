#!/bin/sh
# Rebuild the pinned TeenySlider subset this plugin vendors.
#
#   sh build.sh [path-to-teenyslider/src]
#
# The plugin exposes 20 styles but not all 30 that TeenySlider ships, so instead of
# vendoring the whole library (which would push widget.css past the 30 KB sanitizer
# cap) we build a lean bundle of exactly the library styles the plugin offers: core
# + the modules listed below + boot, minified into one closure, banner preserved.
# "vertical" is the plugin's own style (see adapter.js), not a library module.
# After running this, run ../bundle.php to refold the subset + adapter into widget.*.
# Needs Node (esbuild). Nothing is fetched from a network.
set -e
cd "$(dirname "$0")"
SRC="${1:-../../../../teenyslider/src}"
[ -f "$SRC/core.js" ] || { echo "vendor/build.sh: no TeenySlider src at $SRC" >&2; exit 1; }

STYLES="slide fade carousel filmstrip thumbs thumbs-vertical autoplay zoom coverflow stack ticker gallery flap stories cube accordion polaroid feature device"

{ cat "$SRC/core.js"; for s in $STYLES; do cat "$SRC/styles/$s.js"; done; cat "$SRC/boot.js"; } > teenyslider.src.js
{ cat "$SRC/core.css"; for s in $STYLES; do [ -f "$SRC/styles/$s.css" ] && cat "$SRC/styles/$s.css"; done; true; } > teenyslider.src.css
npx -y esbuild@0.28 teenyslider.src.js  --minify --format=iife --target=es2020 --legal-comments=inline --log-level=warning --outfile=teenyslider.min.js
npx -y esbuild@0.28 teenyslider.src.css --minify --legal-comments=inline --log-level=warning --outfile=teenyslider.min.css
rm -f teenyslider.src.js teenyslider.src.css
echo "built subset: $(wc -c < teenyslider.min.js)b js, $(wc -c < teenyslider.min.css)b css"
