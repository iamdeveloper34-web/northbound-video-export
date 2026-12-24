#!/bin/bash
# usage: render.sh piece-index...   (900-frame pieces into /dev/shm/p, 2 at a time)
mkdir -p /dev/shm/p; N=31570
printf '%s\n' "$@" | xargs -P2 -I{} bash -c 'a=$(( {}*900 )); b=$(( a+900 )); [ $b -gt '$N' ] && b='$N'; OMP_NUM_THREADS=1 python3 tf13.py r $a $b /dev/shm/p/t{}.mp4 >/dev/shm/p/log{} 2>&1 && mv /dev/shm/p/t{}.mp4 /dev/shm/p/{}.mp4'
