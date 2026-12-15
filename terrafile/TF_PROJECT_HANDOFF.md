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
