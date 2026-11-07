# Đông Hồ Folk Woodblock · Tranh khắc gỗ Đông Hồ — Style Prompt

Based on Ukiyo-e (ukiyoe) from Lemo-Opuscar.
Default size: 1080×1920.

> Vietnamese folk woodblock prints in the Đông Hồ tradition brought to life: flat blocks of natural pigment on shell-dusted paper, a thick carved black line, plump round figures, and a camera that moves over the print like a hand turning a hung sheet.
> References (grammar only): the folk prints of Đông Hồ village in Bắc Ninh province: subjects from daily life, festivals and sayings; one outline block plus several colour blocks; natural pigments on *giấy điệp*. Never reproduce a specific famous print (no copy of any named composition or character), and never copy its figures. Do not name the references in the film.

## 1. Essence, and what it is not

Every shot is **a complete woodblock print**: a sheet of giấy điệp (dó paper brushed with crushed shell), a thick + thin ink border, flat areas of colour printed from separate blocks, a thick carved black key-block line on top, a horizontal title plaque and a small red square stamp (ấn). The world is flat on purpose. Depth comes from overlap, stacking and scale, never from perspective rendering, lighting or shading.

What makes it read as *printed* rather than *vector*:
- **Paper** is always visible: warm off-white, long soft broom streaks, pearly flecks of shell that catch the light, fibres.
- **Each colour is its own block**, slightly **out of register** (1.5–2.5 px at 1080 wide) with the key line; where two inks overlap they mix.
- Large colour areas show **woodgrain**, **rubbing** (uneven ink density) and **speckles** where the ink did not take.
- **No gradients at all.** Every area is a flat block; the only "shading" is carved white line.

Not Japanese ukiyo-e (no bokashi, no kanji, no fine tapering line, no landscapes of tiny figures), not a flat vector illustration with a paper overlay (no woodgrain, no misregistration, no carved-out blocks), not a hand-painted wash.

## 2. Materials & rendering

- **The sheet is the frame** (portrait 1080×1920): the print fills the screen inside a thick (≈8 px) + thin (≈2.6 px) ink border with a paper margin beyond. **Everything is printed inside the border**: clip all blocks to it.
- **Giấy điệp**: base off-white `#eee8d6` with low fbm mottling (±8 levels); 150–200 long, slightly curved **broom streaks** (lighter and darker paste, α 0.02–0.10, angles within ±14° of horizontal, 8–34 px wide) plus fine bristle lines; light fibres; **điệp flecks**: ~16 000 tiny flakes (1–3 px, a few 3–6 px) in white, faint lilac, faint green and faint pink at α 0.45–0.95; a soft warm vignette at the edges. The paper is the white of the print.
- **Blocks**: draw each colour group (K key line, R red, Y yellow, G teal) into its own offscreen canvas, cached once. Composite the colour blocks with `multiply` (α ≈ 0.96) so overlaps mix, each with a small fixed registration offset (1.5–2.5 px, a different direction per block); the key block goes on top with `source-over`.
- **Carving rule**: an opaque shape **carves its area out of every block beneath it** (colours and key line), then adds its own colour and outline. Colour never shows through a face, a hat or a hand.
- **Texture every colour block**: woodgrain (`source-atop`, soft: α ≤ 0.32, contour lines kept faint) → rubbing marks (`destination-out`, α ≈ 0.36) → speckles of unprinted paper (`destination-out`, α ≈ 0.4). The key block gets light speckles and a little rubbing only. Light paper fibres over the finished sheet.
- **Line**: thick, blunt, nearly even carved line. Outlines 6–8 px, inner detail 3–4 px at 1080 wide; ±14 % low-frequency width jitter; very short taper at the ends. Patterns inside colour areas are **white lines carved out of the block** (2.4–3.2 px).
- **Forms**: plump, round, frontal or three-quarter figures with large heads (about a third of their height); faces are bare paper with a few strokes and two round red cheek dots; compositions are flat, symmetrical and decorative. Decoration is repeated pattern: rows of scalloped crescents for foliage and roof tiles, a woven-mat grid, scroll spirals, lozenge bands, sun rays.
- **Stamp (ấn)**: a chipped red square with a small pictogram cut out of it (a roof on two posts); **never lettering** (no Hán-Nôm: wrong characters are worse than none). **Figures** fill the frame (about 300–420 px tall at full sheet).

## 3. Colour logic

- **Five natural pigments, not a colour wheel**: **đen** (black: bamboo-leaf charcoal) `#201d1b`, **đỏ** (red: red gravel) `#c53a28`, **vàng** (yellow: sophora flower) `#e6b62b`, **xanh** (teal: indigo / verdigris) `#2f7d6d`, and **trắng**, which is the paper (the shell). No other hues.
- Inks are translucent, so overprints are allowed and expected: yellow + teal = green, red + yellow = orange. Keep to the five inks.
- **Black key line** over everything; **paper is the white** (faces, clouds, eyes, mat weave, beards, pearls of light).
- **Red and yellow are generous**: festive grounds, roofs' ridge, sashes, suns, cheek dots. Teal carries foliage, roofs, robes and water.
- Separate things by **overlap and line**, not by tint: no atmospheric perspective, no pale far layers.
- Examples, one per film: a village-festival palette (yellow ground, red banners, teal roofs); a night print (teal ground with yellow lamps and red lanterns, black key line); a harvest print (yellow fields, red sashes, teal water).

