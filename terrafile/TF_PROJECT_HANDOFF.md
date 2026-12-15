# TERRAFILE (TF) — Project handoff (15 Dec 2026)

Upload this file to the new "Terrafile" project in Claude. It holds everything needed to keep making Terrafile videos in a separate chat from Northbound (NB).

## 1. Owner and working rules (apply to every TF chat)
- The owner is in Pakistan (PKT) and writes Roman Urdu. **Always reply in Roman Urdu.**
- **Never add, change, save or delete anything** (incl. project docs) without the owner's permission.
- Never delete the build kit, tools or cut clips. Keep the latest video; earlier videos may be deleted.
- Never download photos/clips of public figures yourself; the owner/Muse provide them. Crop only, never alter faces.
- Never enter passwords. Never share the owner's email.
- **Script spelling: real spellings only in the script. No phonetic respellings inside the script text** (the owner records the script as written; NB26 had to be cut because both were in it). If pronunciation help is needed, give a separate list.
- **Suggestion rule (titles + thumbnail text only):** always give TWO labelled options: (1) Claude's own judgment, (2) from the lessons file.
- Titles must be truthful and never more dramatic than the facts. Keep ≤ ~70 characters.
- Remind the owner to make the GitHub repo private after uploads.
- Don't re-render for small issues when the owner is in a hurry.
- If a file is >400 MB it can't be sent in chat. The owner can't download from GitHub releases. Options: split the original into 2 parts (lossless) or re-encode to ~395 MB. **The owner prefers original high quality** (TF04 was sent as 2 parts).

