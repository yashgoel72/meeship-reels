# "Same jutti, nayi photo. Ab shipping kitni?" Reel (MeeShip shipping optimizer, v1, 2026-12-23)

31s, 1080x1920, 30fps. Two-person Hinglish dialogue: guess, reveal, how MeeShip works in 3 steps, what the saving is worth. The man's words are the headline, the seller's lines are pink chat bubbles.

- ₹147 to ₹55 is one real result for one jutti (Meesho supplier panel). The typical saving is about ₹20 an order and differs by product; the Reel says both on screen.
- The six prices on the photo grid are the real prices from that run.
- "₹1,000 a day" is an example: 100 orders x ₹10 kept, after giving the customer the other ₹10. It is labelled as an example on screen.
- The phone screens are a simplified drawing of MeeShip, not a recording.
- Cover: `thumb_offset_ms` 3600 (the question frame).
- Voices are AI (Azure en-IN-Arjun:DragonHDV3Neural and hi-IN-Diya:DragonLatestNeural), so publish with the AI label on.

## Rebuild (from `source/`)
1. `npm i playwright`, then `npx playwright install chromium`. `python3 vo.py` needs AZURE_OPENAI_API_KEY; the takes used are already in `vo/`. Python needs numpy and requests.
2. Third-party files, not committed: `font/` with Plus Jakarta Sans 500, 700, 800 from Google Fonts and an `f.css`; `sfx/<id>.mp3`, Mixkit sound effects by the ids in `mix.py`; `mus/768.mp3`, Mixkit track 768. The bubble avatar uses Noto Color Emoji.
3. `python3 plan.py` (timing), `python3 mix.py` (levels every line to the same loudness, never into clipping).
4. `node render.js s 0 6 27` for stills in `f/`, `node render.js v K 4` for K = 0 to 3 for all frames, then:
   `ffmpeg -framerate 30 -i f/%05d.jpg -i mix.wav -vf "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p" -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -preset fast -crf 19 -maxrate 11M -bufsize 20M -c:a aac -b:a 192k -movflags +faststart -t 30.68 out.mp4`
