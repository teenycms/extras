# Teeny CMS extras

Official themes and plugins for [Teeny CMS](https://github.com/teenycms/teeny), kept apart from the main download so Teeny stays small.

**Download page:** <https://teenycms.github.io/extras/>

## Installing

The easiest way is inside your Studio: **Style → Get more themes** or **Plugins → Get more plugins**, then **Install**. When a newer version is out, an **Update** button appears there.

You can also download a .zip from the [download page](https://teenycms.github.io/extras/) and upload it in your Studio (**Style → Add a theme** or **Plugins → Add a plugin**).

## What's here

| Folder | What it is |
|---|---|
| `themes/` | One folder per theme: `theme.json` and `theme.css` |
| `plugins/` | One folder per plugin: `plugin.json`, `template.html`, `style.css` and, for interactive plugins, `widget.js` |
| `tools/` | Maintainer scripts, kept out of the published zips. `image-slider/bundle.php` rebuilds the plugin's bundled TeenySlider copy from the pinned `vendor/` dist (`--check` runs in CI so it cannot drift); `image-slider/gallery.php` regenerates the live styles gallery at `teenycms.github.io/slider-styles/` |
| `build.php` | Builds the zips, `catalog.json` and the download page |

## Publishing

Every push to `main` runs the **Publish extras** workflow. It builds everything and publishes it to <https://teenycms.github.io/extras/>, which Teeny Studio reads once a day. To release a change to a theme or plugin, raise its `version` in `theme.json` or `plugin.json`, then push. Sites see the update in their Studio.

Set `minTeeny` in `theme.json` or `plugin.json` when an item needs a newer Teeny than 1.6.0.

To build locally: `TEENY_LATEST=1.6.3 php build.php _site` (needs the PHP zip extension).

## Make your own

See [Make your own theme](https://github.com/teenycms/teeny/blob/main/docs/THEMES.md) and [Make your own plugin](https://github.com/teenycms/teeny/blob/main/docs/PLUGINS.md).

Want to improve one or suggest a new one? See [CONTRIBUTING.md](CONTRIBUTING.md).
