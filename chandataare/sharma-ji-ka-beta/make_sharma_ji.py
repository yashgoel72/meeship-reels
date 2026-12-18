"""Sharma ji ka beta: start frames (Azure gpt-image edits) + 3 Veo 3.1 Fast clips, with ONE hard spend cap.

Plan (total about $2.17, cap $2.20, one take each, nothing posted):
  frames: f1, f2, f3, f4 at quality=medium (about $0.06 each, ~$0.25)  -> frames/
  clips : s1 4 s + s2 6 s + s3 6 s = 16 s at $0.12/s = $1.92          -> video/
  f4 is the end-card still (no clip; zoomed in the edit).

Run where AZURE_OPENAI_* and GOOGLE_SA_JSON (vertex) are set, with the chandataare repo checked out:
  pip install google-genai google-auth pillow
  python3 make_sharma_ji.py --repo /path/to/chandataare                      # dry run, prints cost
  python3 make_sharma_ji.py --repo /path/to/chandataare --confirm-spend 2.20 # frames, then clips
Re-running skips anything already made. It refuses to start if the estimate is over the cap.
"""
import argparse, base64, io, json, os, sys, time, urllib.request, urllib.error, uuid

HERE = os.path.dirname(os.path.abspath(__file__))
FRAMES_DIR = os.path.join(HERE, "frames"); OUT = os.path.join(HERE, "video")
FRAME_COST = {"low": 0.02, "medium": 0.063, "high": 0.25}
VEO_RATE = 0.12
VEO_MODEL = "veo-3.1-fast-generate-001"

STYLE = ("Cinematic photograph, vertical 9:16, 35mm lens, shallow depth of field, real-world textures. "
         "Photorealistic middle-class Indian living room in the evening: sofa with cushions, a low wooden coffee table, "
         "warm tube-light and lamp light, an open front door. The REAL people are photorealistic: "
         "MUMMA, an Indian mother in her early 30s in a simple cotton kurta; the NEIGHBOUR AUNTY, a plump Indian woman in her 50s "
         "in a bright pink saree with a big red bindi and gold bangles, holding a small steel tea cup; and the SON, a real "
         "6-year-old Indian boy with short black hair in a pale yellow T-shirt with small navy stars. "
         "The BOOK is the exact printed Chanda Taare hardcover from the reference images (landscape hardcover, 'Chanda Taare' logo "
         "top-left, smiling crescent moon, title 'Aarav and the Moonlight Cupboard'; inside, a full-width illustration on top of each "
         "spread and a cream text panel below), as real printed paper. "
         "The ONLY animated character is STORYBOOK AARAV: a Pixar-style 3D version of the boy from the book illustrations "
         "(short black hair, big brown eyes, pale yellow pyjamas with small navy stars), as if an animated character stepped into a "
         "live-action shot. All people are fictional. No extra text, no watermark.")

FRAMES = {
 "f1": ("cover", "THE TAUNT. The neighbour aunty stands in the open front door, one hand raised mid-boast, eyebrows up, smug. "
        "Mumma, in the foreground, has turned her head slowly to look at her son. The son sits on the sofa holding the closed "
        "Chanda Taare hardcover on his lap, looking calm. Comic family-drama framing, slight dutch angle."),
 "f2": ("spread", "THE BURST. The son sits calmly at the coffee table with the real Chanda Taare book open in front of him "
        "(the reference spread). Out of the right-hand page, Storybook Aarav bursts upward in a whirl of golden stars and sparks, "
        "his lower half still flat printed artwork on the page, his upper half 3D, paper rippling around him. The son watches, "
        "unbothered. Mumma and the aunty in the soft-focus background, jaws dropping."),
 "f3": ("spread", "THE COMEBACK. The real son and the 3D Storybook Aarav stand side by side on the rug in front of the open "
        "book, both with arms folded, same pose, same yellow star outfits, looking at the neighbour aunty with calm swagger. "
        "The aunty in the doorway is frozen, mouth open, her steel tea cup tilting. Medium-wide, low angle on the two kids."),
 "f4": ("spread", "THE HIGH-FIVE. The real son and the 3D Storybook Aarav jump and high-five over the open Chanda Taare book, "
        "golden sparks bursting from their hands. Joyful, bright, slight slow-motion feel. Background softly blurred."),
}

NEGATIVE = ("text, captions, subtitles, watermark, extra fingers, distorted face, a third child, a second aunty, "
            "changing the book cover, scary, horror")
