#!/usr/bin/env bash
# Renders the Open Graph images in static/ from their SVG sources.
#
#   pnpm og:render                        # every static/og-image*.svg -> matching .png
#   pnpm og:render static/og-image.svg    # only the files given
#
# Needs Inkscape (renders the SVG) and curl. ImageMagick is optional: if it is installed,
# the PNG is stripped of metadata and recompressed.
#
# The SVGs name their fonts but don't embed them. This script downloads the site's fonts
# (Inter, Instrument Serif, JetBrains Mono) from Google Fonts into node_modules/.cache and
# points Inkscape at them through a private fontconfig, so nothing is installed system-wide.
# og-image-lato.svg uses Lato and DejaVu Sans Mono, which must be installed on the system.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cache="$root/node_modules/.cache/og-image"
fonts="$cache/fonts"

if ! command -v inkscape >/dev/null; then
  echo "error: inkscape is required (e.g. apt install inkscape, brew install --cask inkscape)" >&2
  exit 1
fi

# Same families and weights as the site loads in src/routes/+layout.svelte.
# An old user agent makes Google Fonts serve plain TTF files, which fontconfig can read.
if [[ ! -f "$fonts/.done" ]]; then
  echo "Downloading fonts to $fonts"
  mkdir -p "$fonts"
  css_url='https://fonts.googleapis.com/css2?family=Inter:wght@500;800&family=Instrument+Serif:ital@1&family=JetBrains+Mono:wght@400;700'
  i=0
  for url in $(curl -fsS -A 'Mozilla/4.0' "$css_url" | grep -o 'https://fonts.gstatic.com[^)]*'); do
    i=$((i + 1))
    curl -fsS -o "$fonts/font-$i.ttf" "$url"
  done
  touch "$fonts/.done"
fi

cat >"$cache/fonts.conf" <<EOF
<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <include ignore_missing="yes">/etc/fonts/fonts.conf</include>
  <dir>$fonts</dir>
  <cachedir>$cache/fontconfig</cachedir>
</fontconfig>
EOF
export FONTCONFIG_FILE="$cache/fonts.conf"

if [[ $# -gt 0 ]]; then
  svgs=("$@")
else
  svgs=("$root"/static/og-image*.svg)
fi

for svg in "${svgs[@]}"; do
  png="${svg%.svg}.png"
  inkscape "$svg" --export-type=png --export-filename="$png" -w 1200 -h 630 2>/dev/null
  if command -v magick >/dev/null; then
    magick "$png" -strip -define png:compression-level=9 "$png"
  fi
  echo "Rendered $png"
done
