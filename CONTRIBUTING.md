# Contributing a theme or plugin

Thanks for helping! This repository holds the official themes and plugins that appear under **Get more themes** and **Get more plugins** in every Teeny Studio, so each one is reviewed with care.

## Improve an existing one

Fixes are welcome as a pull request: a colour that's hard to read, a layout that breaks on phones, a typo. **Raise the `version`** in its `theme.json` or `plugin.json` (for example 1.1 to 1.2), so sites see the update in their Studio.

## Suggest a new one

Open a [discussion in Teeny](https://github.com/teenycms/teeny/discussions) first, with a screenshot or a short description of who it's for. We keep the collection small, so not every idea becomes official, but you can always share your own theme or plugin as a .zip.

## Rules for official themes and plugins

- **Themes** are only `theme.json` and `theme.css`. Plugins follow [Make your own plugin](https://github.com/teenycms/teeny/blob/main/docs/PLUGINS.md).
- **Small:** a theme should stay a few KB.
- **Nothing from other websites:** no web fonts, images or scripts loaded from elsewhere.
- **Readable:** text must be easy to read in both the main colours and the alternative (light or dark) colours.
- **Works everywhere:** check it at phone, tablet and desktop width, and in the page editor.
- **Plain English** in names and descriptions, with no long dashes.

## Test it

Copy the folder into `themes/` or `plugins/` of a local Teeny site (see [Run Teeny on your computer](https://github.com/teenycms/teeny/blob/main/CONTRIBUTING.md#run-teeny-on-your-computer)), switch it on and try every kind of section. To check the build: `TEENY_LATEST=1.6.3 php build.php _site`.

By contributing, you agree that your work is shared under the same licence as Teeny.
