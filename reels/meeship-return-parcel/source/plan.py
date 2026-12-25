import json,wave
T={'w11':4,'m11':1,'m12':2,'m4':0,'a11':1,'a12':2,'w4':2,'m15':0,'m16':4,'m17':1,'m8':2}
G={'w11':.05,'m11':.30,'m12':.12,'m4':.10,'a11':.14,'a12':.10,'w4':.20,'m15':.08,'m16':.12,'m17':.08,'m8':.20}
t=0;L={}
for n in G:
    w=wave.open(f'vo/{n}_{T[n]}.wav');d=w.getnframes()/48000;t+=G[n];L[n]=[round(t,3),round(t+d,3),T[n]];t+=d
L['END']=round(t+.5,2);json.dump(L,open('tl.json','w'));print(L)
