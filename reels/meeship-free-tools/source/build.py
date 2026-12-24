s=open('../rr/scene.js').read().split('\n')
f=lambda p:next(i for i,l in enumerate(s) if l.startswith(p))
head='\n'.join(s[:f('/* ---------- cues')])
kraft=s[f('const kraft=')];paper=s[f('const paper=')];noteC=s[f('const noteC=')]
coin=s[f('const coinT=')]+'\n'+s[f('const cM=')]
seq=s[f('const seq=')]
poseblk='\n'.join(s[f('function pose('):f('function setCam(')+2])
ov='\n'.join(s[f('const o=document'):f('const note=')])  # canvas, grain, vignette, words, rich
pop=s[f('const pop=')]
clip=s[f('function clip(')]
trs='\n'.join(s[f('const[ca,ga]'):f('window.frame=')]).replace("const sheetC=(()=>{const[c,g]=mk(1500,2120);g.drawImage(topT,0,0,1500,2120);return c})();","const sheetC=(()=>{const[c,g]=mk(1500,2120);g.fillStyle='#fff';g.fillRect(0,0,1500,2120);g.drawImage(src[0],0,0,1500,2120);return c})();")
new=open('mid.js').read()
A,B,C=new.split('//@@')
open('scene.js','w').write('\n'.join([head,A,paper,noteC,coin,B,seq,poseblk,ov,pop,clip,trs,C]))
