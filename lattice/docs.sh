#!/bin/sh
# Lattice documentation helper for project developers.
#
# The generator (DOCS-V1) reads the lattice, chorais and website repositories
# and writes generated content only into lattice/design-concerns/generated/
# docs-v1 (graph) and website/lattice/generated/ (static site).
#
# Usage:
#   ./docs.sh regenerate [extra generate.mjs arguments...]
#       Regenerate the graph and static site. Requires Node.js 18+.
#
#   ./docs.sh serve [port]
#       Start a local HTTP static server over website/lattice/generated/.
#       Regenerates first if the site has not been generated yet.
#       Default port: 8768.
#
#   ./docs.sh serve --fresh [port]
#       Regenerate, then serve.
#
#   ./docs.sh test
#       Run the generator's acceptance tests.
#
#   ./docs.sh verify
#       Regenerate, then run the acceptance tests.
#
#   ./docs.sh help
#       Show this help.
#
# Repository layout expectation: the website, lattice and chorais repositories
# checked out alongside one another (the script's grandparent directory is the
# common root). See README.md for the alternative-root generator arguments.

set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
WEBSITE_ROOT=$(CDPATH= cd -- "$SCRIPT_DIR/.." && pwd)
REPOS_ROOT=$(CDPATH= cd -- "$WEBSITE_ROOT/.." && pwd)
LATTICE_ROOT="$REPOS_ROOT/lattice"
CHORAIS_ROOT="$REPOS_ROOT/chorais"
GENERATED="$SCRIPT_DIR/generated"
DEFAULT_PORT=8768

fail() {
    printf 'error: %s\n' "$1" >&2
    exit 1
}

check_repos() {
    [ -f "$SCRIPT_DIR/generate.mjs" ] || fail "generate.mjs not found next to docs.sh"
    [ -d "$LATTICE_ROOT/design-concerns" ] || fail "lattice repository not found at $LATTICE_ROOT (expected website, lattice and chorais repositories alongside one another)"
    [ -d "$CHORAIS_ROOT" ] || fail "chorais repository not found at $CHORAIS_ROOT"
}

node_major() {
    node -p 'process.versions.node.split(".")[0]'
}

regenerate() {
    check_repos
    command -v node > /dev/null 2>&1 || fail "Node.js is required (18 or later)"
    [ "$(node_major)" -ge 18 ] || fail "Node.js 18 or later is required; found $(node -v)"
    cd "$WEBSITE_ROOT"
    printf 'Regenerating Lattice documentation (graph: lattice/design-concerns/generated/docs-v1, site: lattice/generated)...\n'
    node lattice/generate.mjs "$@"
    printf 'Done. Site root: %s\n' "$GENERATED"
}

serve() {
    fresh=0
    if [ "${1:-}" = "--fresh" ]; then
        fresh=1
        shift
    fi
    port=${1:-$DEFAULT_PORT}
    case "$port" in
        ''|*[!0-9]*) fail "port must be a number: $port" ;;
    esac

    if [ "$fresh" -eq 1 ] || [ ! -f "$GENERATED/index.html" ]; then
        regenerate
    fi

    if command -v python3 > /dev/null 2>&1; then
        PY=python3
    elif command -v python > /dev/null 2>&1; then
        PY=python
    else
        fail "python3 (or python) is required to serve the static site; alternatively open $GENERATED/index.html via any static file server"
    fi

    printf 'Serving Lattice documentation at http://127.0.0.1:%s/lattice/generated/ (Ctrl-C to stop)\n' "$port"
    exec "$PY" -m http.server "$port" --bind 127.0.0.1 --directory "$WEBSITE_ROOT"
}

run_tests() {
    check_repos
    command -v node > /dev/null 2>&1 || fail "Node.js is required (18 or later)"
    cd "$WEBSITE_ROOT"
    node --test lattice/generate.test.mjs
}

case "${1:-help}" in
    regenerate) shift; regenerate "$@" ;;
    serve) shift; serve "$@" ;;
    test) run_tests ;;
    verify) regenerate; run_tests ;;
    help|*) sed -n '2,30p' "$0" | sed 's/^# \{0,1\}//' ;;
esac
