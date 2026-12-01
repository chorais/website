#!/usr/bin/env bash
set -euo pipefail

if (( $# > 1 )); then
    printf 'Usage: %s [port]\n' "$0" >&2
    exit 2
fi

repo_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
site_dir="$repo_dir/chorais/dist"
port="${1-8000}"

if [[ ! -f "$site_dir/index.html" ]]; then
    printf 'No generated HTML found. Run %s/scripts/generate-chorais.sh first.\n' "$repo_dir" >&2
    exit 1
fi

printf 'Starting Chorais at http://127.0.0.1:%s/ (Ctrl+C to stop).\n' "$port"
exec python3 -m http.server "$port" --bind 127.0.0.1 --directory "$site_dir"
