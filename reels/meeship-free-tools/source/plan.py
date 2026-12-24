import json,os,wave
T={'m1':9,'a1':3,'b1':1,'c1':0,'w3':1,'d1':2,'w4':2,'d2':2,'m8':0}
G={'m1':.03,'a1':.05,'b1':.05,'c1':.05,'w3':.03,'d1':.06,'w4':.26,'d2':.05,'m8':.05}
t=0;L={}
for n in G:
    w=wave.open(f'vo/{n}_{T[n]}.wav');d=w.getnframes()/48000;t+=G[n];L[n]=[round(t,3),round(t+d,3),T[n]];t+=d
L['END']=round(t+.30,2);json.dump(L,open('tl.json','w'))
for n in L:
    if n=='END':print(L[n]);break
    p=f'vo/{n}_{T[n]}.json' # word timings from vo.py, not committed
    if not os.path.exists(p):print(n,L[n]);continue
    j=json.load(open(p))
    print(n,L[n],' '.join(f"{w['text']}@{w['offsetMilliseconds']/1000:.2f}" for p in j['phrases'] for w in p.get('words',[])))
