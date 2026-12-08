#!/usr/bin/env bash

set -euo pipefail

REPO_DIR="$(git rev-parse --show-toplevel)"

if ! command -v bun >/dev/null 2>&1; then
    if command -v brew >/dev/null 2>&1; then
        brew install bun
    else
        echo "Bun is required. Install it from https://bun.sh/" >&2
        exit 1
    fi
fi

cd "$REPO_DIR"
bun install
