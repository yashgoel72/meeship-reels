r=open('/home/user/rr/scene.js').read()
def cut(s,a,b):
    i=s.index(a);return s[i:s.index(b,i)]
head=r[:r.index('/* ---------- cues')]
parts=dict(kraft=cut(r,'const kraft=','const paper='),paperS=cut(r,'const paper=','const priceC='),stamp=cut(r,'const AO=','const PK='),coin=cut(r,'const coinT=','const coins='),
 phone=cut(r,'/* ---------- station D: phone','/* ---------- station E'),seq=cut(r,'const seq=','const woman='),pose=cut(r,'function pose(','const drop='),
 capt=cut(r,'const o=document.getElementById','const hookK='),bub=cut(r,'function bubble(','function overlay('),clip=cut(r,'function clip(','function base('),trans=cut(r,'const[ca,ga]=','window.frame='))
A,B,C,D,E=[x.strip('\n') for x in open('mid.js').read().split('//==//')]
p=parts
open('scene.js','w').write('\n'.join([head,A,p['kraft'],p['paperS'],p['stamp'],p['coin'],B,p['phone'],p['seq'],C,p['pose'],D,p['capt'],p['bub'],p['clip'],p['trans'],E]))
