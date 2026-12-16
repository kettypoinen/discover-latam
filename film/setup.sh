#!/usr/bin/env bash
# Builds the work folder (set REEL=/path/to/render-scripts if the motion-reel skill is not installed) for the film template: bash film/setup.sh [/path/to/repo] [/path/to/workdir]
# Afterwards: cd WORK && node build.mjs N && node lint.mjs cNN && bash render.sh N
set -e
R=$(cd "${1:-$(dirname "$0")/..}" && pwd); W=${2:-/home/user/dias}
# render scripts: $REEL (a folder holding render.mjs, sfx.mjs, mix.mjs, pw.mjs) or the installed motion-reel skill
SK=${REEL:-$(dirname "$(find / -path '*motion-reel/scripts/render.mjs' -not -path '/proc/*' 2>/dev/null | head -1)")}
[ -f "$SK/render.mjs" ] || { echo "motion-reel skill scripts not found"; exit 1; }
mkdir -p "$W" && cd "$W"
ln -sfn "$R/film" tpl
[ -d brazil-fintech ] || cp -a "$R/film/example-brazil" brazil-fintech
mkdir -p brazil-fintech/audio new out
[ -f brazil-fintech/audio/music.wav ] || ffmpeg -v error -y -i "$R/film/music.flac" -ar 48000 -c:a pcm_s16le brazil-fintech/audio/music.wav
[ -d node_modules/d3-geo ] || { [ -f package.json ] || npm init -y >/dev/null; npm install --silent d3-geo topojson-client world-atlas; }
PW=$(node -e "console.log(require.resolve('playwright'))" 2>/dev/null || ls -d /opt/node-tools/node_modules/playwright 2>/dev/null || true)
[ -e node_modules/playwright ] || ln -s /opt/node-tools/node_modules/playwright node_modules/playwright
sed -e "s#'./countries.mjs'#'./tpl/countries.mjs'#" \
    -e "s#/home/claude/latam/episodes.json#$R/episodes.json#" \
    -e 's#f = `c0${n}`#f = `c${String(n).padStart(2, "0")}`#' "$R/film/build.mjs" > build.mjs
cp "$R/film/lint.mjs" lint.mjs; cp "$R/film/live.mjs" live.mjs
sed -e "s#cd /home/claude/dias#cd $W#" -e "s#SK=[^;]*#SK=$SK#" \
    -e 's#F=c0\$n#F=c$(printf %02d $n)#' -e 's#Day 0\$n#Day $(printf %02d $n)#' "$R/film/render.sh" > render.sh
grep -q "tpl/countries" build.mjs && grep -q padStart build.mjs && grep -q "printf %02d" render.sh && echo "work folder ready: $W (skill: $SK)"
