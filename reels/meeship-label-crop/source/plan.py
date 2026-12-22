import json,subprocess,math
T=1.1; B=60/130; H=B/2
order=[("a1","a1_1",.10),("d1","d1_1",.04),("a2","a2_1",.05),("d2","d2_1",.06),("a3","a3_0",.05),("a4","a4_0",.06),("a5","a5_0",.20),("d3","d3_1",.08),("d4","d4_1",.10),("a6","a6_1",.10),("a7","a7_1",.06)]
SIL=.42 # extra pause before "pachchees"
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def snap(t): return math.ceil((t-.03)/H)*H
t=.0; L={}; inp=[];fil=[];k=0
for n,f,g in order:
    s=.06 if n=='a1' else snap(t+g)
    d=dur(f"vo/{f}.wav")/T
    if n=='a2':
        # split before pachchees and land its first syllable on a beat
        cut=1.30/T; want=math.ceil((s+cut+.30)/B)*B; off=want-(s+cut)-.05
        inp+=['-i',f'vo/{f}.wav','-i',f'vo/{f}.wav']
        fil.append(f"[{k}:a]atrim=0:1.30,afade=t=out:st=1.27:d=0.03,atempo={T},loudnorm=I=-16:TP=-1.5,aresample=48000,adelay={int(s*1000)}:all=1[v{k}]")
        fil.append(f"[{k+1}:a]atrim=1.30,asetpts=PTS-STARTPTS,afade=t=in:d=0.02,atempo={T},volume=1.5,aresample=48000,adelay={int((s+cut+off)*1000)}:all=1[v{k+1}]");k+=2
        L[n]=dict(s=s,d=d+off,slam=want); d+=off
    else:
        inp+=['-i',f'vo/{f}.wav'];fil.append(f"[{k}:a]atempo={T},loudnorm=I=-16:TP=-1.5,aresample=48000,adelay={int(s*1000)}:all=1[v{k}]");k+=1
        L[n]=dict(s=s,d=d)
    t=s+d
total=round(math.ceil((t+.55)*30)/30,3)
json.dump(dict(L=L,T=T,B=B,total=total),open('tl.json','w'))
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',';'.join(fil)+';'+''.join(f'[v{i}]' for i in range(k))+f'amix=inputs={k}:normalize=0,apad=whole_dur={total}[o]','-map','[o]','-t',str(total),'vo.wav'],check=True)
for n in L: print(n,{a:round(b,2) for a,b in L[n].items()})
print(total)
