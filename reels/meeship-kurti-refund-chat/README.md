# "Box khaali nikla" refund chat Reel (2026-12-28)

28.4s, 1080x1920, 30fps. An Instagram DM between a kurti seller and a customer: the box was "empty", then the kurti is "defective" with photos of it torn. "Phir yeh photo kaise kheench li? Fraud ??"

- Reference: https://www.instagram.com/reel/Dg4tN9nALEH (@coconutcases.india), supplied by Yash. The story beats and timing follow it closely at his request; the messages, photos and ending are ours.
- Audio: the reference Reel's soundtrack, unchanged. It belongs to its creator, not to us; don't reuse it in other Reels without checking.
- The reference ends on a clip of a politician. That footage is not used here; from 23.7s ours stays in the chat.
- The four photos are AI-made (Azure gpt-image-2, `source/im.py`) and the chat is made up. Publish with the AI label on; the caption says the chat is a joke.
- Font: Inter (OFL). Emoji: Noto Color Emoji (OFL).
- Build: needs Node with `playwright` and its Chromium, ffmpeg, and an installed Noto Color Emoji font. `node render.js v 0 1` in `source/` writes 853 JPEG frames to `fr/`; join them with ffmpeg at 30fps and add the audio.
- Photos: the committed JPGs are ready to use. To remake them, `im.py` needs Python `requests`, `STUDIO_AZURE_ENDPOINT`, `STUDIO_AZURE_API_KEY`, `STUDIO_AZURE_DEPLOYMENT` and a kurti reference photo as `kurti.png`. It writes PNGs, which `index.html` doesn't load: convert each to a 1080x1620 JPG of the same name (we also added light noise).
- Posted 28 Dec 2026: https://www.instagram.com/reel/DhfLXA4hKas/
