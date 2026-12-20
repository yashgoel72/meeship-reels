import json,subprocess
from script import LINES
from tts import tts
out=[]
for i,(id,t,c,s) in enumerate(LINES):
    f=f"vo_{i:02d}_{id}.mp3"
    assert tts(t,f,"hi-IN-SwaraNeural",("cheerful" if s else None),"+20%")
    # trim silence both ends
    w=f"vo_{i:02d}.wav"
    subprocess.run(["ffmpeg","-v","error","-y","-i",f,"-af","silenceremove=start_periods=1:start_threshold=-55dB,areverse,silenceremove=start_periods=1:start_threshold=-55dB,areverse","-ar","48000",w],check=True)
    d=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",w]))
    out.append({"id":id,"file":w,"dur":d,"caption":c}); print(id,round(d,2))
json.dump(out,open("vo.json","w"),ensure_ascii=False,indent=1)
print("total",sum(x['dur'] for x in out))
