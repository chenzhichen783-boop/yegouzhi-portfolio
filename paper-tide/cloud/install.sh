#!/usr/bin/env bash
set -euo pipefail

ROOT="${1:-${PAPER_TIDE_WORKSPACE:-$PWD}}"
ASSET_URL="https://github.com/chenzhichen783-boop/yegouzhi-portfolio/releases/download/paper-tide-godot-4.8-night-train-media-v1/paper-tide-godot-4.8-complete.tar.gz"
ASSET_SHA256="8c3ecae0c532be3d3aae92ce484d04828ba5f744be3ad1786025a78935acf04c"
ARCHIVE="$ROOT/paper-tide-godot-4.8-complete.tar.gz"
PROJECT="$ROOT/paper-tide-godot"
TMP="$ROOT/.paper-tide-extract"

mkdir -p "$ROOT"
if [ ! -f "$ARCHIVE" ]; then
  curl --fail --location --retry 3 --retry-delay 2 "$ASSET_URL" -o "$ARCHIVE"
fi
printf '%s  %s\n' "$ASSET_SHA256" "$ARCHIVE" | sha256sum -c -

rm -rf "$TMP" "$PROJECT"
mkdir -p "$TMP"
tar -xzf "$ARCHIVE" -C "$TMP"
SOURCE="$(find "$TMP" -type f -path '*/game/project.godot' -print -quit)"
if [ -z "$SOURCE" ]; then
  echo "ERROR: extracted archive has no game/project.godot" >&2
  exit 2
fi
SOURCE_ROOT="${SOURCE%/game/project.godot}"
mv "$SOURCE_ROOT" "$PROJECT"
rm -rf "$TMP"
printf 'Paper Tide workspace ready at %s\n' "$PROJECT"
printf 'Godot project: %s/game/project.godot\n' "$PROJECT"
