import json,subprocess
T=1.07
order=[("a1","a1_0"),("d1","d1_1"),("a2","a2_0"),("d2","d2_1"),("a3","a3_1"),("d3","d3_0"),("a4","a4_0"),("a5","a5_0"),("d4","d4_0"),("a6","a6_0"),("a7","a7_0")]
gap={"a1":.12,"d1":.05,"a2":.10,"d2":.12,"a3":.12,"d3":.10,"a4":.05,"a5":.08,"d4":.12,"a6":.08,"a7":0}
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
t=.15; L={}
inp=[];fil=[]
for i,(n,f) in enumerate(order):
    d=dur(f"vo/{f}.wav")/T
    L[n]=dict(s=round(t,3),d=round(d,3)); inp+=['-i',f'vo/{f}.wav']
    fil.append(f"[{i}:a]atempo={T},loudnorm=I=-16:TP=-1.5,aresample=48000,adelay={int(t*1000)}:all=1[v{i}]")
    t+=d+gap[n]
total=round(t+.75,2)
json.dump(dict(L=L,T=T,total=total),open('tl.json','w'))
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',';'.join(fil)+';'+''.join(f'[v{i}]' for i in range(len(order)))+f'amix=inputs={len(order)}:normalize=0,apad=whole_dur={total}[o]','-map','[o]','-t',str(total),'vo.wav'],check=True)
print(json.dumps(L),total)
