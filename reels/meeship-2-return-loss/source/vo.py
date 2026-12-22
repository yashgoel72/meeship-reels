import sys,os,json,requests,subprocess,concurrent.futures as cf
sys.path.insert(0,'../../meeship-92-sasta/source')
from tts import tts,KEY
A="en-IN-Arjun:DragonHDV3Neural"; D="hi-IN-Diya:DragonLatestNeural"
L=[("a1",A,"दस ऑर्डर, दो रिटर्न। बताओ, कितना कमाया?"),
("d1",D,"तीस रुपये मार्जिन, आठ डिलीवर... दो सौ चालीस रुपये!"),
("a2",A,"गलत! तुम एक सौ दस रुपये के घाटे में हो।"),
("d2",D,"क्या?! कैसे?"),
("a3",A,"एक कस्टमर रिटर्न पर, करीब एक सौ पचहत्तर रुपये कटते हैं। दो रिटर्न... साढ़े तीन सौ रुपये गए।"),
("d3",D,"मतलब कमाया दो सौ चालीस, और कटे साढ़े तीन सौ?"),
("a4",A,"हाँ! इसलिए रिटर्न का खर्चा, पहले से प्राइस में जोड़ो।"),
("a5",A,"साढ़े तीन सौ को, आठ डिलीवर्ड ऑर्डर में बाँटो। चवालीस रुपये, हर ऑर्डर पर।"),
("d4",D,"और मैं तीस के मार्जिन पर खुश थी!"),
("a6",A,"अपने पैनल में प्रोडक्ट खोलो, रिटर्न शिपिंग फ़ीस देखो, और अपना हिसाब लगाओ।"),
("a7",A,"कैलकुलेटर फ्री है, लिंक बायो में।")]
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def go(a):
    n,v,t,k=a; f=f"vo/{n}_{k}.mp3"
    if not tts(t,f,v): return n,k,'FAIL'
    w=f"vo/{n}_{k}.wav"
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','1',w])
    subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-ar','16000','/tmp/x%s%s.wav'%(n,k)])
    r=requests.post('https://eastus2.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=hi-IN&format=detailed&wordLevelTimestamps=true',headers={'Ocp-Apim-Subscription-Key':KEY,'Content-Type':'audio/wav; codecs=audio/pcm; samplerate=16000'},data=open('/tmp/x%s%s.wav'%(n,k),'rb').read())
    j=r.json(); b=(j.get('NBest') or [{}])[0]
    json.dump(b,open(f"vo/{n}_{k}.json",'w'),ensure_ascii=False)
    return n,k,round(dur(w),2),round(b.get('Confidence',0),2),b.get('Display')
if __name__=='__main__':
    only=sys.argv[1:] 
    jobs=[(n,v,t,k) for n,v,t in L for k in (0,1) if not only or n in only]
    with cf.ThreadPoolExecutor(5) as e:
        for x in e.map(go,jobs): print(x)
