import sherpa_onnx as s,numpy as np,glob,time
import os;P=os.environ.get('TTS_MODEL','m/sherpa-onnx-supertonic-tts-int8-2026-03-06/') # github.com/k2-fsa/sherpa-onnx 릴리스에서 받아요
def tts(th=1):
    m=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=P+'duration_predictor.int8.onnx',text_encoder=P+'text_encoder.int8.onnx',vector_estimator=P+'vector_estimator.int8.onnx',vocoder=P+'vocoder.int8.onnx',tts_json=P+'tts.json',unicode_indexer=P+'unicode_indexer.bin',voice_style=P+'voice.bin'),num_threads=th)
    return s.OfflineTts(s.OfflineTtsConfig(model=m))
def gen(t,text,sid,speed=1.0,steps=12,lang='ko'):
    g=s.GenerationConfig();g.sid=sid;g.speed=speed;g.num_steps=steps;g.extra={'lang':lang}
    a=t.generate(text,g);return np.array(a.samples,dtype=np.float32),a.sample_rate
def asr(th=1):
    d=glob.glob(P+'../sherpa-onnx-sense*/')[0]
    return s.OfflineRecognizer.from_sense_voice(model=d+'model.int8.onnx',tokens=d+'tokens.txt',language='ko',use_itn=False,num_threads=th)
def hear(r,a,sr):
    st=r.create_stream();st.accept_waveform(sr,np.concatenate([np.zeros(sr//4,np.float32),a,np.zeros(sr//4,np.float32)]));r.decode_stream(st);return st.result.text
