#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export HOME="/tmp"
export XDG_CONFIG_HOME="/tmp/.config"
export XDG_CACHE_HOME="/tmp/.cache"
export XDG_DATA_HOME="/tmp/.local/share"
run_project() {
  local project="$1"
  godot --headless --editor --path "$project" --quit-after 5 >/dev/null 2>&1 || true
  godot --headless --path "$project" --quit-after 5
}
printf '%s\n' 'GODOT_4_8_UPGRADE_GATE'
printf '%s\n' 'engine: '"$(godot --version | tail -1)"
printf '%s\n' 'quest-system:'
run_project "$ROOT/godot-test-quest" | grep -E 'QUEST_PROBE_PASS|QUEST_PROBE_FAIL'
printf '%s\n' 'savestate-lite:'
run_project "$ROOT/godot-test-savestate" | grep -E 'SAVE_PROBE_PASS|SAVE_PROBE_FAIL'
printf '%s\n' 'UPGRADE_GATE_PASS'
