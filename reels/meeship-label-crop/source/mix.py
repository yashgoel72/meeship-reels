import json,subprocess,random
j=json.load(open('tl.json'));L=j['L'];T=j['T'];tot=j['total'];B=j['B'];M=json.load(open('meta.json'))
at=lambda n,o=0:L[n]['s']+o/T
g=M['gal'];sl=M['slam'];random.seed(3)
q=[(M['LAND0']+(M['LAND1']-M['LAND0'])*(i/99)**.72,'1105' if i%14==0 else '2151',.5 if i%14==0 else .16) for i in range(0,100,7)]
q+=[(M['c1']-.1,'3115',.7),(M['c2']-.05,'1461',.6),(M['LAND1'],'2150',.5),(g,'772',.8),(g,'2380',.55),(g+.05,'1105',.9),(sl-.22,'1461',.35),(sl,'2150',1.25),(sl,'772',.95)]
q+=[(M['c4']-.12,'1490',.55),(at('a3',.63),'2367',.4),(at('a3',1.95),'3115',.35),(M['inv'],'2380',.4),(M['inv']+.02,'2367',.45),(M['c6'],'1490',.8),(M['c6']+.12,'1105',.9)]
q+=[(at('a4',.33),'2356',.45),(at('a4',1.12),'2356',.45),(at('a4',2.18),'2356',.55),(at('a4',2.36),'2369',.4),(M['c7']-.1,'3115',.7)]
q+=[(x,'2151',.6) for x in M['qland']]+[(M['qland'][3],'2150',.55)]
q+=[(M['c8']-.1,'1105',1.0),(at('d3',1.15),'2182',.45),(M['c9']-.05,'2380',.7),(M['c9']+.1,'1105',.6),(M['c10']-.12,'1461',.6),(at('a6',.42),'2356',.5),(M['c10b']-.1,'3115',.6),(M['c10b']+.2,'2150',.6),(M['ord'],'2356',.4),(M['ord']+.12,'2356',.4),(M['c11']-.1,'1490',.6),(at('a7',.2),'2182',.4),(at('a7',.75),'2182',.4),(M['c12']-.05,'3115',.6)]
SS=.216+B*4*10
ON={'1105':.24,'2151':.13,'3115':.10,'1461':.12,'2150':.12,'772':.30,'2380':.25,'1490':.62,'2367':.04,'2356':.04,'2369':.12,'2182':.06}
HIT=[k for k,(t,n_,v) in enumerate(q) if n_ in('2150','772')]
inp=['-i','vo.wav','-ss',f'{SS:.3f}','-i','mus/403.mp3'];f=[]
for i,(t,n,v) in enumerate(q):
    inp+=['-i',f'sfx/{n}.mp3'];f.append(f"[{i+2}:a]aresample=48000,aformat=channel_layouts=stereo,volume={v*.62:.3f},adelay={max(0,int((t-ON[n])*1000))}:all=1[s{i}]")
n=len(q)
mute=f"volume='if(between(t,{at('a2',.72):.3f},{sl-.01:.3f})+between(t,{M['c9']:.3f},{M['c10']:.3f}),0,if(between(t,{sl-.01:.3f},{sl+.5:.3f}),1.5,1))':eval=frame"
fc=';'.join(f)+f";[0:a]highpass=f=75,equalizer=f=3200:t=q:w=1:g=2,aformat=channel_layouts=stereo,asplit=3[vo][k][k2];[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.26,{mute}[m0];[m0][k]sidechaincompress=threshold=0.03:ratio=8:attack=15:release=220[m];"+''.join(f'[s{i}]' for i in range(n) if i not in HIT)+f"amix=inputs={n-len(HIT)}:normalize=0[s_];"+''.join(f'[s{i}]' for i in HIT)+f"amix=inputs={len(HIT)}:normalize=0[hit];[s_][k2]sidechaincompress=threshold=0.05:ratio=4:attack=5:release=120[sx];[vo][m][sx][hit]amix=inputs=4:normalize=0,volume=GdB,alimiter=limit=0.80:attack=2:release=60:level=0,aresample=48000[o]"
import re
def go(G):
  subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',fc.replace('GdB',f'{G:.2f}dB'),'-map','[o]','-t',str(tot),'mix.wav'],check=True)
  r=subprocess.run(['ffmpeg','-hide_banner','-i','mix.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
  I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1]);print(G,I,re.findall(r'Peak:\s+(\S+)',r)[-1]);return I
G=0
for _ in range(3):
  I=go(G)
  if abs(I+14)<.25:break
  G+=-14-I
