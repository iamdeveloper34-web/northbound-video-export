# Terrafile map kit (locked style, 24 Dec 2026)
Style rules: project doc `claude/terrafile-map-style-locked.md`. The look is used on both channels; PNGs, footage and music stay separate. Aircraft are photo-real PNGs, they are AI-made cut-outs in a/top_*.png (cutout.py removes the background, cutout_prep.py finishes them).

1. `python3 sdf.py` once (makes the ~195 MB border files `a/sd*.bin`, not in git).
2. Stills: `node render.js s 1.2 5.4 9.5` -> `t/L*.jpg`
3. Video: `node render.js v <startFrame> <endFrame> out.mp4` (30 fps, no sound). Two processes in parallel is fine.

- `main_lock.js`: scenes (`SC`), camera paths, names, tags, aircraft moves. Edit this per episode.
- `world_lock.js`: engine (ground, flags on countries, 3D jets, camera).
- `data2.py`: rebuilds the satellite layers for another region (Sentinel-2 2016 layer only, CC BY 4.0).
- Current data covers 62W-78E, 30-76N; sharp close-ups 11-38E, 55.6-65.2N. Countries: FI SE NO DK RU DE FR GB.
- Needs Playwright at /opt/npm-tools (see the first line of render.js).
