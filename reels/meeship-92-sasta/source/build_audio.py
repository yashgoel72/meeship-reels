import json,subprocess,re
vo=json.load(open('vo.json'))
TEMPO=1.15; GAP={'kaise':0.25,'suno':0.2,'pick':0.1,'same':0.3,'cta':0.3}
t=0.35; parts=[]; tl=[]
for i,x in enumerate(vo):
    o=f"a_{i:02d}.wav"
    subprocess.run(["ffmpeg","-v","error","-y","-i",x['file'],"-af",f"atempo={TEMPO}",o],check=True)
    d=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",o]))
    # word timings: proportional to letters, pauses after punctuation
    words=x['caption'].split()
    wts=[len(re.sub(r'[^\w₹]','',w))+2+(4 if re.search(r'[.!?,]$',w) else 0) for w in words]
    tot=sum(wts); acc=0; wl=[]
    for w,wt in zip(words,wts):
        wl.append({"w":w,"t":round(t+d*acc/tot,3)}); acc+=wt
    tl.append({"id":x['id'],"start":round(t,3),"end":round(t+d,3),"words":wl})
    parts.append((t,o)); t+=d+GAP.get(vo[i+1]['id'] if i+1<len(vo) else '',0.15)
total=t+1.2
inputs=[];flt=[]
for k,(st,o) in enumerate(parts):
    inputs+=["-i",o]; flt.append(f"[{k}]adelay={int(st*1000)}|{int(st*1000)}[d{k}]")
flt.append("".join(f"[d{k}]" for k in range(len(parts)))+f"amix=inputs={len(parts)}:normalize=0,apad,atrim=0:{total:.3f},loudnorm=I=-14:TP=-1.5:LRA=11[out]")
subprocess.run(["ffmpeg","-v","error","-y",*inputs,"-filter_complex",";".join(flt),"-map","[out]","-ar","48000","-ac","2","vo_full.wav"],check=True)
json.dump({"total":round(total,3),"lines":tl},open("timeline.json","w"),ensure_ascii=False,indent=1)
print("total",total); [print(l['id'],l['start'],l['end']) for l in tl]
