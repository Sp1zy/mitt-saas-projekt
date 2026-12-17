#!/usr/bin/env bash
# Turn one or more video clips into the numbered WebP frames a scroll film plays.
# Clips are joined in the order given (shot 1, shot 2, ...), so the camera move
# continues across them. Writes a desktop set (1600 px) and a phone set (960 px).
#
#   scripts/make-frames.sh <out-dir> clip1.mp4 [clip2.mp4 ...]
#   FPS=24 scripts/make-frames.sh public/showcase/halo-residences/frames/rise shots/01.mp4 shots/02.mp4
#
# Then set RISE_FRAMES.count in halo.js to the number it prints.
# Rough budget: 24 fps x 12 s = ~290 frames, ~25 MB desktop / ~9 MB phone at quality 70.
set -euo pipefail

[ $# -ge 2 ] || { sed -n '2,10p' "$0"; exit 1; }
out=$1; shift
fps=${FPS:-24}
quality=${QUALITY:-70}
ffmpeg=${FFMPEG:-$(command -v ffmpeg || echo "$HOME/.hermes/tools/ffmpeg-9.0.1-darwin-arm64/ffmpeg")}

mkdir -p "$out/mobile"
rm -f "$out"/*.webp "$out"/mobile/*.webp

n=1
for clip in "$@"; do
    # 16:9 centre crop, then scale. Frames are numbered on from the previous clip.
    for spec in "1600:$out" "960:$out/mobile"; do
        w=${spec%%:*}; dir=${spec#*:}
        "$ffmpeg" -loglevel error -i "$clip" \
            -vf "fps=$fps,crop='min(iw,ih*16/9)':'min(ih,iw*9/16)',scale=$w:-2:flags=lanczos" \
            -c:v libwebp -quality "$quality" -start_number "$n" "$dir/%04d.webp"
    done
    n=$(( $(ls "$out"/*.webp | wc -l) + 1 ))
    echo "  $clip -> frames up to $((n - 1))"
done

count=$(ls "$out"/*.webp | wc -l | tr -d ' ')
echo "Done: $count frames in $out ($(du -sh "$out" | cut -f1) incl. phone set)"
echo "Set RISE_FRAMES.count = $count in halo.js and raise its ?v= in index.html."
