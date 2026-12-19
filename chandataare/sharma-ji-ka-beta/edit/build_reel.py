#!/usr/bin/env python3
"""Sharma ji ka beta Reel edit. Usage: build_reel.py <sharma_dir> <music.mp3> <out_dir>
sharma_dir holds video/{s1,s2,s3}.mp4. Veo clips have 150 px black bars: cropped to fill 9:16."""
import os, subprocess, sys
SRC, MUSIC, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True); T = os.path.join(OUT, "tmp"); os.makedirs(T, exist_ok=True)
FONT = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
W, H, FPS = 1080, 1920, 24
V = lambda n: os.path.join(SRC, "video", n)
def run(args): subprocess.run(["ffmpeg", "-v", "error", "-y"] + args, check=True)
ENC = ["-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-r", str(FPS), "-an"]
YEL = "0xFFD23F"

cap_n = [0]
def cap(text, t0, t1, size=84, color="white", y="h*0.69"):
    cap_n[0] += 1; p = os.path.join(T, f"cap{cap_n[0]}.txt"); open(p, "w").write(text)
    a = f"if(lt(t-{t0},0.12),(t-{t0})/0.12,1)"
    return (f"drawtext=fontfile={FONT}:textfile={p}:fontsize={size}:fontcolor={color}:borderw=9:bordercolor=black@0.95"
            f":shadowx=0:shadowy=6:shadowcolor=black@0.5:line_spacing=10:text_align=C:x=(w-text_w)/2:y={y}:alpha='{a}':enable='between(t,{t0},{t1})'")
FIT = f"crop=1080:1620:0:150,crop=912:1620:84:0,scale={W}:{H},setsar=1"
def blur_bottom(inp, out, y0=1600):
    # soften the book's garbled printed text
    return (f"[{inp}]split=2[bb0][bb1];[bb1]crop={W}:{H-y0}:0:{y0},boxblur=14:2[bbl];"
            f"[bb0][bbl]overlay=0:{y0}[{out}]")

# A: the taunt (s1, 4.0 s)
run(["-i", V("s1.mp4"), "-vf", f"{FIT},"
     + cap("Sharma ji ke bete ne toh\npoori Ramayan padh li!", 0.1, 2.65, size=80)
     + "," + cap("Mumma ka look...", 2.75, 4.0, size=84, color=YEL), "-t", "4.0"] + ENC + [f"{T}/A.mp4"])

# B: the burst (s2) with a speed ramp: 0-1.2 @1x, 1.2-2.8 @1.6x (the flip), 2.8-6.0 @1x  -> 5.4 s
RAMP = [(0, 1.2, 1.0), (1.2, 2.8, 1.6), (2.8, 6.0, 1.0)]
fb = (f"[0:v]{FIT}[f];" + blur_bottom("f", "fb") + ";[fb]split=3[a][b][c];"
      + ";".join(f"[{k}]trim={s}:{e},setpts=(PTS-STARTPTS)/{r},fps={FPS}[{k}1]" for k, (s, e, r) in zip("abc", RAMP))
      + ";[a1][b1][c1]concat=n=3:v=1:a=0,"
      + cap("Kahani se\nseedha bahar!", 0.25, 2.2, size=100, color=YEL)
      + "," + cap("Ek main.\nEk kahani wala main.", 2.5, 5.4) + "[v]")
run(["-i", V("s2.mp4"), "-filter_complex", fb, "-map", "[v]", "-t", "5.4"] + ENC + [f"{T}/B.mp4"])

# C: the comeback (s3, 6.0 s)
fc = (f"[0:v]{FIT}[f];" + blur_bottom("f", "fb") + ";[fb]"
      + cap("Aunty, Sharma ji ke bete ne\nkahani padhi.", 0.15, 3.05, size=70)
      + "," + cap("Meri toh kahani hi\nMERE UPAR hai!", 3.15, 6.0, size=96, color=YEL) + "[v]")
run(["-i", V("s3.mp4"), "-filter_complex", fc, "-map", "[v]", "-t", "6.0"] + ENC + [f"{T}/C.mp4"])

# D: end card on a blurred freeze of s3's last frame (3.5 s)
run(["-sseof", "-0.1", "-i", V("s3.mp4"), "-frames:v", "1", "-vf", FIT, f"{T}/last.png"])
p1 = os.path.join(T, "end1.txt"); open(p1, "w").write("Padhe nahi,\nkahani mein\nkhud aaye.")
p2 = os.path.join(T, "end2.txt"); open(p2, "w").write("Apne bachche ki apni kahani")
p3 = os.path.join(T, "end3.txt"); open(p3, "w").write("chandataare.com")
fd = (f"gblur=sigma=28,eq=brightness=-0.22:saturation=0.8,"
      f"zoompan=z='1+0.0008*on':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s={W}x{H}:fps={FPS},"
      f"drawtext=fontfile={FONT}:textfile={p1}:fontsize=110:fontcolor={YEL}:borderw=8:bordercolor=black@0.9:line_spacing=14:text_align=C:x=(w-text_w)/2:y=h*0.27,"
      f"drawtext=fontfile={FONT}:textfile={p2}:fontsize=56:fontcolor=white:borderw=5:bordercolor=black@0.9:x=(w-text_w)/2:y=h*0.58,"
      f"drawtext=fontfile={FONT}:textfile={p3}:fontsize=72:fontcolor=0x1B2A5C:box=1:boxcolor=white:boxborderw=28:x=(w-text_w)/2:y=h*0.68,"
      f"fade=in:st=0:d=0.25")
