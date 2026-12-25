import sys,json,subprocess,requests
sys.path.insert(0,'/home/user/meeship-reels/reels/meeship-92-sasta/source')
from tts import KEY
a=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-vn','-ac','1','-ar','16000','-f','wav','-'],capture_output=True).stdout
j=requests.post('https://eastus2.api.cognitive.microsoft.com/speechtotext/transcriptions:transcribe?api-version=2024-11-15',headers={"Ocp-Apim-Subscription-Key":KEY},files={'audio':a,'definition':(None,json.dumps({"locales":["hi-IN"]}))}).json()
print(j['combinedPhrases'][0]['text'])
