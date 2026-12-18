#!/usr/bin/env python3
"""Hero ki Entry Reel edit (v4). Usage: build_reel.py <src_dir> <out_dir>
src_dir holds video/{f1,f2b,f3-v2,f4}.mp4, video/endcard.png, audio/{hero-music,mumma}.mp3"""
import os, subprocess, sys
SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True); T = os.path.join(OUT, "tmp"); os.makedirs(T, exist_ok=True)
FONT = os.environ.get("REEL_FONT", "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf")
W, H, FPS = 1080, 1920, 24
V = lambda n: os.path.join(SRC, "video", n); A = lambda n: os.path.join(SRC, "audio", n)
def run(args): subprocess.run(["ffmpeg", "-v", "error", "-y"] + args, check=True)
ENC = ["-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-r", str(FPS), "-an"]

cap_n = [0]
def cap(text, t0, t1, size=86, color="white", y="h*0.64"):
    cap_n[0] += 1; p = os.path.join(T, f"cap{cap_n[0]}.txt"); open(p, "w").write(text)
    a = f"if(lt(t-{t0},0.12),(t-{t0})/0.12,1)"
    return (f"drawtext=fontfile={FONT}:textfile={p}:fontsize={size}:fontcolor={color}:borderw=9:bordercolor=black@0.95"
            f":shadowx=0:shadowy=6:shadowcolor=black@0.5:line_spacing=10:text_align=C:x=(w-text_w)/2:y={y}:alpha='{a}':enable='between(t,{t0},{t1})'")
def fit(): return f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1"
def zoomto(cw, ch, x, y): return f"crop={cw}:{ch}:{x}:{y},scale={W}:{H},setsar=1"

# A: hook, f1 src 0.5-4.0 at 1.4x -> 2.5 s, slow push-in
run(["-i", V("f1.mp4"), "-vf",
     f"trim=0.5:4.0,setpts=(PTS-STARTPTS)/1.4,fps={FPS},{fit()},"
     f"zoompan=z='1+0.0016*on':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s={W}x{H}:fps={FPS},"
     + cap("Bedtime story...\nya kuch aur?", 0.1, 2.5), "-t", "2.5"] + ENC + [f"{T}/A.mp4"])

# B: pop-out with speed ramp: src 0-1 @2x (0.5s), 1-2 @0.5x slow-mo (2.0s), 2-4.5 @1.25x (2.0s)
fb = (f"[0:v]{fit()},split=3[a][b][c];"
      f"[a]trim=0:1,setpts=(PTS-STARTPTS)/2,fps={FPS}[a1];"
      f"[b]trim=1:2,setpts=PTS-STARTPTS,minterpolate=fps=48:mi_mode=mci:mc_mode=aobmc,setpts=2*PTS,fps={FPS},fade=in:st=0:d=0.18:color=white[b1];"
      f"[c]trim=2:4.5,setpts=(PTS-STARTPTS)/1.25,fps={FPS}[c1];"
      f"[a1][b1][c1]concat=n=3:v=1:a=0,"
      + cap("HERO KI ENTRY!", 0.6, 2.9, size=104, color="0xFFD23F", y="h*0.72") + "[v]")
run(["-i", V("f2b.mp4"), "-filter_complex", fb, "-map", "[v]", "-t", "4.5"] + ENC + [f"{T}/B.mp4"])

# C: the line, punch-in on "Naam yaad rakhna"
fc = (f"[0:v]{fit()},split=2[a][b];[a]trim=0:3.4,setpts=PTS-STARTPTS[a1];"
      f"[b]trim=3.4:6.0,setpts=PTS-STARTPTS,{zoomto(900,1600,90,120)}[b1];"
      f"[a1][b1]concat=n=2:v=1:a=0,"
      + cap("Main hoon AARAV", 0.25, 1.6) + "," + cap("is kahani ka\nHERO", 1.8, 3.4)
      + "," + cap("Naam yaad\nrakhna!", 3.4, 5.6, size=100, color="0xFFD23F") + "[v]")
run(["-i", V("f3-v2.mp4"), "-filter_complex", fc, "-map", "[v]", "-t", "6.0"] + ENC + [f"{T}/C.mp4"])

# D: Mumma calls: zoom on the doorway, then reveal the dive and the book closing
fd = (f"[0:v]{fit()},split=2[a][b];[a]trim=0:0.7,setpts=PTS-STARTPTS,{zoomto(700,1244,380,0)}[a1];"
      f"[b]trim=0.7:4.0,setpts=PTS-STARTPTS[b1];[a1][b1]concat=n=2:v=1:a=0,"
      + cap("AARAV!", 0.05, 0.85, size=130, color="0xFF4D4D", y="h*0.42") + ","
      + cap("Homework kiya?", 0.9, 2.3, size=92) + "," + cap("Hero gayab.", 2.6, 4.0, size=92) + "[v]")
