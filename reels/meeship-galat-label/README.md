# "2 parcel ke label badal gaye! Kitna nuksaan?" Reel (MeeShip free label tool, v2, 2026-12-23)

24.6s, 1080x1920, 30fps. Two-person Hinglish dialogue: guess (1 return), reveal (2 returns, about ₹350), why labels get mixed, and Sort by SKU in the free label tool.

- ₹175 per customer return is a rate sellers report, not an official Meesho rate. The Reel says "kareeb" and "apna panel check karo" on screen.
- The Sort by SKU screens are recordings of the real tool with sample labels; the phone frame and its title bar are drawn. The sorting fix is MeeShip PR #255.
- Cover: `thumb_offset_ms` 1800.
- Voices are AI (Azure en-IN-Arjun:DragonHDV3Neural and hi-IN-Diya:DragonLatestNeural), so publish with the AI label on.

## Rebuild (from `source/`)
1. `npm i three playwright`. `python3 vo.py` needs AZURE_OPENAI_API_KEY; the takes used are already in `vo/`.
2. Third-party files, not committed: `font/` (Poppins, Kalam and an `f.css`), `tex/` (PolyHaven wood and HDRI, two tool screenshots, one sample label page), `sfx/<id>.mp3` and `mus/403.mp3` (Mixkit ids in `mix.py`), `foot/woman` (Mixkit 25575) and `foot/cour` (Mixkit 31998) as JPEG frames.
3. `python3 plan.py` (timing), `node render.js meta > meta.json`, `python3 mix.py`.
4. `node render.js s 0 6` for stills in `out/`, `node render.js v 0 738` for all frames (split the range to run in parallel), then `bash enc.sh`.
