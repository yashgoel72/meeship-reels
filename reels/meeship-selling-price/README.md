# "₹150 ka maal, ₹250 mein becha. Kitna bacha?" Reel (MeeShip profit calculator, v3, 2026-12-24)

24.9s, 1080x1920, 30fps. Two-person Hinglish dialogue: guess (₹100), reveal (only ₹34 per delivered order), the free calculator at about 8 s ("end tak dekhna"), where the other ₹66 went, and the price that really keeps ₹100 (₹319).

- Sums (cost ₹150, packing ₹8, price includes 5% GST, buyer pays shipping, 10 orders with 2 customer returns at ₹175): 250/1.05 - 150 - 10 - 43.75 = 34.35. Per delivered order: GST ₹12, packing 8/0.8 = ₹10, returns 350/8 = ₹44, together ₹66. Per order sent out it is about ₹27. At ₹319 the same costs leave ₹100.
- ₹175 per customer return is what sellers report, not an official Meesho rate; the video and caption say so.
- The calculator screens are the real tool filled with these numbers; the phone frame is drawn.
- Cover: `thumb_offset_ms` 2500.
- The post caption must contain "profit calculator": the LINK auto-DM uses those words to send the calculator link. Use the caption below.
- Voices are AI (Azure en-IN-Arjun:DragonHDV3Neural and hi-IN-Diya:DragonLatestNeural), so publish with the AI label on.

## Rebuild (from `source/`)
1. `npm i three@0.188.0 playwright`. `vo.py` imports `KEY` from `reels/meeship-92-sasta/source/tts.py`: change its path if the repo is elsewhere. It needs AZURE_OPENAI_API_KEY; the takes used are already in `vo/`.
2. Third-party files, not committed: `font/` (Poppins and Kalam, both SIL Open Font License 1.1, and an `f.css`), `tex/` (PolyHaven wood and HDRI, CC0, and two calculator screenshots `c0.png` at ₹250, `c4.png` at ₹319), `sfx/<id>.mp3` and `mus/403.mp3` (Mixkit ids in `mix.py`; music under the Mixkit Stock Music Free License, effects under the Mixkit Sound Effects Free License; `mix.py` reads the track from `../lab/mus/`), `foot/woman` (Mixkit 43832, Free License) as JPEG frames.
3. `python3 plan.py` (timing), `node render.js meta > meta.json`, `python3 mix.py`.
4. `node render.js s 0 6` for stills in `out/`, `node render.js v 0 750` for all frames (split the range to run in parallel), then `bash enc.sh`.

## Caption

```
₹150 ka maal, ₹250 mein becha. Aapne kitna guess kiya tha?

₹100 mein se:
GST (5%, daam mein shamil): ₹12
Packing (₹8 per parcel, return waale ki bhi): ₹10
Return ka kharcha: ₹44
Asal mein bacha (har delivered order par): ₹34

Return ka hisaab: 10 order, 2 customer return. 2 × ₹175 = ₹350, baaki 8 order par ₹44 har ek.

Isi kharche par poore ₹100 bachane hain, toh price ₹319.

₹175 sellers ka bataya hua rate hai, Meesho ka official rate nahi. Yahan maana hai ki shipping customer deta hai. Apne supplier panel mein apne rate check karo.

Apna price free profit calculator mein check karo. Comment karo LINK, ya bio wala link kholo.

#meeshoseller #meeshotips #onlineselling #smallbusinessindia
```
