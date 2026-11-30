#!/usr/bin/env bash
# Compress images/videos under public/ in place.
#  - Max width 1920
#  - Video H.264 ~2Mbps, faststart, audio aac 128k
#  - Images: jpg q=4 / webp q=80 / png max compression / gif palette re-encode

set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PUB="$ROOT/public"
LOG="$ROOT/scripts/compress-media.log"
TMP_DIR="$ROOT/.compress_tmp"
mkdir -p "$TMP_DIR"
trap 'rm -rf "$TMP_DIR"' EXIT

echo "=== Media compression started: $(date) ===" | tee -a "$LOG"

VF="scale='min(1920,iw)':-2"

human_size() {
  numfmt --to=iec --suffix=B "$1" 2>/dev/null || ls -lh "$1" | awk '{print $5}'
}

compress_one() {
  local f="$1"
  local ext="${f##*.}"
  ext="$(echo "$ext" | tr '[:upper:]' '[:lower:]')"
  local orig_sz
  orig_sz="$(stat -c%s "$f" 2>/dev/null || stat -f%z "$f" 2>/dev/null)"
  local tmp="$TMP_DIR/tmp_${RANDOM}_$(basename "$f")"

  case "$ext" in
    mp4|mov|webm)
      ffmpeg -v error -y -i "$f" \
        -vf "$VF" \
        -c:v libx264 -crf 24 -preset slow \
        -c:a aac -b:a 128k \
        -movflags +faststart \
        "$tmp" || { local rc=$?; rm -f "$tmp"; echo "FAIL  $f (rc=$rc)" | tee -a "$LOG"; return; }
      ;;
    *)
      return
      ;;
  esac

  local new_sz
  new_sz="$(stat -c%s "$tmp" 2>/dev/null || stat -f%z "$tmp" 2>/dev/null)"

  if [ "$new_sz" -lt "$orig_sz" ]; then
    mv "$tmp" "$f"
    local pct=$(( 100 - new_sz * 100 / orig_sz ))
    echo "OK    $f : $(human_size "$orig_sz") -> $(human_size "$new_sz") (-${pct}%)" | tee -a "$LOG"
  else
    rm -f "$tmp"
    echo "SKIP  $f" | tee -a "$LOG"
  fi
}

export -f compress_one human_size
export VF LOG TMP_DIR

find "$PUB" -type f \( \
  -iname "*.mp4" -o -iname "*.mov" -o -iname "*.webm" \
\) | while read -r file; do
  compress_one "$file"
done

echo "=== Finished: $(date) ===" | tee -a "$LOG"
