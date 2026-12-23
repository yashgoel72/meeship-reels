# "2 parcel ke label badal gaye! Kitna nuksaan?" Reel (MeeShip free label tool, v4, 2026-12-23)

24.0s, 1080x1920, 30fps. Two-person Hinglish dialogue: guess (1 return), reveal (2 returns, about ₹350), the free tool at 8 s ("end tak dekhna"), why labels get mixed, and Sort by SKU.

- ₹175 per customer return is a rate sellers report, not an official Meesho rate. The Reel says "kareeb" and "apna panel check karo" on screen.
- The Sort by SKU screens are recordings of the real tool with sample labels; the phone frame and its title bar are drawn. The sorting fix is MeeShip PR #255.
- Cover: `thumb_offset_ms` 1800.
- The post caption must contain "label crop": the LINK auto-DM uses those words to send the label tool link. Use the caption below.
- Voices are AI (Azure en-IN-Arjun:DragonHDV3Neural and hi-IN-Diya:DragonLatestNeural), so publish with the AI label on.

## Rebuild (from `source/`)
1. `npm i three@0.188.0 playwright`. `vo.py` imports `KEY` from `reels/meeship-92-sasta/source/tts.py`: change its path if the repo is elsewhere. `python3 vo.py` needs AZURE_OPENAI_API_KEY; the takes used are already in `vo/` (`c5_0.wav` is the end of an m5 take, from 1.03 s; `a1_9.wav` is an a1 take at `atempo=1.08`).
2. Third-party files, not committed: `font/` (Poppins, Kalam and an `f.css`), `tex/` (PolyHaven wood and HDRI, CC0, two tool screenshots, one sample label page), `sfx/<id>.mp3` and `mus/403.mp3` (Mixkit ids in `mix.py`; `mix.py` reads the track from `../lab/mus/`), `foot/woman` (Mixkit 25575, Free License) as JPEG frames.
3. `python3 plan.py` (timing), `node render.js meta > meta.json`, `python3 mix.py`.
4. `node render.js s 0 6` for stills in `out/`, `node render.js v 0 721` for all frames (split the range to run in parallel), then `bash enc.sh`.

## Caption

```
2 parcel ke label badal gaye, toh 2 return pakke. 📦

Dono grahak ko galat saaman milta hai, aur return shipping aapki jeb se jaata hai. (Kareeb ₹175 per return, sellers ke mutabik. Apna panel check karo.)

Bachne ka tareeka:
1. Meesho ka label PDF hamare FREE label crop tool mein daalo
2. "Sort by SKU" dabao
3. Same product ke label ek saath print karo, ek saath pack karo

Comment karo LINK, free label crop tool ka link DM mein aa jayega.

Kis seller dost ke saath aisa hua hai? Use bhejo 👇

#meeshoseller #meesho #onlineselling #ecommerceindia #sellertips
```
