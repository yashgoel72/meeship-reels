import json,wave,sys
T={'m1':2,'w1':0,'m2':0,'n2':0,'w2':2,'m3':0,'w3':1,'m4':1,'m5':1,'m6':0,'w4':0,'m7':1,'n7':0,'w5':0,'m8':1,'w6':0,'m9':0}
T.update(json.load(open('takes.json')) if len(sys.argv)>1 else {})
G={'m1':0.05,'w1':.06,'m2':.10,'n2':.34,'w2':.10,'m3':.06,'w3':.10,'m4':.08,'m5':.05,'m6':.08,'w4':.12,'m7':.05,'n7':.06,'w5':.10,'m8':.10,'w6':.12,'m9':.04}
t=0;L={}
for n in G:
    w=wave.open(f'vo/{n}_{T[n]}.wav');d=w.getnframes()/48000;t+=G[n];L[n]=[round(t,3),round(t+d,3),T[n]];t+=d
L['END']=round(t+.9,2);json.dump(L,open('tl.json','w'));open('tl.js','w').write('const TL='+json.dumps(L));print(L)