## 2. TF format
- Deeper explainers, **18–20 min, ~15,000 characters** of VO.
- **BD2 structure:** sensory cold open → 2 questions → story → bridges ("So that brings us back to our first question…") → "it would not be honest to stop here" counter-argument section → signals to watch → ending question → comments CTA → "subscribe to Terrafile".
- Check the recorded VO has the closing "subscribe to Terrafile" line (TF04's VO was missing it).
- Topic lane: NATO vs Russia / eastern flank, deeper than NB. NB and TF scripts stay different; only packaging lessons are shared.

## 3. Visual rules (shared with NB)
- Statement cards: screenshot with yellow-highlighted line, 6–7 s max each, max 6–7 per video. No composite/fake screenshots.
- Clips: max 2 uses each; no frozen tails; no out-of-context B-roll; no burned-in captions or logos (crop them); talking heads only on first mention.
- Every clip captioned bottom with what / where / date · source, plus "archive" / "illustrative" where applicable.
- Maps ~20–25% of runtime (Sentinel-2 EOX base).
- Chapter tags "1 · …" at each part.
- Thumbnail: TF uses `thumbtf.js` (no compass bug). Owner-supplied image; one big line not more dramatic than the facts. "Altered or synthetic content" = Yes for AI images.

## 4. Build pipeline (repo: github.com/iamdeveloper34-web/northbound-video-export)
- Episode folders: `tf01`, `tf02`, `tf03`, `tf04`. Footage: `foot/tf0X/` (raw in `foot/tf0X/raw/`, gitignored). VO: `tf0X/voice.mp3`.
- Footage: Muse uploads to Google Drive parent folder `1B8MTV_7Fjzb7VBBpdVpHSxxnT4M2mInG`, one subfolder per episode, zip parts + `00_*_SOURCES*.txt`. Read the SOURCES notes (dates, archive warnings) before cutting.
- Steps:
  1. STT the VO (word timings) → `asr.json`.
  2. Cut clips with `cut45.py` (families of 2 letters + number; crop tuple (w,h,x,y) to remove logos/subtitles; ONLY filter takes full clip names like `os1`).
  3. QA grid of every clip; delete clips with logos, text, talking heads.
  4. `scenes45_maps.js` (maps), `seq45.py` (B/M/C/T lines), `gen45.py` (CAPS captions per family, POOL of neutral families, VO end time).
  5. Build: `cat head40.js scenes45.js > body45.js; python3 anch40.py; cat pre.part adm40.part hl40.part nb11fx.part radar.part body45.js post.part > scene45.js; cd ..; EP=tf0X node render24.js dump` (run gen + build twice). Target: 0 NOCLIP, cards ≤ 7 s.
  6. Regenerate `al` list in `index.html` (asset names without extension, single quotes).
  7. Stills QA (`node render24.js stills <times>`), fix, then cloud render: edit `jobs/render.json` `{"ep":"tf0X","out":"Terrafile_0X","parts":16,"rev":+1}`, push, `gh run watch`.
  8. Per-second QA of the render (contact sheets + blackdetect/freezedetect), then deliver.

## 5. Status
- **TF03** "Europe's Biggest Nuclear Plant…": delivered (title typo "Nuclear Plan" once; fixed in later text).
- **TF04** "Russia Told NATO To Leave Eastern Europe — NATO Is Doing The Opposite": rendered (18:30), QA passed, delivered as 2 original-quality parts. Owner's upload title: "Russia Just Repeated the Ultimatum That Started the War"; thumbnail "NATO DIGS IN ON RUSSIA'S BORDER" (AI image with Rutte, synthetic = Yes). Description + chapters (0:00 / 1:46 / 4:29 / 7:53 / 13:48 / 17:16) given in chat; kit in `terrafile/TF04_upload.txt`.
- TF channel data (Dec 5–13): CTR ~7%, AVD ~6:16, 79% Suggested. TF02 retention 38% — the TF script pattern works; keep it.

## 6. Older doc to note
`claude/channel-style-guide.md` in the old project is the Nov 2026 TF guide (Mission Fortified era, 12–15 min, phonetic spellings). **Parts are outdated**: channel is now Terrafile, length 18–20 min, and NO phonetic spellings in the script. Use this handoff where they conflict.

## 7. Competitors (scan 14 Dec 2026)
- **Battlefield Debrief 2 / States Insight / World Exposed / Warzone Insight** (TF-length, 16–20 min) look like one network that cross-posts with YouTube Collaborations. TF's BD2 structure is modelled on Battlefield Debrief 2.
- **Their thumbnails:** text is a 2–3-word emotional line, NOT the title ("GERMANY HAD ENOUGH", "THIS IS SERIOUS", "ZELENSKY GOES ALL OUT"), with a big Putin/leader face and flag-shaped country maps.
- **Their title formula:** "[Actor] Just [did something]… [hidden payoff]". Do NOT copy their overclaims ("Russia Is Collapsing").
- **The War Report** (NB-length, 8–11 min) did the Japan hypersonic topic: 547k in 2 days ("Why Japan Just deployed Hypersonic Missiles 155 Miles From Russia"; thumbnail "JAPAN JUST SNAPPED" + "HYPERSONICS DEPLOYED!").
- Idea (not done yet): NB ↔ TF collab videos with YouTube Collaborations.
- Old TF benchmark (Nov 2026): "Beyond Military" channel — satellite maps, dashed routes, unit icons, real military footage.

## 8. Studio data (TEMP, 14 Dec 2026)
- TF channel Dec 5–13: 405 views; CTR 7.05%; AVD 6:16; 79% Suggested. TF02 (Ust-Luga port + NATO, retitled): CTR 7.23%, AVD 6:27 of 16:48 (38%).
- NB (sister channel) 28 days: CTR 9.68%, AVD ~35%; top hits are direct NATO flashpoints (Poland missiles 95.7k, Kaliningrad skies shut 36.4k, Russian ship burning in NATO waters 29.7k). Middle East / "nuclear pact" topics flop (CTR ~5%).
- Weaknesses: very few returning viewers (2.6%) → add a closing line pointing to a related video + end screen; retention ~35% → check where the graph drops before changing the hook.

## 9. Script pattern in detail (TF04 = reference script; upload `TF04_eastflank_VO.txt` with this file)
1. **Sensory cold open** (day, place, person, what was said) — every line a concrete, sourced fact. Don't invent scenes (TF04's "conference room in Vienna" opening was inaccurate: the demand was an interview to RIA Novosti).
2. "So two questions hang over … tonight." → Question 1 + Question 2 (on-screen chips QUESTION 1 / QUESTION 2).
3. "To answer both, we have to start with the last time…" → history section with dates and numbers.
4. Each section ends with a bridge: "So that brings us back to our first question." / "So that brings us to our second question."
5. **"Now, it would not be honest to stop here."** → the other side's strongest argument (e.g. 1997 NATO–Russia Founding Act), then the counter-answer, then 2–3 honest caveats.
6. "Which leaves three signals worth watching." → First / Second / Third, each concrete and checkable.
7. Ending question ("So here is the question…"), "Tell us what you think in the comments.", then "subscribe to Terrafile" line.
- Every number names its source in the same sentence; unconfirmed = said as unconfirmed.
- Real spellings only (no phonetics in the script).

