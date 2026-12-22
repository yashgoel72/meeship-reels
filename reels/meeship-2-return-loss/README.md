# "10 order, 2 return" Reel (v1, 2026-12-22)

34s, 1080x1920, 30fps. Two-person Hinglish dialogue on a 3D desk: parcels, handwritten maths, a phone with the live profit calculator.

- Maths: Rs 30 x 8 delivered = Rs 240; 2 customer returns x about Rs 175 = Rs 350; loss Rs 110; Rs 350 / 8 = about Rs 44 per order.
- Rs 175 is reported by sellers (instagram.com/reel/DewXqeMjwy4), not an official Meesho rate. The Reel says "kareeb" and shows a note to check your own panel.
- Voices are AI (Azure en-IN-Arjun:DragonHDV3Neural and hi-IN-Diya:DragonLatestNeural), so publish with the AI label on.

## Rebuild
1. `npm i three`, and Playwright with Chromium. `python3 vo.py` needs AZURE_OPENAI_API_KEY; the takes used are in `source/vo`.
2. Put these beside the scripts (not committed, third-party files):
   - `tex/`: Poly Haven `wood_table_001` 2k diff/rough/nor_gl and `brown_photostudio_02` 1k HDR as `env.hdr`; ambientCG `Paper001` 1K in `tex/pz` (all CC0). `node cap.js` records the calculator screens.
   - `font/`: Kalam and Poppins from Google Fonts, with `f.css`.
   - `foot/`: Mixkit video 25575 (Free License), 5.4s to 7.0s, cropped to 9:16, 30fps JPEGs.
   - `sfx/<id>.mp3`: Mixkit sound effects by the ids in `mix.py`; `sfx/music.mp3` is Mixkit track 738.
3. `python3 audio.py`, `python3 mix.py`, then `node render.js v 0 1026` (can be split into ranges and run in parallel) and join `out/f/*.jpg` with `mix.wav`.
