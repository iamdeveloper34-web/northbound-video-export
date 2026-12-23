# 🔒 LOCKED: map style for Terrafile AND Northbound (owner, 24 Dec 2026)

Approved sample: `TF_map_sample_LOCK.mp4` (27 s, TF12 lines). Owner: "isko .md main saved krein".
**Use on every map of both channels from now on.** Owner, later the same day: "nb ke liye bhi yahi style hoga", with real PNGs for aircraft, drones and equipment on both channels; Claude does the animation.
Where older notes differ on maps (channel-style-guide.md, TF handoff §10, northbound-style-guide.md "Locked visual style" 1–5, northbound-locked-rules.md B.4), this file wins. Everything else in the Northbound rules (script, cards, mix, titles) stays as it is.
Only the map look is shared. Topic, script, footage, music and links stay separate (nb-tf-separation-locked.md), and **each channel uses its own PNG files**.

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
- **Aircraft, drones, missiles, ships, launchers and radars are photo-real PNG cut-outs, not 3D models.**
- **The PNGs are AI-made** (owner, 24 Dec: real HD photos from above are hard to find). Muse makes them; Claude removes the background. **Every footage request (FT) file gets a PNG section with a ready AI prompt for each object** (see section 7).
- Claude makes all the movement: flight paths, banking, shadows, trails, missile launches, drone swarms, blasts, sensor cones.
- A number is shown as real objects (250 jets take off from the countries and form up).
- Unknown object: red disc with "?" and a red trail; the border line glows red and a ring spreads when it is crossed.
- Sensor cone, red lock brackets on the target, light-blue data line between aircraft, glowing missile trail, blast with a small camera shake.
- Aircraft scenes use a camera pitch of about 60–72°, because the PNGs are seen from above. All other maps stay nearly flat.
- Compared countries rise one by one when the voice names them.

## 5. Camera
- Hard cut with a small flash, fast push-in (about 1 s) with motion blur, then a slow drift. No still maps.

## 6. Build
- Code: repo `northbound-video-export`, folder `terrafile/mapkit/` (README inside). Scenes are in `main_lock.js`.
- Other regions need new satellite layers (`data2.py`) and borders; other countries need a flag image and an entry in `KEYS`.
- Show the owner a short sample before any full re-render.

## 7. PNG request (goes in every FT file)
- For each object: file name, exact type, view, and a ready AI prompt.
- **View from above, nose pointing up** for everything that flies on the map. Side view only for ships, submarines, launchers and radars.
- Base prompt: "Photorealistic [exact type and variant], seen exactly from directly above (top-down orthographic view), nose pointing up, whole aircraft visible and centred, in flight with landing gear up, accurate real-world shape and proportions, [country] air force markings, soft even daylight, plain light grey background, no shadow on the background, no text, no watermark, ultra sharp, 4:5 portrait, at least 2000 px high."
- **Check every AI image against real photos before use:** wing and tail shape, number of engines and fins, gear up, right country markings. Wrong type or wrong markings = make it again.
- Only for map objects. AI images never replace real footage and are never captioned as real photos.
- Uploading: YouTube "Altered or synthetic content" = **Yes** whenever AI PNGs are used. Description line: "Aircraft images on the maps are AI-made illustrations."
- If a PNG is missing or wrong, say so before building; do not swap in a different type.

## Status
- TF12 has **not** been re-rendered in this style yet; waiting for the owner's yes. The current TF12 file uses 2020 imagery (non-commercial licence) and should not be uploaded.