SHOTS = [
 ("s1", "f1.png", 4,
  "The neighbour aunty in the doorway says loudly and proudly in Hindi, with clear lip sync: "
  "\"Sharma ji ke bete ne toh poori Ramayan padh li!\" Mumma slowly turns her head to stare at her son. "
  "Quick dramatic camera push-in on Mumma's face. Sound: aunty's voice, then a TV-serial dramatic zoom sting."),
 ("s2", "f2.png", 6,
  "Storybook Aarav bursts the rest of the way out of the printed page in a whirl of golden stars, does a flip in slow motion and "
  "lands on the coffee table next to the real boy; both fold their arms at the same moment. The book's illustrations stay flat print. "
  "Sound: big magical whoosh, slow-motion drum hit on the landing. No dialogue."),
 ("s3", "f3.png", 6,
  "The animated Storybook Aarav looks at the aunty and says in Hindi, calm and smug, with clear lip sync: "
  "\"Aunty, Sharma ji ke bete ne kahani padhi. Meri toh kahani hi mere upar hai.\" "
  "The aunty's jaw drops and her steel tea cup tilts and spills tea on the floor. The real boy smirks. Comic timing."),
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



def make_frames(a, ids):
    ep = os.environ["AZURE_OPENAI_ENDPOINT"].rstrip("/"); key = os.environ["AZURE_OPENAI_API_KEY"]
    dep = os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"]; ver = os.environ.get("AZURE_OPENAI_API_VERSION", "2025-04-01-preview")
    from PIL import Image
    def png(p):
        b_ = io.BytesIO(); Image.open(p).convert("RGB").save(b_, "PNG"); return b_.getvalue()
    refs = {"cover": os.path.join(a.repo, a.cover), "spread": os.path.join(a.repo, a.spread)}
    pngs = {k: png(v) for k, v in refs.items()}
    os.makedirs(FRAMES_DIR, exist_ok=True)
    url = f"{ep}/openai/deployments/{dep}/images/edits?api-version={ver}"
    os.makedirs(OUT, exist_ok=True); log = open(os.path.join(OUT, "generation-log.jsonl"), "a")
    def note(rec): log.write(json.dumps({**rec, "t": time.time()}) + "\n"); log.flush()
    for fid in ids:
        main_ref, scene = FRAMES[fid]
        b = uuid.uuid4().hex; parts = []
        def field(n, v): parts.append(f'--{b}\r\nContent-Disposition: form-data; name="{n}"\r\n\r\n{v}\r\n'.encode())
        field("prompt", f"{STYLE}\n\nScene: {scene}"); field("size", "1024x1536"); field("quality", a.quality); field("n", "1")
        for k in [main_ref] + [x for x in pngs if x != main_ref]:
            parts.append(f'--{b}\r\nContent-Disposition: form-data; name="image[]"; filename="{k}.png"\r\nContent-Type: image/png\r\n\r\n'.encode() + pngs[k] + b"\r\n")
        parts.append(f"--{b}--\r\n".encode())
        req = urllib.request.Request(url, data=b"".join(parts), method="POST",
              headers={"api-key": key, "Content-Type": f"multipart/form-data; boundary={b}"})
        print(f"{fid}: generating...", flush=True)
        try:
            with urllib.request.urlopen(req, timeout=300) as r: data = json.load(r)
        except urllib.error.HTTPError as e:
            body = e.read()[:400]; print(f"{fid}: HTTP {e.code} {body!r}")
            note({"id": fid, "kind": "frame", "ok": False, "quality": a.quality,
                  "reason": "moderation_blocked" if b"moderation_blocked" in body else f"HTTP {e.code}"}); continue
        open(os.path.join(FRAMES_DIR, f"{fid}.png"), "wb").write(base64.b64decode(data["data"][0]["b64_json"]))
        print(f"{fid}: saved", flush=True)
        note({"id": fid, "kind": "frame", "ok": True, "quality": a.quality})


def veo_rest(a, prompt, img_bytes, secs):
    """Vertex Veo via REST with an API key (GEMINI_API_KEY + --veo-project). Returns (mp4 bytes or None, reason)."""
    key = os.environ.get("GEMINI_API_KEY") or sys.exit("GEMINI_API_KEY is not set")
    base = (f"https://aiplatform.googleapis.com/v1/projects/{a.veo_project}/locations/{a.location}"
            f"/publishers/google/models/{VEO_MODEL}")
    hdr = {"x-goog-api-key": key, "Content-Type": "application/json"}
    def call(url, body):
        req = urllib.request.Request(url, data=json.dumps(body).encode(), headers=hdr)
        with urllib.request.urlopen(req, timeout=300) as r: return json.load(r)
    body = {"instances": [{"prompt": prompt, "image": {"bytesBase64Encoded": base64.b64encode(img_bytes).decode(),
                                                       "mimeType": "image/png"}}],
            "parameters": {"aspectRatio": "9:16", "durationSeconds": secs, "resolution": "1080p", "sampleCount": 1,
                           "negativePrompt": NEGATIVE, "personGeneration": "allow_all", "generateAudio": True}}
    try:
        op = call(base + ":predictLongRunning", body)
    except urllib.error.HTTPError as e:
        return None, f"HTTP {e.code} {e.read()[:400]!r}"
    while True:
        time.sleep(10)
        r = call(base + ":fetchPredictOperation", {"operationName": op["name"]})
        if r.get("done"): break
    if "error" in r: return None, r["error"]
    vids = (r.get("response") or {}).get("videos") or []
    if not vids or "bytesBase64Encoded" not in vids[0]:
        return None, (r.get("response") or {}).get("raiMediaFilteredReasons") or r.get("response")
    return base64.b64decode(vids[0]["bytesBase64Encoded"]), None


def make_clips(a, shots):
    if a.veo_project:
        os.makedirs(OUT, exist_ok=True)
        log = open(os.path.join(OUT, "generation-log.jsonl"), "a")
        for sid, frame, secs, prompt in shots:
            fp = os.path.join(FRAMES_DIR, frame)
            if not os.path.exists(fp):
                print(f"[{sid}] skipped: {frame} missing"); continue
            print(f"[{sid}] {secs}s from {frame}", flush=True)
            data, reason = veo_rest(a, prompt, open(fp, "rb").read(), secs)
            if data is None:
                print(f"[{sid}] no video: {reason}", flush=True)
                log.write(json.dumps({"id": sid, "ok": False, "reason": str(reason), "t": time.time()}) + "\n"); log.flush()
                continue
            out = os.path.join(OUT, sid + ".mp4"); open(out, "wb").write(data)
            print(f"[{sid}] saved {out}", flush=True)
            log.write(json.dumps({"id": sid, "ok": True, "seconds": secs, "t": time.time()}) + "\n"); log.flush()
        return
    from google.genai import types
    client = client_for("vertex", a.location)
    os.makedirs(OUT, exist_ok=True)
    log = open(os.path.join(OUT, "generation-log.jsonl"), "a")
    for sid, frame, secs, prompt in shots:
        fp = os.path.join(FRAMES_DIR, frame)
        if not os.path.exists(fp):
            print(f"[{sid}] skipped: {frame} missing"); continue
        print(f"[{sid}] {secs}s from {frame}", flush=True)
        cfg = dict(aspect_ratio="9:16", duration_seconds=secs, resolution="1080p", number_of_videos=1,
                   negative_prompt=NEGATIVE, person_generation="allow_all", generate_audio=True)
        op = client.models.generate_videos(model=VEO_MODEL, prompt=prompt,
            image=types.Image(image_bytes=open(fp, "rb").read(), mime_type="image/png"),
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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", default=os.environ.get("CHANDATAARE_REPO", "."))
    ap.add_argument("--cover", default="books/finished-books-2026-11-13/aarav/moonlight-cupboard/front-cover.jpg")
    ap.add_argument("--spread", default="books/finished-books-2026-11-13/aarav/moonlight-cupboard/pages/spread-01.jpg")
    ap.add_argument("--quality", default="medium", choices=["low", "medium", "high"])
    ap.add_argument("--location", default="us-central1")
    ap.add_argument("--veo-project", default=os.environ.get("GCP_PROJECT"),
                    help="Vertex project; with GEMINI_API_KEY uses the REST API-key route instead of GOOGLE_SA_JSON")
    ap.add_argument("--confirm-spend", type=float)
    a = ap.parse_args()
    fids = [f for f in FRAMES if not os.path.exists(os.path.join(FRAMES_DIR, f + ".png"))]
    shots = [s for s in SHOTS if not os.path.exists(os.path.join(OUT, s[0] + ".mp4"))]
    est = len(fids) * FRAME_COST[a.quality] + sum(s[2] for s in shots) * VEO_RATE
    print(f"to make: frames {fids} ({a.quality}), clips {[s[0] for s in shots]} -> about ${est:.2f}")
    if a.confirm_spend is None:
        print("Dry run. Add --confirm-spend 2.20 to generate."); return
    if a.confirm_spend + 1e-9 < est:
        sys.exit(f"Estimate ${est:.2f} is over the cap ${a.confirm_spend:.2f}. Nothing generated.")
    if fids: make_frames(a, fids)
    if shots: make_clips(a, shots)


if __name__ == "__main__":
    main()