run(["-loop", "1", "-i", f"{T}/last.png", "-vf", fd, "-t", "3.5"] + ENC + [f"{T}/D.mp4"])

open(f"{T}/list.txt", "w").write("".join(f"file '{T}/{s}.mp4'\n" for s in "ABCD"))
run(["-f", "concat", "-safe", "0", "-i", f"{T}/list.txt", "-c", "copy", f"{T}/video.mp4"])

# Synth effects: TV-serial "dhum ta-dum" sting, whoosh, sad trombone "wah-wah"
run(["-f", "lavfi", "-i", "aevalsrc='0.9*(sin(2*PI*65*t)*exp(-6*t)+sin(2*PI*65*(t-0.2))*exp(-6*(t-0.2))*gte(t,0.2)+1.3*sin(2*PI*49*(t-0.4))*exp(-3*(t-0.4))*gte(t,0.4))':s=48000:d=1.4", f"{T}/sting.wav"])
run(["-f", "lavfi", "-i", "anoisesrc=d=0.7:c=pink:a=0.6:r=48000", "-af",
     "highpass=f=600,afade=in:st=0:d=0.5,afade=out:st=0.5:d=0.2", f"{T}/whoosh.wav"])
trom = "+".join(f"gte(t,{s})*lt(t,{s+d})*0.35*(sin(2*PI*{f}*(1-0.04*(t-{s}))*t)+0.5*sin(4*PI*{f}*(1-0.04*(t-{s}))*t))*sin(PI*(t-{s})/{d})"
                for s, d, f in [(0, 0.28, 233), (0.3, 0.28, 220), (0.6, 0.28, 208), (0.9, 0.7, 196)])
run(["-f", "lavfi", "-i", f"aevalsrc='{trom}':s=48000:d=1.6", "-af", "lowpass=f=2500", f"{T}/wahwah.wav"])

ms = lambda s: int(s * 1000)
B0, C0, D0, END = 4.0, 9.4, 15.4, 18.9
fa = ";".join([
    "[0:a]atrim=0:4.0,asetpts=PTS-STARTPTS,volume=1.2[sa]",
    "[1:a]asplit=3[b0][b1][b2]",
    "[b0]atrim=0:1.2,asetpts=PTS-STARTPTS[b0x]",
    "[b1]atrim=1.2:2.8,asetpts=PTS-STARTPTS,atempo=1.6[b1x]",
    "[b2]atrim=2.8:6.0,asetpts=PTS-STARTPTS[b2x]",
    f"[b0x][b1x][b2x]concat=n=3:v=0:a=1,volume=0.8,adelay={ms(B0)}:all=1[sb]",
    f"[2:a]atrim=0:6.0,asetpts=PTS-STARTPTS,volume=1.3,adelay={ms(C0)}:all=1[sc]",
    f"[3:a]atrim=0:5.4,asetpts=PTS-STARTPTS,afade=in:st=0:d=0.1,volume=0.8,adelay={ms(B0)}:all=1[m1]",
    f"[3:a]atrim=5.4:11.4,asetpts=PTS-STARTPTS,volume=0.18,adelay={ms(C0)}:all=1[m2]",
    f"[3:a]atrim=20.5:24.0,asetpts=PTS-STARTPTS,afade=in:st=0:d=0.15,afade=out:st=2.8:d=0.7,volume=0.85,adelay={ms(D0)}:all=1[m3]",
    f"[4:a]volume=1.0,adelay={ms(2.7)}:all=1[st]",
    f"[5:a]adelay={ms(3.7)}:all=1[wh]",
    f"[6:a]volume=1.1,adelay={ms(C0+5.3)}:all=1[ww]",
    f"[sa][sb][sc][m1][m2][m3][st][wh][ww]amix=inputs=9:normalize=0:duration=longest,"
    f"atrim=0:{END},loudnorm=I=-14:TP=-1.0:LRA=11,aresample=48000[out]",
])
run(["-i", V("s1.mp4"), "-i", V("s2.mp4"), "-i", V("s3.mp4"), "-i", MUSIC,
     "-i", f"{T}/sting.wav", "-i", f"{T}/whoosh.wav", "-i", f"{T}/wahwah.wav",
     "-filter_complex", fa, "-map", "[out]", "-c:a", "pcm_s16le", f"{T}/mix.wav"])
run(["-i", f"{T}/video.mp4", "-i", f"{T}/mix.wav", "-map", "0:v", "-map", "1:a", "-c:v", "copy",
     "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", f"{OUT}/sharma-ji-ka-beta-reel.mp4"])
print("done", f"{OUT}/sharma-ji-ka-beta-reel.mp4")
