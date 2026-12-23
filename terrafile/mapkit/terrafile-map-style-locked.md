# 🔒 LOCKED: Terrafile map style (owner, 24 Dec 2026)

Approved sample: `TF_map_sample_LOCK.mp4` (27 s, TF12 lines). Owner: "isko .md main saved krein".
**Use on every Terrafile map from now on. Terrafile only; Northbound keeps its own style.** Where older notes (channel-style-guide.md, TF handoff §10) differ on maps, this file wins.

## 1. Map look
- Real satellite map, seen from above (camera pitch about 80°, almost flat). Natural colours: real green/brown land, relief light and shadow on mountains, real sea depth.
- No glowing blue coastline, no blue colour grade, no neon.
- Country being discussed is filled with **its flag**, exactly inside its border, slightly raised, thin white border, soft shadow. Flag opacity about 80–85% (Russia about 65–70%), so the real ground shows through.
- Russia's flag is fitted to its western part, so white, blue and red are all visible.
- Countries not being discussed stay plain satellite with faint borders.
- Imagery: Sentinel-2 cloudless **2016 layer only** (CC BY 4.0). The 2018+ layers are non-commercial: do not use them. Small faint credit bottom right.

## 2. Names on the map
- Oswald Bold, white with dark outline, **printed on the ground**. The text never zooms by itself; only the camera moves.
- **Only the country being talked about**, and the name appears when the voice says it. No other countries, no sea names.

## 3. Screen text (keep it minimal)
- Only text that explains something. No extra headlines.
- Tag: dark box, Oswald Bold white, coloured bar on the left (yellow = info, red = target/enemy, blue = second friendly unit), thin line to the object. It opens from the bar.
- At most one bottom tag at a time, for date, source, "PATH APPROXIMATE" or "ILLUSTRATIVE".
- Big number on the map in the same Oswald style (e.g. "≈ 250 JETS"), counting up.

## 4. Explanation by animation
- 3D jets with shadows; they bank and fly real curved paths.
- A number is shown as real objects (250 jets take off from the countries and form up).
- Unknown object: red disc with "?" and a red trail; the border line glows red and a ring spreads when it is crossed.
- Sensor cone, red lock brackets on the target, light-blue data line between aircraft, glowing missile trail, blast with a small camera shake.
- Aircraft scenes may tilt the camera (about 40–55°) so the jets read as 3D. All other maps stay nearly flat.
- Compared countries rise one by one when the voice names them.

## 5. Camera
- Hard cut with a small flash, fast push-in (about 1 s) with motion blur, then a slow drift. No still maps.

## 6. Build
- Code: repo `northbound-video-export`, folder `terrafile/mapkit/` (README inside). Scenes are in `main_lock.js`.
- Other regions need new satellite layers (`data2.py`) and borders; other countries need a flag image and an entry in `KEYS`.
- Show the owner a short sample before any full re-render.

## Status
- TF12 has **not** been re-rendered in this style yet; waiting for the owner's yes. The current TF12 file uses 2020 imagery (non-commercial licence) and should not be uploaded.
