# MeeShip "₹92 sasta" explainer Reel (v1, 2026-12-20)

Format modelled on a 63s motion-graphics Meesho-seller explainer (Hinglish VO, big top headline, UI cards, word-by-word captions). All numbers are MeeShip's real jutti proof from frontend/public/showcase: same ₹300 jutti, shipping ₹147 -> ₹55, customer price ₹447 -> ₹355.

- Video: 1080x1920, 30fps, 67.6s, no music (add trending audio in-app at low volume).
- AI label: voice-over is AI-generated (Azure neural TTS); mark the Reel as AI-generated when posting.
- Voice: Azure hi-IN-SwaraNeural (+20% rate, 1.15x tempo). Sarvam and Gemini were out of credits.
- Rebuild: `python3 gen.py` (VO, needs AZURE_OPENAI_API_KEY, an AI Services key that also serves Speech) -> `python3 build_audio.py` -> `node render.js video` (Playwright frames piped to ffmpeg).

## Asset sources
- Fonts: Plus Jakarta Sans (pj500/700/800.ttf) from Google Fonts, SIL Open Font License 1.1.
- logo.jpg: MeeShip logo, from yashgoel72/MeeShip frontend/public/logo.jpg.
- meesho-147-ship.png, meesho-55-ship.png, orig147.jpg (crop of the first): MeeShip's own Meesho seller-panel screenshots, from MeeShip frontend/public/showcase/. They show only the customer price breakdown (no seller or customer details).
- tile1-10.jpg: crops of MeeShip's own results screen (frontend/public/showcase/lowest-shipping-results.png).