## 4. Type & subtitles

- **Subtitle = a horizontal cartouche**: a cream slip `#f4eed9` with a thick (≈5 px) + thin (≈1.8 px) ink border and a small red stamp at the left; **Noto Serif 600** (≈40 px at 1080 wide) in black, one or two balanced lines, centred. It "prints" in with the reveal mask and fades out. Hold ≥ max(1.8 s, speech + 0.6 s). Keep it above the platform interface: its centre no lower than y ≈ 1400, and keep ground lines and figures above it.
- **Title plaque**: a horizontal cream plaque with the same double border and a stamp at the left; the title in **Alfa Slab One** (uppercase, ≈60 px) and a sub-line in Noto Serif 700 (≈33 px). It sits below the top safe zone (y ≥ 250). Titles live on the print as plaques and stamps, never as floating type.
- Both fonts are OFL and cover all Vietnamese diacritics; always test a line with `ặ ữ ỗ ợ ỷ ẫ` before building a page. Self-host them in the project's `fonts/`.

## 5. Motion quality

- Prints are still. **Most of the frame does not move**; each view has one or two small actions (steam from a teapot, slowly turning sun rays, a swaying branch, a villager shifting weight).
- **Figures and nature step at 8 fps**; fast water and rain at **12 fps**; **the camera moves on ones (24 fps)**. A stepped camera judders.
- **Printing reveal**: each block appears over ~0.3 s with a diagonal baren sweep with a noisy edge, sliding 5–6 px into registration as it lands (pure noise looks like mould).
- Plaques drop in (fade + a short slide); a stamp *stamps* (scale ~1.35 → 1 in 0.2 s).
- A native move needs a **held beat of about a second** to be read; a peak flashed in under a second reads as noise.

## 6. Camera grammar

The camera moves *over* prints and between them; it never rotates in 3D space inside one. Opening and ending come from the topic.

| Move | What it expresses | Can serve |
|---|---|---|
| Locked frame on one sheet | Reading a print hung on a wall | a place; a portrait; a still moment |
| Slide, right → left through the gap between sheets (shorter slides = urgency) | Travel, the next scene | a journey; a sequence of steps; a race |
| Very slow push toward a framing device (a doorway, a fan, a gate) | Attention narrowing | discovery; longing; a detail that matters |
| Tilt past the border onto the board behind | Something larger than the print | a flood; a rumour; a giant |
| Pull-back from one sheet to many | The series seen whole | a summary; a timeline; a collection |
| Crash-zoom into the texture (flecks, fibres, grain) | The medium itself becomes the image | a dream; a breakdown; a memory dissolving |
| Pan across a triptych (three sheets side by side) | One scene too wide for one sheet | a procession; a festival; a crowd |
| Hard cut to a blank sheet | A held breath | aftermath; a pause before a decision |

Project centring rule: use the canvas axis `width/2` (x=540 at 1080px) for title/subtitle plaques, the principal art group and outro. Keep symmetric outer margins; never use the centre of an asymmetric UI safe zone. Verify plaque centres within 1px and inspect rendered frames, including transitions. See `docs/04-platform-specs.md`.

Framing: flat, centred, symmetrical or deliberately stacked; large foreground figures; depth by overlap, never by perspective. Allowed transitions: slides, printing reveals, a wash back to paper, a cut to blank. No cross-dissolves, no 3D flips.

## 7. Sound palette

- **Vietnamese-leaning acoustic instruments, not piano and pads**: **đàn tranh** zither (`dan_tranh`, `dan_tranh_trem` samples, real recordings, CC0), a bamboo flute (stand-in: `flute` / `recorder` samples with breathy slides; **not** a real sáo trúc recording), a single-string glide in the manner of the đàn bầu (modelled with `pluck:guqin` harmonics and bends; an **approximation**, not a recording), **mõ** and wood blocks (`log_drum`, `woodblock`), small gongs (`gong2:small`), a hand drum for the trống (`frame_drum`).
- **Modes**: pentatonic; long breathy tones sliding into each note and falling away at phrase ends; the zither can hold a pulse or an ostinato.
- **Techniques, as options**: absolute silence (cut reverb tails too); a single plucked note left ringing; free-rhythm breath phrases against a steady pulse; mõ strikes that accelerate; a gong stroke for a turn; a drum call before an entrance.
- **Foley follows the material**: paper (rubbing = band-passed noise with a slow circular modulation; slide; stamp = low thump + tacky peel), wood (block set down, hollow steps), bamboo wind, hens, water, a market murmur.
- **Voice**: calm, short lines. Duck music ~8 dB under voice, ambience ~4 dB. Loudness −14 LUFS; `mux.sh` grain **0** (the paper is the grain).

