# 🔒 LOCKED: highlight style for objects and satellite images, Northbound AND Terrafile (owner, 24 Dec 2026)

Approved sample: `NB_highlight_sample.mp4` (28 s). Owner: "ye perfect hai", with one change: **no highlight on people.**
Where older notes differ (northbound-locked-rules.md B.5 corner brackets, channel-style-guide.md circles/brackets on B-roll), this file wins.
Only the look is shared. Topic, footage, script and music of the two channels stay separate.

## 1. NEVER highlight a person
- No freeze, no border, no cut-out, no blurred background around any person (leader, soldier, official, civilian).
- The clip of a person plays normally. The Rutte part of the sample (0:09–0:15) is NOT part of the style.
- The highlight is for things only: vehicles, weapons, radars, missiles, ships, aircraft, buildings, bridges, obstacles, places on satellite images.

## 2. Object in a video (freeze and explain)
1. The clip plays for about 1 s, then freezes on a clear frame with a small flash.
2. The background goes dark, blurred and almost grey. The object stays sharp and comes slightly forward with a soft shadow.
3. A white glowing border draws itself around the object's **exact outline** (never a box, circle or corner brackets).
4. The name tag opens: big name plus one short line on what it is (e.g. PANTSIR-S1 / RUSSIAN AIR-DEFENSE TRUCK).
5. If parts need explaining, they light up one by one: amber border on the exact part, the rest dimmer, a thin line to a small tag (e.g. RADAR / FINDS THE TARGET). About 1.5 s each, at most three parts, timed to the voice.
6. The object keeps moving forward very slowly, so the picture never looks stuck.
7. Everything closes and the same clip plays on.

## 3. Satellite image (exact motion graphics)
1. Before and after: older picture first, a bright line sweeps across and opens the newer one. Year tags at the top.
2. The old state gets a white border, the new or changed area a red border, each on its **real shape**, with a short tag.
3. Zoom from the wide picture into the sharpest picture of the same place, both lined up exactly.
4. The rest of the picture goes dark and only the area being discussed stays bright. One area at a time.
5. Size shown with a ruler that counts up. **Measure it from the map scale, never guess;** write "~" and round it.
6. Only real satellite images, never AI. Date and source in the caption, bottom right.
7. Label only what a source confirms. If it is our own reading of the picture, say so.

## 4. Tags and colours
- Dark navy box, Oswald Bold white, coloured bar on the side, opens from the bar. Same tag as the locked map style.
- White = whole object or old state. Amber = part being explained or information. Red = new or enemy site.
- Quiet sounds only: soft hit on the freeze, light marker on the border, soft tag sound.

## 5. When to use it
- Only where the script needs an explanation. Not on every scene: too many stops make viewers skip.
- Each freeze about 4–7 s in total. No object explained twice in one video.
- Names, ranges and numbers on the tags are checked against a source first.

## 6. Footage request (FT file)
- For each object to be explained: one clean, steady clip where the whole object is visible, 1080p or better, nothing in front of it, no logos.
- For each satellite scene: real images of the same place, before and after if possible, highest resolution, with date, source and link.

## 7. Build
- Code: repo `northbound-video-export`, folder `tools_highlight/` (`masks.py` traces outlines, `hl.py` draws the scenes, `mix.py` adds sound).
- Check the traced outline on a still before rendering.
