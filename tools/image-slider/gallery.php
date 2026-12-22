<?php
/**
 * Regenerates the image-slider styles gallery for the teenycms.github.io site:
 *   <site>/slider-styles/{engine.js,engine.css,img/*.svg,f/<style>.html,index.html}
 *
 *   php gallery.php [path-to-site-repo]
 *
 * A grid of every style in plugin.json, each a lazy <iframe> running the REAL
 * plugin engine (widget.js/css, copied here as engine.js/engine.css under a
 * non-"widget" name so ad-blockers do not block them) on markup rendered by
 * Teeny's own Templater. Each frame posts its height so the gallery tile fits;
 * autoplay is slow but off under prefers-reduced-motion; captions are hidden.
 *
 * Run it after adding/removing a style in plugin.json (and after bundle.php, so
 * engine.* is current). Paths are resolved relative to this file: the plugin is
 * ../../plugins/image-slider, Teeny core ../../../teeny/core, and the site repo
 * ../../../teenycms.github.io (override with the argument or TEENY_SITE / the
 * core with TEENY_CORE). Nothing is fetched from a network.
 */
declare(strict_types=1);
error_reporting(E_ALL & ~E_DEPRECATED);
function e($s){ return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }

$here = __DIR__;
$PL   = $here . '/../../plugins/image-slider';
$CORE = getenv('TEENY_CORE') ?: $here . '/../../../teeny/core';
$SITE = rtrim(($argv[1] ?? getenv('TEENY_SITE') ?: $here . '/../../../teenycms.github.io'), "/\\");
$OUT  = "$SITE/slider-styles";

foreach (["$CORE/Sanitizer.php", "$CORE/Templater.php", "$PL/plugin.json", "$PL/template.html", "$PL/widget.js", "$PL/widget.css"] as $need) {
  if (!is_file($need)) { fwrite(STDERR, "gallery: missing $need\n"); exit(1); }
}
require "$CORE/Sanitizer.php";
require "$CORE/Templater.php";
@mkdir("$OUT/f", 0777, true);
@mkdir("$OUT/img", 0777, true);

// ---- shared sample photos (soft scenic gradients, no text) ----
$pics = [
  ['#2a4d69','#4b86b4'], ['#6b4226','#c98a4b'], ['#3a5a40','#a3b18a'],
  ['#4a2545','#b56576'], ['#1d3557','#457b9d'], ['#5b3a29','#d8a47f'],
];
foreach ($pics as $i=>$g){
  $svg='<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><defs>'
     .'<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'
     .'<stop offset="0" stop-color="'.$g[0].'"/><stop offset="1" stop-color="'.$g[1].'"/></linearGradient>'
     .'<radialGradient id="v" cx="50%" cy="42%" r="75%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".28"/></radialGradient>'
     .'</defs><rect width="100%" height="100%" fill="url(#g)"/><rect width="100%" height="100%" fill="url(#v)"/></svg>';
  file_put_contents("$OUT/img/p".($i+1).".svg", $svg);
}
$P = fn($n)=>'../img/p'.$n.'.svg';

// ---- copy the real plugin engine under a non-"widget" filename ----
foreach (['widget.js' => 'engine.js', 'widget.css' => 'engine.css'] as $src => $dst) {
  if (!copy("$PL/$src", "$OUT/$dst")) { fwrite(STDERR, "gallery: could not copy $src to $OUT/$dst\n"); exit(1); }
}

// ---- styles: key => [label, blurb]; labels/order follow plugin.json ----
$plugin = json_decode((string)file_get_contents("$PL/plugin.json"), true);
$opts   = $plugin['section']['fields']['style']['options'] ?? [];
$blurbs = [
  'slide'=>'Classic horizontal slide.','fade'=>'Soft cross-fade between photos.',
  'carousel'=>'Peek the next and previous photos.','vertical'=>'Photos move up and down in a fixed frame.',
  'filmstrip'=>'A strip of frames with a wide stage.','thumbs'=>'Big photo with a thumbnail row.',
  'thumbs-vertical'=>'Thumbnails down the side.','autoplay'=>'Advances on its own with a progress bar.',
  'zoom'=>'A slow zoom and pan across each photo.','coverflow'=>'Angled 3D cards in a row.',
  'stack'=>'A stack you flick through.','ticker'=>'A continuous marquee of photos.',
  'gallery'=>'A grid that opens photos full size.','flap'=>'A split-flap board with a title and text.',
  'stories'=>'Full-height tap-through, like Stories.','cube'=>'A 3D cube that rotates between photos.',
  'accordion'=>'Panels that expand as you point at them.','polaroid'=>'Scattered polaroid prints.',
  'feature'=>'Tabbed panels with a title and text.','device'=>'Photos in a browser, phone or laptop frame.',
];

$types = ['style'=>'select','shape'=>'select','autoplay'=>'select','caption'=>'select','slides'=>'list'];
$tpl = Templater::compile(file_get_contents("$PL/template.html"));

