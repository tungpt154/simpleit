# Changes from Ukiyo-e (ukiyoe) → Đông Hồ Folk Woodblock (dong-ho)

Base: `ukiyoe` (Lemo-Opuscar, library version 413a6bd). Default size changed to 1080×1920 (vertical feed; not counted as a change).

| # | Section | Base (ukiyoe) | Now (dong-ho) | Why | Cost |
|---|---|---|---|---|---|
| 1 | §2 Materials & rendering | Washi paper; bokashi gradients in sky and water; fine tapering key line | **Giấy điệp** (broom streaks + pearly shell flecks); **no bokashi, every area a flat block**; thick, blunt, nearly even carved line; opaque shapes carve the blocks beneath them | The look of Đông Hồ prints is flat blocks and bold outline on shiny shell paper; the series needs figures that read at phone size | Depth only by overlap and line; no atmospheric sky |
| 2 | §3 Colour logic | 6–9 hues, red rare, one dominant blue family | **Five natural pigments** (đen, đỏ, vàng, xanh, trắng = paper); translucent overprints (yellow+teal = green); red and yellow generous | Natural pigments of the tradition (verified for paper and colours on Vietnamese Wikipedia, 2026-10-26); festive warmth for a Vietnamese village | Scenes are separated by line and overlap, not tint |
| 3 | §2 Forms | Tiny figures in a landscape | **Plump round figures** filling the frame, large heads, bare-paper faces with red cheeks, flat symmetrical compositions with repeated patterns | The series is about people and their village: figures must carry the story | A fixed cast has to be built once and reused (30 episodes) |
| 4 | §4 Type & subtitles | Vertical title slip, Japanese fonts, kanji seal | **Horizontal plaque** and subtitle slip; **Alfa Slab One** + **Noto Serif** (Vietnamese diacritics); stamp with a pictogram, **no lettering** | Vietnamese text reads horizontally; invented or wrong Hán-Nôm would be worse than none | No Hán-Nôm captions as on historical prints |
| 5 | §7 Sound palette | Shamisen, shakuhachi, taiko, hyōshigi | **Đàn tranh** (real recordings), bamboo flute (stand-in samples), a đàn-bầu-like glide (modelled), mõ / wood blocks, small gongs, hand drum | The sound of the place | No real sáo trúc or đàn bầu samples exist in the library: two instruments are approximations |

**Added (not counted as a change):** a native move, **the back of the sheet** (plain dó paper, the front print showing through mirrored, a flat black-and-teal diagram with one red accent), and a small kit (`kit.js`, `cast.js`, `pages.js`) for keeping recurring characters. Both were needed by the series this style was made for.

**Kept from the base:** §1 essence (a complete woodblock print per shot, flat blocks, carved key line, misregistration, paper as the white), §5 motion (stillness, 8 fps figures, camera on ones, printing reveal), §6 camera grammar (wording adjusted: "mount" → "board behind"), §8 native moves (all kept; the "printing" move's order is flagged as a design choice), §10 engine family.

**Not verified in sources** (flag for an expert): that the traditional order is key line first; that Đông Hồ colour blocks are strictly flat with a thick outline (a visual characteristic of the genre; the sources read do not describe it). `STYLE.md` §8 and §2 say so where it matters.

**Cast (additive, 2026-11-11, series owner approved):** `demo/cast.js` gains `bacThiet` opt `bow` (head bowed, unsmiling, no hammer, holds a weight) and `danNonLa`/`danQuaiThao` opt `look` (face turned toward the speaker, arms hanging, nothing held). Defaults unchanged; used by ds58 beat 12 and ds59 hook. See `series/dinh-sinh/cast.md`.
