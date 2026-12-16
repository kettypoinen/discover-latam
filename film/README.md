# Film template

Each film is drawn by `film.js`, the same file every day. Only the content changes:

- `countries.mjs`: text, figures and sources per country (add the next day here, same fields)
- `flags.mjs`: the flag, drawn as simple shapes
- `build.mjs`: makes a film folder per country, with its route map taken from `episodes.json`
- `lint.mjs`: stills of every section, and a check for text that overflows or overlaps
- `render.sh`: render, sound and mix
- `music.flac`: the score (convert to `audio/music.wav`; it is transposed per country with `semitones`)

The scripts were written for a project folder with the template in `tpl/`, the Brazil film in `brazil-fintech/` and the page in `/home/claude/latam`; adjust those paths first. They use Playwright, d3-geo, topojson-client, world-atlas, ffmpeg and the Motion Reel skill's render, sfx and mix scripts.

To add a day to the page: `videos/dayNN.mp4`, `thumbs/dayNN.jpg` (frame at 5.7 s, 640 px wide) and one record in `episodes.json`.

## Daily automation helpers
- `setup.sh [repo] [workdir]` builds the work folder (default `/home/user/dias`): template link, music, map packages, path-fixed `build.mjs`/`render.sh`, `lint.mjs`, `live.mjs`.
- `hold.mjs pack N out.json` / `hold.mjs apply day.json` move one day's data (episode record, `countries.mjs` entry, `flags.mjs` line) between the repo and the holding artifact.
- `live.mjs` checks the live page: images, failed requests, video playback.
