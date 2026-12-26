#!/usr/bin/env bash
# Downloads the public-domain texts the library is built from. Usage: build/fetch.sh [folder]
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; dest="${1:-$here/../sources}"; mkdir -p "$dest"; cd "$dest"
get(){ [ -d "$2" ] || git clone --depth 1 -q "$1" "$2" </dev/null; }
get https://github.com/HistoricalChristianFaith/Writings-Database hcf
while IFS=$'\t' read -r dir repo; do get "https://github.com/GITenberg/$repo" "$dir"; done < "$here/books.tsv"
[ -s bible_tree.json ] || curl -fsS -o bible_tree.json https://raw.githubusercontent.com/scrollmapper/bible_databases/master/formats/json/KJV.json
[ -s bsb.json ] || curl -fsS -o bsb.json https://raw.githubusercontent.com/scrollmapper/bible_databases/master/formats/json/BSB.json
echo "Texts are in $PWD"
