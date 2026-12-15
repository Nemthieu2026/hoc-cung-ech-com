import json, hashlib, re, subprocess, sys, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
texts = json.load(open(sys.argv[1])); out = sys.argv[2]
k = Kokoro("/home/user/dl/kokoro/kokoro-v1.0.onnx", "/home/user/dl/kokoro/voices-v1.0.bin")
# Giọng tự nhiên, đọc chậm cho bé: không đổi tốc độ mẫu (giữ âm sắc thật), chỉ nâng nhẹ cao độ giữ formant cho giọng nữ
# ba mức tốc độ dựng sẵn (không kéo giãn khi phát nên không bị giật): s = rất chậm, (không hậu tố) = chậm, f = bình thường
VOICES = {'g': ('af_heart', 0.7, 1.0, 1.06), 'b': ('am_michael', 0.7, 1.0, None),
          'gs': ('af_heart', 0.55, 1.0, 1.06), 'bs': ('am_michael', 0.55, 1.0, None),
          'gf': ('af_heart', 0.85, 1.0, 1.06), 'bf': ('am_michael', 0.85, 1.0, None)}
def fid(t):
    slug = re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')[:36]
    return slug + '-' + hashlib.sha1(t.encode()).hexdigest()[:6]
man = {}
only = set(sys.argv[3].split(',')) if len(sys.argv) > 3 else None
for key, (voice, speed, f, rb) in VOICES.items():
    if only and key not in only: continue
    os.makedirs(f'{out}/{key}', exist_ok=True)
    for t in texts:
        name = fid(t); man[t] = name
        dst = f'{out}/{key}/{name}.ogg'
        if os.path.exists(dst): continue
        say = t.replace('Froggy', 'Froggy').replace('E-I-E-I-O', 'E, I, E, I, O')
        s, sr = k.create(say, voice=voice, speed=speed, lang='en-us')
        s = np.concatenate([np.zeros(int(sr*0.05)), s, np.zeros(int(sr*0.25))]).astype(np.float32)
        tmp = f'/tmp/tts_{key}_{os.getpid()}.wav'; sf.write(tmp, s, sr)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', ('' if f == 1.0 else f'asetrate={int(sr*f)},aresample=24000,') + (f'rubberband=pitch={rb}:formant=preserved:pitchq=quality,' if rb else '') + 'loudnorm=I=-16:TP=-1.5', '-ac', '1', '-c:a', 'libopus', '-b:a', '32k', dst], check=True)
    print(key, 'done', flush=True)
json.dump(man, open(f'{out}/manifest.json', 'w'), ensure_ascii=False, indent=0)
