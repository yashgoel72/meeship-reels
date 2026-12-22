import json,subprocess
j=json.load(open('tl.json'));L=j['L'];T=j['T'];tot=j['total']
at=lambda n,o=0:L[n]['s']+o/T
c1=at('d1')-.02;c3=at('d2')-.03;c4=L['d2']['s']+L['d2']['d']+.05;c5=at('d3')-.03;c6=at('a4')+.02;c8=at('a6')-.02;sr=at('a3',3.25)
q=[(.02+i*.062,'2151',.35) for i in range(0,10)]
q+=[(at('a1',.90),'2182',.4),(at('a1',1.02),'2182',.4),(c1-.35,'3115',.7),(at('d1',.07),'2367',.5),(at('d1',1.35),'2367',.4)]
q+=[(at('d1',1.35)+i*.17,'1993',.22) for i in range(4)]+[(at('d1',2.75),'2367',.45)]
q+=[(at('a2')-.05,'772',.7),(at('a2',.02),'2380',.6),(at('a2',1.3),'2150',.7),(at('a2',1.33),'1939',.6),(at('a2',1.3),'2369',.6)]
q+=[(c3-.3,'1461',.7),(c3,'1133',.25),(c4-.25,'1490',.5),(c4+.2,'2150',.9),(at('a3',2.0),'2182',.7),(sr-.15,'3115',.6),(sr+.2,'2150',.9),(at('a3',3.75),'2182',.7),(at('a3',4.15),'1461',.45)]
q+=[(c5-.3,'3115',.6),(at('d3',.3),'2367',.45),(at('d3',1.5),'2367',.45),(c6-.02,'1105',1.0),(at('a4',.9),'2367',.4),(at('a4',2.0),'2367',.4),(at('a5',.1),'2367',.45),(at('a5',2.88),'2369',.6),(at('a5',2.95),'772',.45),(at('a5',3.4),'2380',.35),(at('d4',.3),'2367',.4),(at('d4',1.1),'2367',.4),(c8-.3,'1490',.6)]
q+=[(at('a6',o),'2356',.18) for o in (.5,.72,1.75,1.95,2.12)]+[(at('a6',3.15),'1461',.3),(at('a7')-.1,'3115',.6),(at('a7'),'2356',.45),(at('a7',1.35),'2356',.45)]
inp=['-i','vo.wav','-ss','8','-i','sfx/music.mp3'];f=[]
for i,(t,n,v) in enumerate(q):
    inp+=['-i',f'sfx/{n}.mp3'];f.append(f"[{i+2}:a]aresample=48000,aformat=channel_layouts=stereo,volume={v*.62},adelay={max(0,int(t*1000))}:all=1[s{i}]")
n=len(q)
fc=';'.join(f)+f";[0:a]highpass=f=75,equalizer=f=3200:t=q:w=1:g=2,aformat=channel_layouts=stereo,asplit=3[vo][k][k2];[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.30,afade=t=in:d=0.3,afade=t=out:st={tot-1}:d=1[m0];[m0][k]sidechaincompress=threshold=0.03:ratio=10:attack=15:release=250[m];"+''.join(f'[s{i}]' for i in range(n))+f"amix=inputs={n}:normalize=0[s_];[s_][k2]sidechaincompress=threshold=0.05:ratio=4:attack=5:release=120[sx];[vo][m][sx]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[o]"
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',fc,'-map','[o]','-t',str(tot),'mix.wav'],check=True)
