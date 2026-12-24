import json,wave,os
T={'m1':0,'w1':2,'a1':1,'w2':0,'b1':3,'c1':1,'d1':0,'d2':3,'m8':1}
G={'m1':.02,'w1':.02,'a1':.62,'w2':.03,'b1':.05,'c1':.06,'d1':.07,'d2':.06,'m8':.06}
t=0;L={}
for n in G:
    w=wave.open(f'vo/{n}_{T[n]}.wav');d=w.getnframes()/48000;t+=G[n];L[n]=[round(t,3),round(t+d,3),T[n]];t+=d
L['END']=round(t+.22,2);json.dump(L,open('tl.json','w'))
for n in L:
    if n=='END':print(L[n]);break
    p=f'vo/{n}_{T[n]}.json'
    if not os.path.exists(p):print(n,L[n]);continue
    j=json.load(open(p));print(n,L[n],' '.join(f"{w['text']}@{w['offsetMilliseconds']/1000:.2f}" for p in j['phrases'] for w in p.get('words',[])))
