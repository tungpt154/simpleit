# Đông Hồ Folk Woodblock — our demo

One example among many. Don't reuse its story, arc, shots, props or timings.

Demo: *A printed sheet* (21 s, 1080×1920) · `test.mp4` · source in [`demo/`](demo/)

## Story & structure

One print of Làng Đình Sinh (an elder in a turban sitting on a mat before the communal house, three villagers queueing with letters, a banyan, a bamboo hedge, a sun) is printed block by block in front of us, read, looked into, and lifted off the sheet until only the red stamp remains. No narration; one caption slip stands in for the subtitle design.

Native moves spent: printing block by block (1.0–4.2 s), paper is the white (the lift-off, 17.9–19.3 s), and a stamp-alone ending (19.5 s).

## Every change on screen

| # | Change | Where it can be seen |
|---|---|---|
| 1 | Giấy điệp, flat blocks, thick carved line | 0–1.0 s (bare paper); 14.4–16.4 s (grain, speckles, misregistration at 3.2–3.6×) |
| 2 | Five natural pigments, overprints | 1.0–4.2 s (each ink lands); 14.4–16.4 s (teal tray over the red mat; yellow ground) |
| 3 | Plump round figures | 4.2–17 s (child, woman in a wide hat, man in a conical hat, elder) |
| 4 | Horizontal plaque, caption slip, stamp | 5.0–5.85 s (plaque, stamp pressed); 7.4–12.4 s (caption); 19.5 s (stamp) |
| 5 | Vietnamese-leaning sound | đàn tranh from 1.6 s; flute 6.0–12.2 s and 16.4–19 s; mõ pulse 6–13 s; small gong 5.6 s; hand drum 12.75–17.5 s; glide 17.9 s; one low đàn tranh note 19.5 s then silence |

## Shots

| Beat | Camera |
|---|---|
| Opening | Locked on a bare sheet; the print is printed in front of us |
| Reading | Locked, then a very slow push (1.00 → 1.10) toward the elder |
| Medium | Crash-zoom (13–14.4 s) to 3.2×, held with a slight drift to 3.55× (14.4–16.4 s) |
| Return | Pull-back to 1.0 (16.4–17.9 s), easing out |
| Ending | The print peels away; hold on the stamp alone, silence |

Characters step at 8 fps in three poses; the camera moves on ones (24 fps).

## Palette

đen `#201d1b` · đỏ `#c53a28` · vàng `#e6b62b` · xanh `#2f7d6d` · paper `#eee8d6`.

## Score

D minor pentatonic (D F G A C). Each block's landing is a đàn tranh note (D4, A3, F4, G4, D5); a mõ pulse and a quiet wood tick carry the slow push; two flute phrases (6.0–12.2 s); gong and hand drum with a tremolo swell for the crash-zoom; almost nothing in the look-into (two high notes); flute and accelerating mõ in the pull-back; a modelled single-string glide (an approximation of the đàn bầu) as the print lifts; one low note under the final stamp, then absolute silence.

## Other files

- `cast-sheet-1.jpg`, `cast-sheet-2.jpg`: model sheets of the fixed cast of *Chuyện làng Đình Sinh* (`demo/cast.js`).
- `engineering-frame.jpg`: the back of the sheet, with the series' first technical concept (`demo/pages.js`).
- `sh demo/pages.sh` rebuilds these three images.

## Build notes

- `print.js` adapted from the ukiyoe demo engine. New: giấy điệp, `carve()` defaults (thick, nearly even), plaque, subtitle slip, stamp.
- `scene.js`: `shape()` carves the area out of every block beneath, then colours and outlines it. `rect()` and `sharp: true` for ruled shapes (curve smoothing rounds corners).
- Three poses are drawn into three sets of blocks and cycled at 8 fps, so the carving stays correct in every frame.
- The lift-off maps its progress onto the reveal masks' useful range (≈ .12–.8): the masks barely change near the ends, and a linear map made the print hang and then vanish.
- `sh demo/build.sh`: events → mix → video → mux (−14 LUFS, grain 0) → poster.

## Not verified

The traditional printing order (key line first, as drawn here) and the flatness of colour on historical prints are design choices; the sources read do not state them. See `CHANGES.md`.