run(["-i", V("f4.mp4"), "-filter_complex", fd, "-map", "[v]", "-t", "4.0"] + ENC + [f"{T}/D.mp4"])

# E: end card 3 s, gentle push-in
run(["-loop", "1", "-i", V("endcard.png"), "-vf",
     f"zoompan=z='1+0.0008*on':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s={W}x{H}:fps={FPS},fade=in:st=0:d=0.2",
     "-t", "3.0"] + ENC + [f"{T}/E.mp4"])

open(f"{T}/list.txt", "w").write("".join(f"file '{T}/{s}.mp4'\n" for s in "ABCDE"))
run(["-f", "concat", "-safe", "0", "-i", f"{T}/list.txt", "-c", "copy", f"{T}/video.mp4"])

# Sound effects (synthesised)
run(["-f", "lavfi", "-i", "aevalsrc='0.9*sin(2*PI*(55+90*exp(-14*t))*t)*exp(-7*t)':s=48000:d=0.6", f"{T}/thump.wav"])
run(["-f", "lavfi", "-i", "anoisesrc=d=0.35:c=brown:a=1:r=48000", "-af",
     "lowpass=f=900,afade=out:st=0.02:d=0.33,volume=2.2", f"{T}/slam.wav"])
run(["-f", "lavfi", "-i", "anoisesrc=d=0.7:c=pink:a=0.6:r=48000", "-af",
     "highpass=f=600,afade=in:st=0:d=0.5,afade=out:st=0.5:d=0.2", f"{T}/whoosh.wav"])

# Audio mix. Timeline: A 0-2.5, B 2.5-7.0, C 7.0-13.0, D 13.0-17.0, E 17.0-20.0
ms = lambda s: int(s * 1000)
fa = ";".join([
    # music: full under A/B, ducked under the line, hard stop on Mumma's call, back for the end card
    "[0:a]atrim=0:13.0,asetpts=PTS-STARTPTS,volume='if(lt(t,6.9),0.9,0.28)':eval=frame,afade=out:st=12.9:d=0.08[m1]",
    f"[0:a]atrim=21.0:24.0,asetpts=PTS-STARTPTS,afade=in:st=0:d=0.15,afade=out:st=2.4:d=0.6,adelay={ms(17.0)}:all=1[m2]",
    "[1:a]atrim=0.5:4.0,asetpts=PTS-STARTPTS,atempo=1.4,volume=0.45[sa]",
    "[2:a]asplit=3[b0][b1][b2]",
    "[b0]atrim=0:1,asetpts=PTS-STARTPTS,atempo=2.0[b0x]",
    "[b1]atrim=1:2,asetpts=PTS-STARTPTS,atempo=0.5[b1x]",
    "[b2]atrim=2:4.5,asetpts=PTS-STARTPTS,atempo=1.25[b2x]",
    f"[b0x][b1x][b2x]concat=n=3:v=0:a=1,volume=0.55,adelay={ms(2.5)}:all=1[sb]",
    f"[3:a]atrim=0:6.0,asetpts=PTS-STARTPTS,volume=1.25,adelay={ms(7.0)}:all=1[sc]",
    f"[4:a]volume=1.5,adelay={ms(13.05)}:all=1[mum]",
    f"[5:a]adelay={ms(13.85)}:all=1[th]",
    f"[6:a]adelay={ms(16.2)}:all=1[sl]",
    f"[7:a]adelay={ms(2.0)}:all=1[wh]",
    "[m1][m2][sa][sb][sc][mum][th][sl][wh]amix=inputs=9:normalize=0:duration=longest,"
    "atrim=0:20.0,loudnorm=I=-14:TP=-1.0:LRA=11,aresample=48000[out]",
])
run(["-i", A("hero-music.mp3"), "-i", V("f1.mp4"), "-i", V("f2b.mp4"), "-i", V("f3-v2.mp4"),
     "-i", A("mumma.mp3"), "-i", f"{T}/thump.wav", "-i", f"{T}/slam.wav", "-i", f"{T}/whoosh.wav",
     "-filter_complex", fa, "-map", "[out]", "-c:a", "pcm_s16le", f"{T}/mix.wav"])

run(["-i", f"{T}/video.mp4", "-i", f"{T}/mix.wav", "-map", "0:v", "-map", "1:a", "-c:v", "copy",
     "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", f"{OUT}/hero-ki-entry-reel.mp4"])
print("done", f"{OUT}/hero-ki-entry-reel.mp4")
