import json,wave
T={'m1':3,'w1':2,'m2':3,'n2':0,'w2':2,'a1':9,'w3':1,'m3':9,'w4':0,'m6':1,'w5':9,'m7':1,'m8':1}
G={'m1':.05,'w1':.06,'m2':.06,'n2':.30,'w2':.06,'a1':.12,'w3':.07,'m3':.07,'w4':.07,'m6':.16,'w5':.07,'m7':.07,'m8':.08}
t=0;L={}
for n in G:
    w=wave.open(f'vo/{n}_{T[n]}.wav');d=w.getnframes()/48000;t+=G[n];L[n]=[round(t,3),round(t+d,3),T[n]];t+=d
L['END']=round(t+.5,2);json.dump(L,open('tl.json','w'));print(L)