$titles = ['Harbour','Canyon','Meadow','Dusk','Lakeside','Desert'];
$texts  = ['Morning light','Deep and wide','Open and green','Last of the sun','Still water','Warm and dry'];
$slides = [];
for ($i=0;$i<6;$i++) $slides[] = ['image'=>$P($i+1),'caption'=>$titles[$i],'link'=>'','title'=>$titles[$i],'text'=>$texts[$i],'thumb'=>$P($i+1)];

$frame = function($style) use ($tpl,$types,$slides){
  $markup = Templater::render($tpl, ['style'=>$style,'shape'=>'auto','autoplay'=>'slow','caption'=>'none','slides'=>$slides], $types, ['assets'=>'']);
  return "<!doctype html><html><head><meta charset=utf-8>"
    . "<meta name=viewport content='width=device-width,initial-scale=1'>"
    . "<link rel=stylesheet href='../engine.css'>"
    . "<style>:root{--tc-radius:10px;--tc-surface:#eef0f2;--tc-text:#1a1a1a;--tc-accent:#b45309}"
    . "html,body{margin:0;background:transparent}</style></head><body>"
    . $markup
    . "<script>window.teeny={resize(){parent.postMessage({tcHeight:document.documentElement.scrollHeight},'*')}};"
    . "if(matchMedia('(prefers-reduced-motion: reduce)').matches){var s=document.querySelector('.tc-slider');if(s)s.setAttribute('data-autoplay','off')}</script>"
    . "<script src='../engine.js'></script>"
    . "<script>addEventListener('load',()=>window.teeny.resize());setTimeout(()=>window.teeny.resize(),400)</script>"
    . "</body></html>";
};
foreach (array_keys($opts) as $k) file_put_contents("$OUT/f/$k.html", $frame($k));

// ---- gallery index ----
$cards = '';
foreach ($opts as $k=>$label){
  $blurb = $blurbs[$k] ?? '';
  $cards .= "<figure class=card>"
    . "<div class=frameWrap><iframe loading=lazy title='".e($label)." demo' src='f/".e($k).".html' data-k='".e($k)."'></iframe></div>"
    . "<figcaption><b>".e($label)."</b><span>".e($blurb)."</span></figcaption></figure>\n";
}
$count = count($opts);
$index = "<!doctype html><html lang=en><head><meta charset=utf-8>"
 . "<meta name=viewport content='width=device-width,initial-scale=1'>"
 . "<title>Image slider styles . Teeny CMS</title>"
 . "<meta name=description content='The $count image slider styles in the Teeny CMS image slider plugin, shown live.'>"
 . "<style>"
 . "*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1a1a1a;background:#fff}"
 . ".wrap{max-width:1100px;margin:0 auto;padding:40px 20px 72px}"
 . "a.back{color:#b45309;text-decoration:none;font-size:14px}a.back:hover{text-decoration:underline}"
 . "h1{font-size:30px;margin:.4em 0 .15em}.lead{color:#555;margin:0 0 28px;max-width:60ch}"
 . ".grid{display:grid;gap:22px;grid-template-columns:repeat(auto-fill,minmax(280px,1fr))}"
 . ".card{margin:0;border:1px solid #e6e6e6;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.04)}"
 . ".frameWrap{background:#eef0f2}"
 . ".card iframe{display:block;width:100%;height:220px;border:0;transition:height .2s}"
 . ".card figcaption{padding:12px 14px 14px}"
 . ".card b{display:block;font-size:15px}.card span{display:block;color:#666;font-size:13px;margin-top:2px}"
 . "footer{margin-top:40px;color:#5f5f5f;font-size:13px}"
 . "</style></head><body><div class=wrap>"
 . "<a class=back href='/'>&larr; Teeny CMS</a>"
 . "<h1>Image slider styles</h1>"
 . "<p class=lead>The <b>Image slider</b> plugin ships $count styles, powered by the open-source <a href='https://teenycms.github.io/teenyslider/' style='color:#b45309'>TeenySlider</a> library. Each one is live below. Pick a style in your Studio under <b>Image slider &rarr; Style</b>.</p>"
 . "<div class=grid>\n$cards</div>"
 . "<footer>Shown with placeholder photos. Add your own in the Studio.</footer>"
 . "</div>"
 . "<script>"
 . "addEventListener('message',e=>{if(e.data&&e.data.tcHeight){document.querySelectorAll('.card iframe').forEach(f=>{if(f.contentWindow===e.source)f.style.height=Math.min(360,Math.max(160,e.data.tcHeight))+'px'})}});"
 . "</script></body></html>";
file_put_contents("$OUT/index.html", $index);

echo "wrote gallery to $OUT\n";
echo "styles: $count, frames: ".count(glob("$OUT/f/*.html")).", images: ".count(glob("$OUT/img/*.svg"))."\n";
