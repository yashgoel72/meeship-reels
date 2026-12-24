# "Daam ₹20 kam, order double! Kamai badhi?" Reel (MeeShip profit calculator, v2, 2026-12-23)

25.0s, 1080x1920, 30fps. Two-person Hinglish dialogue: guess (double earnings), reveal (₹300 falls to ₹220), the free calculator at 8 s ("end tak dekhna"), why (₹30 per order becomes ₹11), and the 28 orders needed to earn ₹300 again.

- Sums (cost ₹200, packing ₹8, price includes 5% GST, buyer pays shipping, no returns): 250/1.05 - 208 = about ₹30, 230/1.05 - 208 = about ₹11; 10 x 30 = 300, 20 x 11 = 220, 28 x 11 = 308. On screen: "kareeb hisaab, koi return nahi".
- The calculator screens are the real tool filled with these numbers; the phone frame and its title bar are drawn.
- Cover: `thumb_offset_ms` 2200.
- The post caption must contain "profit calculator": the LINK auto-DM uses those words to send the calculator link. Use the caption below.
- Voices are AI (Azure en-IN-Arjun:DragonHDV3Neural and hi-IN-Diya:DragonLatestNeural), so publish with the AI label on.

## Rebuild (from `source/`)
1. `npm i three@0.188.0 playwright`. `vo.py` imports `KEY` from `reels/meeship-92-sasta/source/tts.py`: change its path if the repo is elsewhere. It needs AZURE_OPENAI_API_KEY; the takes used are already in `vo/` (takes ending in `_9` are sped-up copies: a1 1.08x, m3 1.05x, w5 1.1x).
2. Third-party files, not committed: `font/` (Poppins, Kalam and an `f.css`), `tex/` (PolyHaven wood and HDRI, CC0, and two calculator screenshots `c0.png`, `c1.png`), `sfx/<id>.mp3` and `mus/403.mp3` (Mixkit ids in `mix.py`; music under the Mixkit Stock Music Free License, effects under the Mixkit Sound Effects Free License; `mix.py` reads the track from `../lab/mus/`), `foot/woman` (Mixkit 25575, Free License) as JPEG frames.
3. `python3 plan.py` (timing), `node render.js meta > meta.json`, `python3 mix.py`.
4. `node render.js s 0 6` for stills in `out/`, `node render.js v 0 750` for all frames (split the range to run in parallel), then `bash enc.sh`.

## Caption

```
Daam ₹20 kam kiya aur order double ho gaye. Aapko kya laga, kamai badhi?

Pehle: ₹250 mein 10 order × ₹30 = ₹300
Ab: ₹230 mein 20 order × ₹11 = ₹220
Phir se ₹300 kamane ke liye: 28 order

Yeh kareeb hisaab hai: maal ₹200, packing ₹8, daam mein 5% GST shamil, shipping customer deta hai aur koi return nahi. Return aaye toh kamai aur kam hogi.

Daam ghatane se pehle free profit calculator mein apna hisaab dekho. Comment karo LINK, ya bio wala link kholo.

Jo seller sale mein daam ghatane wala hai, use bhejo.

#meeshoseller #meeshotips #onlineselling #smallbusinessindia
```