## 8. Native moves

A menu: use the ones your story needs.

- **A series of views.** One constant subject in different compositions; the story is told by *where it sits in the frame* each time. *Fits content like:* one village square across a year; a product in five homes; the same road in four seasons.
- **The sliding strip.** Scenes don't cut; the camera slides right to left and the next print arrives. *Fits content like:* a supply chain; the stations of a pilgrimage; the steps of a recipe.
- **Printing, block by block.** Key line first, then each colour lands slightly off and snaps into register. *Fits content like:* a building going up; an idea taking shape; a character being "made" for the story. (The order is a design choice: the sources did not confirm the traditional printing order.)
- **Paper is the white.** Clouds, faces, mist and blank sky are unprinted paper; white can flood the frame and wash the print back to a blank sheet. *Fits content like:* a snowfall that erases a village; forgetting; a clean start.
- **The frame is an object.** Border, plaque and stamp are physical; something big enough breaks out of the border onto the board behind. *Fits content like:* a festival that can't be contained; a legend; a runaway success.
- **Alternate impressions.** The same key block reprinted with different colour blocks (day → night, harvest → flood). *Fits content like:* before and after; a market lit at night; two lives in one house.
- **The back of the sheet.** Turn the print over: plain dó paper without the shell coating (warmer, no flecks, long visible fibres), the front print faintly showing through, mirrored (~8 % multiply); the content is a flat diagram in black line and teal with **one red accent** for the thing that matters, small versions of the cast beside technical labels on plaques. *Fits content like:* the explanation behind a story; how something works; "what this was really about".
- **The triptych.** A scene split across three sheets that join. *Fits content like:* three generations; a panorama of a river harbour; a debate between three voices.

## 9. Pitfalls of the medium

- Curve smoothing on straight shapes rounds their corners (roofs, mats, platforms, bands look like pebbles) → use sharp polygons for anything architectural or ruled.
- Colour blocks must be carved out under faces, hats and hands, or colour shows through them.
- Woodgrain contour lines at full strength read as a topographic map → α ≤ 0.32, keep the lines faint and the bands soft.
- Perfectly horizontal broom streaks read as wood planks → vary angle (±14°), length and alpha; keep α ≤ 0.10.
- Too many large pearly flecks read as snow or dust → mostly 1–3 px.
- Too much speckle or fibre makes dark areas look like sandpaper or scratched film → specks α ≈ 0.3, fibres α ≈ 0.09.
- Anything that spills past the border breaks the illusion of a printed sheet → clip every block to the border.
- Stacked vertical letters (a Latin title in a tall slip) read badly with Vietnamese diacritics → titles are horizontal.
- A stamp with invented characters is worse than a stamp with a picture → no lettering.
- A stamp drawn with `multiply` vanishes on dark ground → `source-over` there.
- Breaking out of the print must escape **both** the sheet clip and the frame clip.

## 10. Engine

In `demo/`: `print.js` (paper front and back, woodgrain, rubbing, speckles, blocks, `carve()`, reveal masks, plaque, subtitle slip, stamp: the reusable core, adapted from the ukiyoe engine, see `$LIB/styles/ukiyoe/demo/print.js`), `kit.js` (the carving primitives `shape`, `rect`, `cut`, `stroke`, `limb`, `face`…, and `at()` to draw anything in local coordinates at any position, size and direction), `cast.js` (a fixed cast of figures built on the kit; an example of how to keep recurring characters), `scene.js` (a composition), `pages.js` (still pages: model sheets and the back-of-sheet diagram), `main.js` (page, block compositing, subtitles; `?page=cast1|cast2|engineering` selects a still page). Techniques for stepping and cameras: `$LIB/styles/ukiyoe/DEMO.md`. Notes on this style's own demo: [DEMO.md](DEMO.md).

## 11. Variation space

You decide the constant subject (or none), the number of views, the characters, the opening, the ending, the camera path, the pacing and how the five inks are used. All far from our demo:

- Structures: **alternate impressions** (one market square, reprinted for dawn, a festival, rain and a flood); **a triptych unfolding** (three sheets revealed one at a time, the story only readable when all three join); **a print being made** (the carver's blocks, one per shot, each block's colour telling one chapter).
- Openings: **a close crop** (an extreme foreground detail, a lantern or a sleeve, fills the sheet; the pull-back finds the print); **the bare block** (carved wood inked, the paper laid on, the baren rubs; lifted to reveal the first print); **the board first** (a plain board, the first sheet pasted on).
- Endings: **a stamp alone** (the print fades back to paper, only the red stamp remains); **the album closes** (sheets stack like pages, the cover lands); **the last print left unfinished** (key line only, colour blocks never land).
