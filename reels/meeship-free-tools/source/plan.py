import json,wave
T={'m1':0,'w1':2,'m2':2,'n2':2,'w2':2,'a1':3,'b1':1,'c1':0,'w3':1,'d1':2,'w4':2,'d2':2,'m8':0}
G={'m1':.05,'w1':.05,'m2':.05,'n2':.34,'w2':.05,'a1':.07,'b1':.05,'c1':.05,'w3':.03,'d1':.06,'w4':.26,'d2':.05,'m8':.05}
t=0;L={}
for n in G:
    w=wave.open(f'vo/{n}_{T[n]}.wav');d=w.getnframes()/48000;t+=G[n];L[n]=[round(t,3),round(t+d,3),T[n]];t+=d
L['END']=round(t+.30,2);json.dump(L,open('tl.json','w'))
for n in L:
    if n=='END':print(L[n]);break
    j=json.load(open(f'vo/{n}_{T[n]}.json'))
    print(n,L[n],' '.join(f"{w['text']}@{w['offsetMilliseconds']/1000:.2f}" for p in j['phrases'] for w in p.get('words',[])))
