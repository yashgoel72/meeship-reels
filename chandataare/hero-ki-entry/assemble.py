"""Join video/f1,f2b,f3,f4.mp4 + a 2 s end card into hero-ki-entry-draft.mp4 (1080x1920)."""
import os, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); V = os.path.join(H, "video")
ids = ["f1", "f2b", "f3", "f4"]; miss = [i for i in ids if not os.path.exists(os.path.join(V, i + ".mp4"))]
if miss: sys.exit(f"missing clips: {miss}")
inp = []; fl = []
for k, i in enumerate(ids):
    inp += ["-i", os.path.join(V, i + ".mp4")]
    fl.append(f"[{k}:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1[v{k}];"
              f"[{k}:a]aresample=48000,aformat=channel_layouts=stereo[a{k}];")
n = len(ids)
inp += ["-loop", "1", "-t", "2", "-i", os.path.join(V, "endcard.png"), "-f", "lavfi", "-t", "2", "-i", "anullsrc=r=48000:cl=stereo"]
fl.append(f"[{n}:v]fps=30,setsar=1,format=yuv420p[v{n}];[{n+1}:a]anull[a{n}];")
fl.append("".join(f"[v{k}][a{k}]" for k in range(n + 1)) + f"concat=n={n+1}:v=1:a=1[v][a]")
out = os.path.join(H, "hero-ki-entry-draft.mp4")
subprocess.run(["ffmpeg", "-y", *inp, "-filter_complex", "".join(fl), "-map", "[v]", "-map", "[a]",
                "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-c:a", "aac", "-b:a", "160k", out], check=True)
print("saved", out)
