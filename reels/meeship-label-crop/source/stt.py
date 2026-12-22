import sys,requests,subprocess
sys.path.insert(0,'../../meeship-92-sasta/source')
from tts import KEY
for a,b in [(0,8.9),(8.9,24.3)]:
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-t',str(b-a),'-i','mix.wav','-ar','16000','-ac','1','/tmp/m.wav'])
    r=requests.post('https://eastus2.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=hi-IN&format=detailed',headers={'Ocp-Apim-Subscription-Key':KEY,'Content-Type':'audio/wav; codecs=audio/pcm; samplerate=16000'},data=open('/tmp/m.wav','rb').read());print(r.json().get('DisplayText') or r.json().get('NBest',[{}])[0].get('Display'))
