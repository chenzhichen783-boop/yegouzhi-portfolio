#!/usr/bin/env bash
set -euo pipefail

ROOT="${1:-${PAPER_TIDE_WORKSPACE:-$PWD}}"
PROJECT="$ROOT/paper-tide-godot"
if [ ! -f "$PROJECT/game/project.godot" ]; then
  echo "ERROR: run install.sh first or set PAPER_TIDE_WORKSPACE" >&2
  exit 2
fi
GODOT_BIN="${GODOT_BIN:-godot}"
"$GODOT_BIN" --version
cd "$PROJECT"
"$GODOT_BIN" --headless --path game --script "$PROJECT/check_routes.gd"
"$GODOT_BIN" --headless --path game --script "$PROJECT/check_full.gd"
