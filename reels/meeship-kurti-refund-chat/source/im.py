import os,requests,base64,sys,time
from concurrent.futures import ThreadPoolExecutor as T
ep=os.environ['STUDIO_AZURE_ENDPOINT'].split('/openai')[0].rstrip('/');k=os.environ['STUDIO_AZURE_API_KEY'];d=os.environ['STUDIO_AZURE_DEPLOYMENT']
S=" Careless snapshot by an ordinary person on a cheap Android phone, taken in a hurry in a dim Indian bedroom at night under one tube-light: slightly tilted, subject off-centre and partly cut off, flat dull colours, mild motion softness, grainy shadows, uneven white balance. Unedited, not professional, not styled, no depth-of-field blur, no text, no logos, no watermark."
P={'b1':("Point-of-view photo looking down: a woman's left hand, brown Indian skin, short plain nails, holds an opened small brown corrugated courier box tilted so we see inside. It is completely empty, only cardboard flaps with torn brown tape. Behind it a crumpled maroon and mustard printed cotton bedsheet."+S,None),
'b2':("Point-of-view photo looking down: a woman's hand, brown Indian skin, holds open a torn plain white plastic courier bag, upside down and flat, clearly empty. The opened empty brown box lies beside it on a crumpled maroon and mustard printed cotton bedsheet, and part of her knee in grey pyjama is visible at the edge."+S,None),
'k1':("Use the pink kurti with white block-print flowers from the reference image. Point-of-view photo looking down: a woman's hand, brown Indian skin, holds up this same kurti, crumpled, showing a long ragged rip in the cloth at the side seam with loose threads hanging. Below it a crumpled maroon and mustard printed cotton bedsheet with a steel cup and a phone charger wire lying on it."+S,'kurti.png'),
'k2':("Use the pink kurti with white block-print flowers from the reference image. Close point-of-view photo: this same kurti lies crumpled on a maroon and mustard printed cotton bedsheet, and two fingers of a woman's hand poke through a big torn hole in the cloth with frayed edges and loose white threads."+S,'kurti.png')}
def go(n):
    p,ref=P[n];sz='1024x1536'
    for t in range(4):
        h={'api-key':k};u=f"{ep}/openai/deployments/{d}/images/"
        if ref:r=requests.post(u+'edits?api-version=2025-04-01-preview',headers=h,data={'prompt':p,'size':sz,'n':1,'quality':'high'},files={'image[]':(ref,open(ref,'rb'),'image/png')},timeout=250)
        else:r=requests.post(u+'generations?api-version=2025-04-01-preview',headers=h,json={'prompt':p,'size':sz,'n':1,'quality':'high'},timeout=250)
        if r.ok:open(n+'.png','wb').write(base64.b64decode(r.json()['data'][0]['b64_json']));return n,'ok'
        if r.status_code!=429:return n,r.status_code,r.text[:200]
        time.sleep(30)
    return n,'429'
with T(2) as e:print(list(e.map(go,sys.argv[1:] or P)))
