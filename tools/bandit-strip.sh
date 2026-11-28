#!/bin/sh
# Build previews/bandit-strip.webp: every page of the PDF at 526px tall, joined left to right.
# Usage: tools/bandit-strip.sh path/to/bandit.pdf
set -e
T=$(mktemp -d); pdftoppm -png -scale-to-y 526 -scale-to-x -1 "$1" "$T/p"
convert "$T"/p-*.png +append -quality 72 -define webp:method=6 previews/bandit-strip.webp
rm -rf "$T"
