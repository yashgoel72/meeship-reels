# Chanda Taare: Hero ki Entry (Reel ad)

18 s skit: the boy from the Moonlight Cupboard book bursts out of the page as a hero, gets caught by Mumma, dives back in. End card: chandataare.com.

- `frames-v2/` start frames f1, f2b, f3, f4 (9:16)
- `veo_hero.py` makes the 4 Veo 3.1 Fast clips (image-to-video, 1080p, audio): f1 4 s, f2b 6 s, f3 4 s, f4 4 s = 18 s, about $2.16
- `assemble.py` joins the clips + `video/endcard.png` into `hero-ki-entry-draft.mp4` (needs ffmpeg)

Run where GOOGLE_SA_JSON (Vertex service account) is set:

```
pip install google-genai google-auth
python3 veo_hero.py --backend vertex                        # dry run, prints cost
python3 veo_hero.py --backend vertex --confirm-spend 2.20   # makes all 4 clips into video/
python3 assemble.py
```

Spend cap $2.20, no retakes without a new yes from Yash. Nothing gets posted.
