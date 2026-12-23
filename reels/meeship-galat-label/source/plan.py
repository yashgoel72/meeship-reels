import json,wave
T={'m1':2,'w1':2,'m2':0,'n2':1,'w2':0,'a1':2,'w3':0,'m4':2,'c5':0,'m6':2,'w5':2,'m7':0,'m8':2}
G={'m1':.05,'w1':.06,'m2':.06,'n2':.32,'w2':.06,'a1':.08,'w3':.07,'m4':.07,'c5':.07,'m6':.07,'w5':.07,'m7':.07,'m8':.08}
t=0;L={}
for n in G:
    w=wave.open(f'vo/{n}_{T[n]}.wav');d=w.getnframes()/48000;t+=G[n];L[n]=[round(t,3),round(t+d,3),T[n]];t+=d
L['END']=round(t+.6,2);json.dump(L,open('tl.json','w'));print(L)
