cd /home/claude/dias; export PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers; SK=/mnt/skills/plugin-files/d92346f7-5140-4ddb-b284-a3b42995e5b0/skills/motion-reel/scripts; mkdir -p new
for n in "$@"; do F=c0$n; C=$(node -e "import('./tpl/countries.mjs').then(m=>console.log(m.default[$n].country+'|'+m.default[$n].semitones))"); NAME=${C%|*}; ST=${C#*|}
P=$(python3 -c "print(2**($ST/12))"); ffmpeg -v error -y -i brazil-fintech/audio/music.wav -af rubberband=pitch=$P -ar 48000 -c:a pcm_s16le $F/audio/music.wav
node $SK/render.mjs --film $F --format 16x9 --video-only --fps 30 --workers 3 2>&1 | tr '\r' '\n' | tail -1
node $SK/render.mjs --film $F --hits >/dev/null && node $SK/sfx.mjs $F >/dev/null && node $SK/mix.mjs $F | tail -1
cp out/$F/final.mp4 "new/33 Dias - Day 0$n - $NAME.mp4" && rm -f out/$F/video*.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate:format=duration,size -of compact out/$F/final.mp4 | tr '\n' ' '
ffmpeg -v error -y -i out/$F/final.mp4 -vf "select='not(mod(n\,75))',scale=480:-1,tile=7x7" -frames:v 1 out/$F/check.png
ffmpeg -hide_banner -i out/$F/final.mp4 -af ebur128=peak=true,silencedetect=n=-45dB:d=0.7 -f null - 2>&1 | grep -E "silence_|I:|Peak:" | tail -3 | tr '\n' ' '; echo "== $NAME done"; done
