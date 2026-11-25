#!/bin/bash
# Usage: bash render.sh            (renders NB06 = v24 by default)
#        bash render.sh v24 Northbound_Ep06
set -e
EP=${1:-v24}; OUT=${2:-Northbound_Ep06}
cd "$(dirname "$0")"
[ -e /home/claude/vid ] || bash setup.sh
command -v ffmpeg >/dev/null || bash setup.sh
N=$(nproc); echo "== $OUT: $N cores"
T0=$(date +%s)
# 1) voice for music ducking
ffmpeg -v error -y -i $EP/voice.mp3 -ac 1 -ar 16000 -f f32le $EP/voice.f32
# 2) footage frames
rm -rf $EP/cl && python3 $EP/frames.py
echo "== frames ready: $(( $(date +%s)-T0 ))s"
# 3) video in N parallel parts
E=$(python3 -c "import json;print(json.load(open('$EP/tl.json'))['END'])")
PARTS=$(python3 -c "
e=$E;n=$N;f=round(e*30);s=[round(f*i/n)/30 for i in range(n)]+[e]
print(' '.join(f'{s[i]}:{s[i+1]}' for i in range(n)))")
i=0; : > $EP/list.txt
for p in $PARTS; do i=$((i+1)); a=${p%:*}; b=${p#*:}
  node render24.js video $a $b $EP/r$i.mp4 > $EP/r$i.log 2>&1 &
  echo "file 'r$i.mp4'" >> $EP/list.txt
done
while [ $(jobs -r | wc -l) -gt 0 ]; do sleep 30; echo "   ... $(( $(date +%s)-T0 ))s, $(tail -qn1 $EP/r*.log 2>/dev/null | awk '{print $2}' | tr '\n' ' ')"; done
wait
ffmpeg -v error -y -f concat -safe 0 -i $EP/list.txt -c copy $EP/base.mp4
echo "== video done: $(( $(date +%s)-T0 ))s"
# 4) audio
python3 $EP/audio21.py && python3 $EP/bgm.py
ffmpeg -v error -y -i $EP/audio_sfx.m4a -i $EP/bgm.m4a -filter_complex "[0:a][1:a]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]" -map "[a]" -c:a aac -b:a 192k $EP/audio_final.m4a
# 5) final encode
ffmpeg -v error -y -i $EP/base.mp4 -i $EP/audio_final.m4a -map 0:v -map 1:a -c:v libx264 -preset medium -b:v 3600k -maxrate 6500k -bufsize 9000k -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $OUT.mp4
ls -la $OUT.mp4
echo "== total: $(( $(date +%s)-T0 ))s"
# 6) hand the video back (GitHub Release)
TAG="$OUT-$(date +%Y%m%d-%H%M)"
gh release create "$TAG" "$OUT.mp4" --title "$TAG" --notes "Rendered in Codespace ($N cores)" && echo "== UPLOADED: release $TAG"
echo ALL_DONE
