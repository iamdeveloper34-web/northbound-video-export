#!/bin/bash
# usage: join.sh out.mp4 a-b [a-b ...]  : joins piece ranges with their audio, no re-encode of the picture
out=$1; shift; J=/dev/shm/j; rm -rf $J; mkdir -p $J; n=0; :> $J/v.ts; :> $J/a.txt
for r in "$@"; do a=${r%-*}; b=${r#*-}
 for i in $(seq $a $b); do o=$(python3 -c "print(10+$n/30)"); ffmpeg -nostdin -v error -i /dev/shm/p/$i.mp4 -c copy -muxdelay 0 -muxpreload 0 -output_ts_offset $o -f mpegts -mpegts_flags +resend_headers - >> $J/v.ts || exit 1; n=$((n+$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 /dev/shm/p/$i.mp4 | tr -d ,))); done
 ffmpeg -nostdin -v error -y -ss $((a*30)) -i /home/claude/work/t13/audio.m4a -t $(((b-a+1)*30)) -c:a pcm_s16le $J/a$a.wav; echo "file $J/a$a.wav" >> $J/a.txt; done
if [ $# = 1 ] && [ "${1%-*}" = 0 ]; then A="-i /home/claude/work/t13/audio.m4a -c:a copy"; else A="-f concat -safe 0 -i $J/a.txt -c:a aac -b:a 192k"; fi
ffmpeg -nostdin -v error -y -fflags +genpts -i $J/v.ts $A -map 0:v -map 1:a -c:v copy -shortest -movflags +faststart "$out"; rm -rf $J; echo $n frames
