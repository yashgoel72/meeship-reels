# "100 order, kitne paper?" Reel (label crop tool, v1, 2026-12-22)

24s, 1080x1920, 30fps. Two-person Hinglish dialogue on a 3D desk, with three real clips and screens from the live label crop tool.

- Test behind the claim: a 100-order sample PDF (`source/sample-100-orders.pdf`, fictional orders) run through https://www.meeship.in/tools/meesho-label-crop gave 25 A4 pages of labels and, in a separate file, 50 pages of invoices in the same order.
- "2,000 paper" is 75 sheets a day x 30 days = 2,250, rounded down. It counts labels only and assumes 100 labels a day; the Reel says so on screen.
- Cover: `thumb_offset_ms` 7600 (the "25 paper" frame).
- Voices are AI (Azure en-IN-Arjun:DragonHDV3Neural and hi-IN-Diya:DragonLatestNeural), so publish with the AI label on.

## Rebuild
1. `npm i`, then `npx playwright install chromium`. `python3 vo.py` needs AZURE_OPENAI_API_KEY; the takes used are in `source/vo`.
2. `mkdir -p tex font foot sfx mus out`. `node mkpdf.js` makes the sample PDF. `node cap.js` runs it through the live tool, saves the screens and writes `labels.pdf` and `invoices.pdf`. If the page layout moves, update `YA4`, `YCROP`, `YRES` and `YINV` in `scene.js`.
3. `pdftoppm -r 170 -f 1 -l 8 -jpeg sample-100-orders.pdf tex/src`, `pdftoppm -r 190 -f 1 -l 2 -jpeg labels.pdf tex/l`, `pdftoppm -r 150 -f 1 -l 2 -jpeg invoices.pdf tex/i`.
4. Third-party files, not committed:
   - `tex/`: Poly Haven `wood_table_001` (`wood_diff.jpg`, `wood_rough.jpg`, `wood_nor_gl.jpg`) and `brown_photostudio_02` as `env.hdr` (CC0).
   - `font/`: Kalam and Poppins from Google Fonts, with `f.css`.
   - `foot/`: 30fps 1080x1920 JPEGs, `001.jpg` up, from Mixkit Free License videos: `tape` (42137, from 1.0s, 90 frames), `paper` (39856, from 0.6s at 2x speed, at least 80 frames), `woman` (25575, 5.4s to 7.0s).
   - `sfx/<id>.mp3`: Mixkit sound effects by the ids in `mix.py`; `mus/403.mp3` is Mixkit track 403.
5. `python3 plan.py` (voice on a 130 bpm grid), `node render.js meta | grep total > meta.json`, `python3 mix.py`, clear old frames with `rm -rf out/f` (existing frames are skipped, so a stopped render can resume), then `STEP=4 node render.js v K 728` for K = 0 to 3, then:
   `ffmpeg -framerate 30 -i out/f/%05d.jpg -i mix.wav -vf "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p" -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -preset medium -crf 22 -maxrate 11M -bufsize 20M -c:a aac -b:a 192k -movflags +faststart -t 24.2 out.mp4`
