# "Sasti shipping kiski, A ya B?" Reel (free photo resizer, 2026-12-25)

19.9s, 1080x1920, 30fps. A guessing game: two photos that look the same, one has cheaper Meesho shipping. Countdown, answer, proof, then the free resizer in 3 steps and the 96 versions it can make. New format, asked for by Yash because views on the 3D desk Reels were falling.

- Rs 73 and Rs 59 are real quotes from one MeeShip run on one jutti: "Standard" (no. 8) and "Refine Zoom 90%" (no. 2) in MeeShip's `frontend/public/showcase/lowest-shipping-results.png`. Both are the same "Hero White Front" photo; no. 2 is the photo at 90% with a border around it. That screenshot is shown in the Reel. Meesho's quotes vary between photos and between checks, so the Reel and caption say it is one example and that a difference is not guaranteed.
- 96 versions = 3 sizes x 2 backgrounds x 16 borders (0 to 15%). `cap.js` made all 96 with the live tool on 25 Dec 2026 (IST) from one 860x1200 photo; all 96 files were different.
- Tool screens are crops of the real page; the coloured backgrounds, cards and tap marker are drawn.
- Cover: `thumb_offset_ms` 500.
- The caption must keep the words "photo resizer": the LINK auto-DM uses them to send /tools/meesho-image-resizer (MeeShip PR 266).
- Voices are AI (Azure en-IN-Arjun:DragonHDV3Neural and hi-IN-Diya:DragonLatestNeural) and the product photos in the game are AI-made by MeeShip, so publish with the AI label on.

## Image sources
- `img/std.jpg`: photo no. 8 rebuilt at full size by `mk.py`. MeeShip's "Warm Minimal" export of the same photo (`tex/B.jpg` of the free tools Reel) is recoloured to match the no. 8 thumbnail.
- `img/z90.jpg`: `std.jpg` at 90% on a white square, which is what "Zoom 90%" does.
- `raw/jutti.jpg`: a crop of the seller's own original jutti photo (`p1.jpg` of the free tools Reel).

## Rebuild (from `source/`)
1. `npm i playwright`. `vo.py` imports `KEY` from `reels/meeship-92-sasta/source/tts.py` and needs AZURE_OPENAI_API_KEY; the takes used are in `vo/`.
2. Not committed: `font/` (Poppins 700 and 900, SIL OFL 1.1, with `f.css`), `sfx/<id>.mp3` and `mus/403.mp3` (Mixkit free licences, ids in `mix.py`), `img/`, `raw/`. `mk.py` makes the two game photos (edit its two input paths), `cap.js` makes `raw/`, and `img/g_*.jpg` are the `raw/o` files at 230 px.
3. `python3 plan.py`, `node render.js meta | tail -1 > meta.json`, `python3 mix.py`, `node render.js v 0 598`, `bash enc.sh`.

## Caption

```
Dono photo same hain, phir bhi shipping alag: ₹73 aur ₹59 😮 Sahi guess kiya tha? A ya B?

Farak sirf border ka tha. Meesho har photo par alag shipping charge dikha sakta hai, isliye try karna padta hai.

Free photo resizer se aise karo 👇
1️⃣ Photo daalo
2️⃣ Size badlo (1000, 1200, 1500)
3️⃣ Border badlo (0 se 15%) aur background chuno
4️⃣ Alag versions Meesho par daalkar shipping dekho, jo sabse sasta dikhe wahi lagao

Ek photo ke 96 version ban sakte hain. Bilkul free, login bhi nahi chahiye.

₹73 aur ₹59 hamare 1 product ka real example hai. Har photo par farak nahi milta: kabhi kam, kabhi same, kabhi zyada.

Link chahiye? Comment karo "LINK" 👇
Us seller dost ko bhejo jo har product par ek hi photo daalta hai 😄

#meeshoseller #meeshosupplier #meesho #onlineselling #sellertips
```
