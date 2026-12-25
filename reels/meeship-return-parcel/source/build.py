r=open('/home/user/rr/scene.js').read();g=open('/home/user/gl4/scene.js').read()
def cut(s,a,b):
    i=s.index(a);return s[i:s.index(b,i)]
head=r[:r.index('/* ---------- cues')]
kraft=cut(r,'const kraft=','const topT=')
paperS=cut(r,'const paper=','const priceC=')
stamp=cut(r,'const AO=','const PK=')
note=cut(r,'const noteC=','const nA=')
coin=cut(r,'const coinT=','const coins=')
lbl=cut(g,'const emo=','\n/* ---------- station A')
sheets=cut(g,'/* ---------- station C: nine labels','/* ---------- station D: phone')
phone=cut(g,'/* ---------- station D: phone','/* ---------- station E')
seq=cut(r,'const seq=','const woman=')
pose=cut(r,'function pose(','const drop=')
capt=cut(r,'const o=document.getElementById','const hookK=')
bub=cut(r,'function bubble(','function overlay(')
clip=cut(r,'function clip(','function base(')
trans=cut(r,'const[ca,ga]=','window.frame=')
mid=open('mid.js').read()
A,B,C,D,E=[x.strip('\n') for x in mid.split('//==//')]
trans=trans.replace("const sheetC=(()=>{const[c,g]=mk(1500,2120);g.drawImage(topT,0,0,1500,2120);return c})()","const sheetC=(()=>{const[c,g]=mk(1500,2120);g.fillStyle='#fff';g.fillRect(0,0,1500,2120);g.drawImage(labelC('K',90),0,0,1500,1776);return c})()")
open('scene.js','w').write('\n'.join([head,A,kraft,paperS,stamp,note,coin,lbl,B,sheets,phone,seq,C,pose,D,capt,bub,clip,trans,E]))
