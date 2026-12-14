"""Hero ki Entry: make the 4 Veo 3.1 Fast clips (image-to-video, 9:16, 1080p, with audio).

Start frames: frames-v2/f1.png, f2b.png, f3.png, f4.png. Clips go to video/<id>.mp4.
Dry run unless --confirm-spend <USD cap> is given. 18 s at $0.12/s = about $2.16.

Run where GOOGLE_SA_JSON (vertex) or GEMINI_API_KEY (gemini) is set:
  pip install google-genai google-auth
  python3 veo_hero.py --backend vertex                         # dry run
  python3 veo_hero.py --backend vertex --confirm-spend 2.20    # make all 4
  python3 veo_hero.py --backend gemini --confirm-spend 2.20    # if Vertex fails
Then: python3 assemble.py   (joins the clips + end card into hero-ki-entry-draft.mp4)
"""
import argparse, base64, json, os, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
FRAMES = os.path.join(HERE, "frames-v2")
OUT = os.path.join(HERE, "video")
RATE = {("fast", "1080p"): 0.12, ("fast", "720p"): 0.10}
MODELS = {"vertex": "veo-3.1-fast-generate-001", "gemini": "veo-3.1-fast-generate-preview"}
NEGATIVE = ("text, captions, subtitles, watermark, extra fingers, distorted face, a second boy, "
            "changing the book cover, scary, horror")
SHOTS = [
 ("f1", "f1.png", 4,
  "Slow push-in on the closed hardcover picture book lying on the bed. The book trembles and rattles on the quilt, "
  "golden light flickers and leaks out between its pages, tiny sparks drift up. The cover art stays exactly as shown. "
  "Sound: a deep dhol hit, rumbling thunder, rising magical shimmer. No dialogue."),
 ("f2b", "f2b.png", 6,
  "Epic slow motion. The cartoon boy pulls himself the rest of the way out of the printed page, paper rippling like water; "
  "his legs pop from flat print into 3D and he lands standing on the open book. The swirling sparkles fly onto his face "
  "and become his sunglasses, and his red cape snaps out behind him in a gust of wind. Low heroic camera angle, sparks fill the air. "
  "The grandmother and mother in the book stay still as flat printed illustration. "
  "Sound: Bollywood hero-entry music with brass and dhol, whoosh of wind. No dialogue."),
 ("f3", "f3.png", 4,
  "The music cuts to silence. The cartoon boy lowers his sunglasses with one finger, smirks into the camera and says "
  "in Hindi, confident and playful, with clear lip sync: \"Main hoon is kahani ka hero. Naam yaad rakhna.\" "
  "Camera holds steady on a medium shot."),
 ("f4", "f4.png", 4,
  "A mother's voice calls sharply from the doorway in Hindi: \"Aarav! Homework kiya?\" The cartoon boy finishes diving "
  "head-first back into the page and turns flat into the printed illustration, his sunglasses drop onto the page, "
  "and the book slams shut with a loud thump. Comic timing, quick."),
]


def client_for(backend, location):
    from google import genai
    if backend == "gemini":
        key = os.environ.get("GEMINI_API_KEY") or sys.exit("GEMINI_API_KEY is not set")
        return genai.Client(api_key=key)
    raw = (os.environ.get("GOOGLE_SA_JSON") or sys.exit("GOOGLE_SA_JSON is not set")).strip()
    info = json.loads(raw if raw.startswith("{") else base64.b64decode(raw))
    from google.oauth2 import service_account
    creds = service_account.Credentials.from_service_account_info(
        info, scopes=["https://www.googleapis.com/auth/cloud-platform"])
    return genai.Client(vertexai=True, project=info["project_id"], location=location, credentials=creds)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--backend", choices=["vertex", "gemini"], required=True)
    ap.add_argument("--resolution", choices=["720p", "1080p"], default="1080p")
    ap.add_argument("--only", help="comma-separated ids, e.g. f3")
    ap.add_argument("--location", default="us-central1")
    ap.add_argument("--overwrite", action="store_true")
    ap.add_argument("--confirm-spend", type=float)
    a = ap.parse_args()
    shots = [s for s in SHOTS if not a.only or s[0] in a.only.split(",")]
    if not a.overwrite:
        shots = [s for s in shots if not os.path.exists(os.path.join(OUT, s[0] + ".mp4"))]
    rate = RATE[("fast", a.resolution)]
    est = sum(s[2] for s in shots) * rate
    print(f"{len(shots)} clip(s), {sum(s[2] for s in shots)} s with {MODELS[a.backend]} at {a.resolution}: about ${est:.2f}")
    if not shots or a.confirm_spend is None:
        print("Dry run. Add --confirm-spend <USD cap> to generate.") if shots else None
        return
    if a.confirm_spend + 1e-9 < est:
        sys.exit(f"Estimate ${est:.2f} is over the cap ${a.confirm_spend:.2f}. Nothing generated.")
    from google.genai import types
    client = client_for(a.backend, a.location)
    os.makedirs(OUT, exist_ok=True)
    log = open(os.path.join(OUT, "generation-log.jsonl"), "a")
    for sid, frame, secs, prompt in shots:
        print(f"[{sid}] {secs}s from {frame}", flush=True)
        cfg = dict(aspect_ratio="9:16", duration_seconds=secs, resolution=a.resolution, number_of_videos=1,
                   negative_prompt=NEGATIVE, person_generation="allow_all")
        if a.backend == "vertex":
            cfg["generate_audio"] = True
        op = client.models.generate_videos(
            model=MODELS[a.backend], prompt=prompt,
            image=types.Image(image_bytes=open(os.path.join(FRAMES, frame), "rb").read(), mime_type="image/png"),
            config=types.GenerateVideosConfig(**cfg))
        while not op.done:
            time.sleep(10); op = client.operations.get(op)
        res = op.response or op.result
        vids = getattr(res, "generated_videos", None) or []
        if op.error or not vids:
            reason = op.error or getattr(res, "rai_media_filtered_reasons", None)
            print(f"[{sid}] no video: {reason}", flush=True)
            log.write(json.dumps({"id": sid, "ok": False, "reason": str(reason), "t": time.time()}) + "\n"); continue
        v = vids[0].video; out = os.path.join(OUT, sid + ".mp4")
        if getattr(v, "video_bytes", None):
            open(out, "wb").write(v.video_bytes)
        else:
            client.files.download(file=v); v.save(out)
        print(f"[{sid}] saved {out}", flush=True)
        log.write(json.dumps({"id": sid, "ok": True, "seconds": secs, "t": time.time()}) + "\n")


if __name__ == "__main__":
    main()
