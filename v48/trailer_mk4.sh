set -e
R=/home/claude/northbound-video-export/foot/v48/raw; S=/home/claude/northbound-video-export/sfx/lib; cd /home/claude/work/trl
O6=/tmp/osw600.ttf; DJ=$(fc-match -f '%{file}' 'DejaVu Sans:bold')
V="fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,eq=contrast=1.06:saturation=0.95,format=yuv420p"
VT(){ echo "fps=30,$1split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3,eq=brightness=-0.12[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,setsar=1,format=yuv420p"; }
capf(){ printf "drawtext=fontfile=$DJ:text='%s':fontsize=26:fontcolor=white@0.92:x=48:y=h-64:box=1:boxcolor=black@0.55:boxborderw=10" "$1"; }
subf(){ printf "drawtext=fontfile=$O6:text='%s':fontsize=44:fontcolor=white:x=(w-tw)/2:y=h-190:box=1:boxcolor=black@0.72:boxborderw=16" "$1"; }
AF(){ if [ "$1" = X ]; then echo "aresample=48000,aformat=channel_layouts=stereo,volume=-6dB,afade=t=in:d=0.04"; return; fi; echo "aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=$1:TP=-2:LRA=9,afade=t=in:d=0.04,afade=t=out:st=$(python3 -c "print($2-0.08)"):d=0.08"; }
ENC="-c:v libx264 -preset veryfast -crf 18 -c:a aac -b:a 192k"
n=0; L=""
cut(){ # src ss dur vf caption loud [extra-input-flags]
  n=$((n+1)); ffmpeg -v error -y -ss $2 -t $3 -i $1 -vf "$4,$(capf "$5")" -af "$(AF $6 $3)" $ENC -t $3 s$n.mp4; L="$L s$n.mp4"; }
cutv(){ n=$((n+1)); ffmpeg -v error -y -ss $2 -t $3 -i $1 -filter_complex "$(VT "$4"),$(capf "$5")" -af "$(AF $6 $3)" $ENC -t $3 s$n.mp4; L="$L s$n.mp4"; }
cut "$(ls $R/h1_03_*)" 22.4 1.3 "crop=iw:ih*0.54:0:ih*0.23,$V" 'Explosion in Kerch, 18 Dec 2026 · CCTV via falconintel (monitoring)' -15
cut "$(ls $R/k4_01_*)" 3.8 1.2 "crop=iw*0.84:ih*0.84:iw*0.1:ih*0.14,$V" 'Blast in Kerch, 20 Dec 2026 · falconintel (monitoring)' -15
cut "$(ls $R/h3_01_*)" 5.0 1.0 "$V" 'Tanker Oris Sofi on fire off Sulina, 18 Dec 2026 · ARSVOM via Cuget Liber' -18
cutv "$(ls $R/h3_02_*)" 4.0 0.8 'scale=640:360,crop=iw*0.35:ih:iw*0.325:0,' 'Oris Sofi, 18 Dec 2026 · ZIUA de Constanța' X
cutv "$(ls $R/h3_03_*)" 6.4 0.9 'crop=iw*0.35:ih:iw*0.325:0,' 'Damage on the Oris Sofi, 18 Dec 2026 · ZIUA de Constanța' -18
cut "$(ls $R/CLIP1_*)" 17.32 2.45 "$V,$(subf '…are Russian drones…')" 'Nicușor Dan, Romanian President, Bucharest, 19 Dec 2026 · Romanian Presidency' -20.6
cutv "$(ls $R/r2_01_*)" 2.8 0.9 '' 'GMA Sultan after drone hit, off Sulina, 18 Dec 2026 · MaritimeBul via Türkiye Today' -18
cut "$(ls $R/h2_01_*)" 15.2 1.0 "crop=iw*0.84:ih*0.84:0:ih*0.16,$V" 'Romanian F-16 (archive), Mar 2026 · Romanian MoD / Observatorul Militar' -15
cut "$(ls $R/CLIP2_*)" 11.12 2.55 "$V,$(subf '…with the Kamerton hypersonic missile.')" 'Voice\: Andrei Belousov, Russian Defence Minister, Moscow, 17 Dec 2026 · Kremlin.ru' -20.6
GC='Claimed Geran-4 strike, Dnipropetrovsk Oblast, Dec 2026 · Russian channel (unverified)'
n=$((n+1)); ffmpeg -v error -y -ss 6.0 -t 0.9 -i $R/m4_01_*.mp4 -f lavfi -i anullsrc=r=48000:cl=stereo -map 0:v -map 1:a -vf "crop=iw*0.66:ih*0.66:0:ih*0.34,$V,$(capf "$GC")" $ENC -t 0.9 s$n.mp4; L="$L s$n.mp4"
n=$((n+1)); ffmpeg -v error -y -ss 10.7 -t 1.3 -i $R/m4_01_*.mp4 -f lavfi -i anullsrc=r=48000:cl=stereo -map 0:v -map 1:a -vf "crop=iw*0.66:ih*0.66:0:ih*0.34,$V,fade=t=out:st=0.95:d=0.35,$(capf "$GC")" $ENC -t 1.3 s$n.mp4; L="$L s$n.mp4"
for f in $L; do echo "file '$f'"; done > l4.txt
ffmpeg -v error -y -f concat -safe 0 -i l4.txt -c copy raw4.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 raw4.mp4)
IT=$(python3 -c "print(round($D-1.3,3))")
# documentary sound bed: low riser under everything, whooshes on cuts handled by riser, big impact on the crater
ffmpeg -v error -y -i raw4.mp4 -stream_loop -1 -i $S/riser.wav -i $S/impact_big.wav -i $S/radio_beep.wav -filter_complex \
"[1:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:$D,volume=-20dB,afade=t=in:d=1,afade=t=out:st=$(python3 -c "print($D-1.4)"):d=0.4[bed];\
[2:a]aresample=48000,aformat=channel_layouts=stereo,volume=-2dB,adelay=$(python3 -c "print(int($IT*1000))")|$(python3 -c "print(int($IT*1000))")[imp];\
[3:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:0.9,volume=-10dB,adelay=$(python3 -c "print(int(($IT-0.9)*1000))")|$(python3 -c "print(int(($IT-0.9)*1000))")[bp];\
[0:a][bed][imp][bp]amix=inputs=4:normalize=0:duration=first,alimiter=limit=0.89[a]" -map 0:v -map "[a]" \
 -c:v libx264 -profile:v high -pix_fmt yuvj420p -color_range pc -preset medium -crf 17 -r 30 -video_track_timescale 15360 -c:a aac -b:a 192k -ar 48000 -ac 2 trailer4.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 trailer4.mp4
ffmpeg -v error -y -i trailer4.mp4 -vf "fps=3,scale=400:-2,tile=8x6" -frames:v 1 sheet4.jpg
rm -f s*.mp4 raw4.mp4
