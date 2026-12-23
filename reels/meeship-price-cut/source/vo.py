# One wav per line, 3 takes, trimmed with soft edges; levels are matched later in mix.py without clipping.
import sys,json,html,requests,numpy as np,wave,io,concurrent.futures as cf
sys.path.insert(0,'/home/user/meeship-reels/reels/meeship-92-sasta/source')
from tts import KEY
H={"Ocp-Apim-Subscription-Key":KEY};SR=48000
V={'a':'en-IN-Arjun:DragonHDV3Neural','d':'en-IN-Arjun:DragonHDV3Neural','a':'en-IN-Arjun:DragonHDV3Neural','b':'en-IN-Arjun:DragonHDV3Neural','c':'en-IN-Arjun:DragonHDV3Neural','n':'en-IN-Arjun:DragonHDV3Neural','m':'en-IN-Arjun:DragonHDV3Neural','w':'hi-IN-Diya:DragonLatestNeural'}
L=[('m1', 'दाम बीस रुपये घटाया, ऑर्डर डबल! कमाई बढ़ी?'), ('w1', 'हाँ! डबल कमाई!'), ('m2', 'गलत!'), ('n2', 'तीन सौ रुपये से, सीधे दो सौ बीस रुपये!'), ('w2', 'क्या?! दोगुने ऑर्डर पर भी?'), ('a1', 'हाँ! ये फ्री कैलकुलेटर सब बता देता है। एंड तक देखना, लिंक दे दूँगा।'), ('w3', 'पर कमाई घटी कैसे?'), ('m3', 'पहले, हर ऑर्डर पर तीस रुपये बचते थे। अब? सिर्फ़ ग्यारह रुपये!'), ('w4', 'तो पुरानी कमाई के लिए, कितने ऑर्डर चाहिए?'), ('m6', 'पूरे अट्ठाईस ऑर्डर!'), ('w5', 'बाप रे! लगभग तीन गुना!'), ('m7', 'दाम घटाने से पहले, यहाँ चेक करो!'), ('m8', 'लिंक चाहिए? कमेंट में लिखो, लिंक।')]
def go(a):
    n,t,k=a;rate=('+16%' if k<3 else '+12%') if n[0]!='w' else '+10%'
    s=f'<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="hi-IN"><voice name="{V[n[0]]}"><prosody rate="{rate}">{html.escape(t)}</prosody></voice></speak>'
    for _ in range(3):
        r=requests.post("https://eastus2.tts.speech.microsoft.com/cognitiveservices/v1",headers={**H,"Content-Type":"application/ssml+xml","X-Microsoft-OutputFormat":"riff-48khz-16bit-mono-pcm"},data=s.encode())
        if r.status_code==200:break
    else:return n,k,r.status_code
    x=np.frombuffer(r.content[r.content.find(b'data')+8:][:len(r.content)//2*2-60],np.int16).astype(float)/32768
    e=np.convolve(np.abs(x),np.ones(480)/480,'same');i=np.where(e>.006)[0];x=x[max(i[0]-1000,0):i[-1]+2400].copy()
    f=np.linspace(0,1,300);x[:300]*=f;x[-1500:]*=np.linspace(1,0,1500)
    b=io.BytesIO();w=wave.open(b,'wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((x*32767).astype(np.int16).tobytes());w.close();open(f'vo/{n}_{k}.wav','wb').write(b.getvalue())
    j=requests.post('https://eastus2.api.cognitive.microsoft.com/speechtotext/transcriptions:transcribe?api-version=2024-11-15',headers=H,files={'audio':b.getvalue(),'definition':(None,json.dumps({"locales":["hi-IN"]}))}).json()
    json.dump(j,open(f'vo/{n}_{k}.json','w'),ensure_ascii=False)
    return n,k,round(len(x)/SR,2),'pk',round(np.abs(x).max(),2),' '.join(p['text'] for p in j.get('combinedPhrases',[]))
if __name__=='__main__':
    o=sys.argv[1:]
    with cf.ThreadPoolExecutor(6) as e:
        for r in e.map(go,[(n,t,k) for n,t in L for k in range(5) if not o or n in o]):print(*r)
