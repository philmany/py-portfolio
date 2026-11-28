#!/bin/sh
# Build previews/bandit-strip.jpg: every page of the PDF at 526px tall, joined left to right.
# Usage: tools/bandit-strip.sh path/to/bandit.pdf
set -e
T=$(mktemp -d); pdftoppm -png -scale-to-y 526 -scale-to-x -1 "$1" "$T/p"
convert "$T"/p-*.png +append -strip -interlace JPEG -quality 74 previews/bandit-strip.jpg
rm -rf "$T"
