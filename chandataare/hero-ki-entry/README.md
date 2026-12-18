# Chanda Taare: Hero ki Entry (Reel ad)

20 s skit: the boy from the Moonlight Cupboard book bursts out of the page as a hero, says his line, gets caught by Mumma, dives back in. End card: chandataare.com. Posted on @chandataare.com_ on 15 Dec 2026.

**AI-generated:** all video is Veo 3.1 Fast (image-to-video from AI start frames), Mumma's voice is an AI voiceover, and all people are fictional. Turn on Instagram's AI label when posting.

## Files

- `frames-v2/`: start frames f1, f2b, f3, f4 (9:16, Azure gpt-image edits of the book art)
- `veo_hero.py`: makes the Veo clips f1 4 s, f2b 6 s, f3 4 s, f4 4 s (about $2.16). `f3-v2.mp4` is a later 4 s retake of f3 so the boy says his name ("Main hoon Aarav, is kahani ka hero. Naam yaad rakhna."); the edit uses f3-v2, and its captions follow that line.
- `audio/hero-music.mp3`: AI-generated music made for this Reel with vidIQ's music generator (no third-party recording). Use under vidIQ's terms for generated tracks.
- `audio/mumma.mp3`: "Aarav! Homework kiya?" as a vidIQ AI voiceover (Hindi voice "Sia"), replacing Veo's own take of the line.
- `edit/build_reel.py`: the shipped 20 s edit (captions, speed ramp, zooms, synth sound effects, music ducking, loudnorm -14 LUFS). Output: `video/hero-ki-entry-reel.mp4`.
- `assemble.py`: the first rough join of clips + `video/endcard.png` (superseded by the edit).

## Run

```
pip install google-genai google-auth
python3 veo_hero.py --backend vertex                        # dry run, prints cost
python3 veo_hero.py --backend vertex --confirm-spend 2.20   # clips into video/
python3 edit/build_reel.py . out/                           # needs ffmpeg 6+ and Inter ExtraBold (or set REEL_FONT)
```

Spend cap $2.20, no retakes without a new yes from Yash. Nothing gets posted from here.
