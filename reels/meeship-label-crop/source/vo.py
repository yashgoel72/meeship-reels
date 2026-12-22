import sys,os,json,requests,subprocess,concurrent.futures as cf
sys.path.insert(0,'../../meeship-92-sasta/source')
from tts import tts,KEY
A="en-IN-Arjun:DragonHDV3Neural"; D="hi-IN-Diya:DragonLatestNeural"
L=[("a1",A,"रोज़ सौ ऑर्डर? बताओ, लेबल में कितने पेपर लगेंगे?"),
("d1",D,"सौ ऑर्डर... तो सौ पेपर!"),
("a2",A,"गलत! सिर्फ़ पच्चीस।"),
("d2",D,"पच्चीस?! कैसे?"),
("a3",A,"हर पेज पर लेबल सिर्फ़ ऊपर है। नीचे, पूरा इनवॉइस!"),
("a4",A,"पी डी एफ़ डालो, ए फ़ोर चुनो... और क्रॉप दबाओ!"),
("a5",A,"एक पेज पर, चार लेबल!"),
("d3",D,"मतलब, महीने के दो हज़ार पेपर बच गए?!"),
("d4",D,"रुको... और मेरे इनवॉइस?"),
("a6",A,"वो भी मिलेंगे। अलग फ़ाइल में, उसी ऑर्डर में।"),
("a7",A,"टूल फ्री है। लिंक बायो में।")]
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def go(a):
    n,v,t,k=a; f=f"vo/{n}_{k}.mp3"
    if not tts(t,f,v): return n,k,'FAIL'
    w=f"vo/{n}_{k}.wav"
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','1',w])
    x=f'/tmp/x{n}{k}.wav';subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-ar','16000',x])
    r=requests.post('https://eastus2.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=hi-IN&format=detailed&wordLevelTimestamps=true',headers={'Ocp-Apim-Subscription-Key':KEY,'Content-Type':'audio/wav; codecs=audio/pcm; samplerate=16000'},data=open(x,'rb').read())
    b=(r.json().get('NBest') or [{}])[0]; json.dump(b,open(f"vo/{n}_{k}.json",'w'),ensure_ascii=False)
    return n,k,round(dur(w),2),round(b.get('Confidence',0),2),b.get('Display')
if __name__=='__main__':
    only=sys.argv[1:]
    with cf.ThreadPoolExecutor(5) as e:
        for x in e.map(go,[(n,v,t,k) for n,v,t in L for k in (0,1,2) if not only or n in only]): print(x)