## 10. Video style (what the TF04 render looks like)
- 1920×1080, film grade + light vignette, bottom-left caption on every clip, "LIVE FEED" HUD tag (template), chapter tags "1 · THE LAST TIME", amber/cyan chips.
- Maps: Sentinel-2 satellite base, countries filled with their flags (lift), neon dashed arrows, pins with leader-line labels, rings, bar charts with counters, icon PNGs (troops, launchers, planes), one bottom tag label at a time. Whoosh only at section starts.
- Cards: website screenshot cropped, key line yellow-highlighted, on dark background with source · date header.
- TF04 split: ~24% maps, ~4% cards, rest B-roll. Scene changes every ~2–4 s.

## 11. Code reference
**seq45.py helpers**
- `P('fam|fam')` = pool of neutral families for fill
- `B('phrase','clip',extra,whoosh)` = clip starting at that phrase (extra = `T('1 · TITLE')` chapter tag or `CH('QUESTION 1','C.amber')` chip)
- `M('phrase')` = use the map scene anchored at that phrase
- `C('phrase','img_ss_key',None,None,'','','amber|cyan','Source · date')` = statement card
- `ST(...)` = still image
- Phrases must match the VO text word for word and in order (checked by anch40 / findw).

**gen45.py**
- `CAPS={'fam':'What, where, date (archive) · Source'}` caption per family. Family names letters only (regex [a-z]+; "s4" breaks it).
- Splits a phrase when it is longer than 3.35 s and ≥4 words into ceil(d/3.0) shots, at real word times (TM/TT from tm.json).
- Set the VO end time (e.g. 1110.78) for each episode.

**scenes45_maps.js helpers** (example: `S('She even offered a model.',[24,53,4.4,4.7],(t,l,s)=>{ ... })` — [lon,lat,zoom start,zoom end])
- `liftId(id,t,t0,col,{flag})`, `liftKal`, `pin9(ll,'NAME',t,t0)`, `ring9(ll,R,t,t0,col)`, `neon([a,b],t,t0,dur,col,{w,dash})`, `mover(icon,lls,t,t0,dur,col)`, `icon3(key,ll,w,t,t0,{lab,col})`, `bars9(items,t,t0,x,y,{bw,hmax})`, `tagLbl(text,W/2,H-150,YL,A(t,t0,.3))`, `bigLbl`, `xmark`, `boom`, `counter`, `pr(ll)`.
- Add places with `Object.assign(P9,{key:[lon,lat]})`. Don't reuse const `ROUTE` (exists in pre.part).
- Watch label overlaps (icon3 label sits below the icon; draw a tagLbl above instead if two are close).
- `terms.json` = where each map ends (terminator phrase); delete an entry if it is mid-sentence or not found.

**Tiles**: `echo '[]' > tiles.json; EP=tf0X node tf0X/tiles30.js` → need_tiles.json; fetch missing to `v12/tiles_b/{z}/{x}/{y}.jpg` from `https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2020_3857/default/g/{z}/{y}/{x}.jpg`; then copy need_tiles.json → tiles.json.

**Cards**: crop the screenshot, multiply the key line with a yellow rect (255,226,40), pad to 1.85 white, resize to 1332×720, save `tf0X/assets/img_ss_*.jpg`. Max 7 s on screen: add a B() split before/after if longer.

**Drive download**: list a public folder via `https://drive.google.com/embeddedfolderview?id=FOLDERID` (parse `file/d/(ID)/view.*?flip-entry-title">(name)`); download with `https://drive.usercontent.google.com/download?id=ID&confirm=t`. The Drive connector cannot upload files > 7 MB.

**QA**: per-second sheets `ffmpeg -i out.mp4 -vf "blackdetect=d=0.5:pix_th=0.08,freezedetect=n=0.003:d=2.5,fps=1,scale=240:135,drawtext=text='%{eif\:t\:d}',tile=8x6" sheet%02d.jpg`. Check: captions match what is shown, no logos/subtitles, no out-of-context clips (e.g. plain clouds), cards ≤ 7 s.

**Cloud render**: `jobs/render.json` → push → `gh run watch <id> --exit-status --interval 30`; failed part → `gh run rerun <id> --failed`; release URL via `gh api repos/iamdeveloper34-web/northbound-video-export/releases --jq '.[0].assets[0].browser_download_url'`.

**Thumbnail**: `node thumbtf.js "TEXT" <out>/A <src.jpg>` → A_HD.jpg (1920×1080) + A.jpg (1280×720). Owner image + white bottom banner + red BREAKING tab + one big black line (TF version has no compass bug).

**Lost-disk tip**: the cloud workspace is small (~1 GB free with raw footage). Delete stills folders and old small re-encodes first; ask before deleting raw footage or videos.
