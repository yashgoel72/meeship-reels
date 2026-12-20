import os,sys,requests,html
KEY=os.environ['AZURE_OPENAI_API_KEY']
def tts(text,out,voice="hi-IN-Priya:MAI-Voice-2.1",style=None,rate=None):
    inner=html.escape(text)
    if rate: inner=f'<prosody rate="{rate}">{inner}</prosody>'
    if style: inner=f'<mstts:express-as style="{style}">{inner}</mstts:express-as>'
    ssml=f'<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="hi-IN"><voice name="{voice}">{inner}</voice></speak>'
    r=requests.post("https://eastus2.tts.speech.microsoft.com/cognitiveservices/v1",headers={"Ocp-Apim-Subscription-Key":KEY,"Content-Type":"application/ssml+xml","X-Microsoft-OutputFormat":"audio-48khz-192kbitrate-mono-mp3"},data=ssml.encode())
    if r.status_code!=200: print(r.status_code,r.text[:300]); return False
    open(out,'wb').write(r.content); return True
if __name__=="__main__":
    print(tts(sys.argv[1],sys.argv[2],*(sys.argv[3:])))
