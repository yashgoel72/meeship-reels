# "4 free tools, chautha miss mat karna" Reel (free tools roundup, v2, 2026-12-24)

19.6s, 1080x1920, 30fps. Opens on the four tools, first tool at 1.9 s, best one last (two-person Hinglish dialogue), then "save kar lo, dost ko bhejo". v1 opened with a guess about the cost; Yash asked for a faster start.

- Label crop, profit calculator and photo resizer are free with no login. The low shipping photo tool is free for one product with a free account, then paid; the video and caption say so.
- Checked on the live site on 24 Dec 2026: a 40-label sample PDF gave 10 A4 pages; 20 photos were resized in one go. Calculator example: price 250, cost 150, packing 8, 5% GST, 20% returns at 175 = Rs 34 per delivered order.
- Rs 147 to Rs 55 is one real Meesho panel result; the video and caption say that it differs per product.
- Tool screens are the real pages; the phone frame, desk and cards are 3D. Labels are samples.
- Cover: `thumb_offset_ms` 500.
- The post caption must keep the exact words "4 free tools": the LINK auto-DM uses them to send /tools.
- Voices are AI (Azure en-IN-Arjun:DragonHDV3Neural and hi-IN-Diya:DragonLatestNeural), so publish with the AI label on.

## Rebuild (from `source/`)
1. `npm i three@0.188.0 playwright`. `vo.py` imports `KEY` from `reels/meeship-92-sasta/source/tts.py` and needs AZURE_OPENAI_API_KEY; the takes used are in `vo/` (`m1_9` is take 1 of line `h4`).
2. `scene.js` is the built file. `build.py` makes it from `mid.js` and the RTO Reel's `scene.js` (not in this repo), so edit `scene.js` directly.
3. Third-party files, not committed: `font/` (Poppins, Kalam: SIL OFL 1.1), `tex/` (PolyHaven wood and HDRI, CC0; tool screenshots from `cap.js`; product photos), `sfx/<id>.mp3` and `mus/403.mp3` (Mixkit free licences, ids in `mix.py`), `foot/` JPEG frames of Mixkit free clips: `wow` 43832, `cour` 31267, `type` 39774.
4. `python3 plan.py`, `node render.js meta > meta.json`, `python3 mix.py`, `node render.js v 0 587`, `bash enc.sh`.

## Caption

```
Meesho sellers ke liye 4 free tools. SAVE kar lo, kaam aayenge 🔖

1️⃣ Label crop: 40 label sirf 10 A4 page mein, invoice alag PDF mein
2️⃣ Profit calculator: return, GST aur packing kaatkar har delivered order ki asli kamai
3️⃣ Photo resizer: 20 photo ek saath chaukor (1:1), bina kaate
4️⃣ Low shipping photo: same product, nayi photo, kam shipping charge

1, 2 aur 3 bilkul free hain, login bhi nahi chahiye. No. 4 mein pehla product free hai (free account), uske baad paid.
₹147 se ₹55 hamare Meesho panel ka ek example hai. Har product par farak alag hota hai, kabhi kam, kabhi nahi.
Video mein ₹34 bhi example hai: ₹250 price, ₹150 maal, 20% return.

Link chahiye? Comment karo "LINK" 👇
Apne seller dost ko bhejo jo abhi bhi label haath se kaat raha hai 😄

#meeshoseller #meeshosupplier #meesho #onlineselling #sellertips
```
