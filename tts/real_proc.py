import json, os, re, hashlib, subprocess, sys
found = json.load(open('/home/user/hoc/real/found.json'))
RAW = '/mnt/project-files/hoc-cung-ech-com/giong-that/raw'; OUT = '/home/user/hoc/audio'
OK_LIC = re.compile(r'^(CC0|Public domain|PD|CC BY(-SA)? [0-9.]+|CC BY(-SA)?)', re.I)
SPEEDS = {'s': 0.75, '': 0.88, 'f': 1.0}
def fid(t):
    slug = re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')[:36]
    return slug + '-' + hashlib.sha1(t.encode()).hexdigest()[:6]
man, credits, skipped = {}, [], []
for w, f in found.items():
    import urllib.parse
    src = os.path.join(RAW, urllib.parse.unquote(f['url'].split('?')[0].rsplit('/', 1)[-1]))
    if not os.path.exists(src): skipped.append((w, 'chưa tải')); continue
    if not OK_LIC.match(f['license'] or ''): skipped.append((w, 'giấy phép ' + f['license'])); continue
    name = fid(w)
    tmp = '/tmp/real_clean.wav'
    trim = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', f'highpass=f=70,{trim},aresample=24000', '-ac', '1', tmp], check=True)
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', tmp], capture_output=True, text=True).stdout.strip() or 0)
    if dur < 0.2 or dur > 3.5: skipped.append((w, f'dài {dur:.1f}s')); continue
    for k, t in SPEEDS.items():
        os.makedirs(f'{OUT}/real{k}', exist_ok=True)
        rb = '' if t == 1.0 else f'rubberband=tempo={t}:pitchq=quality:formant=preserved:window=long,'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', f'{rb}adelay=80,apad=pad_dur=0.25,loudnorm=I=-16:TP=-1.5', '-ac', '1', '-ar', '48000', '-c:a', 'libopus', '-b:a', '32k', f'{OUT}/real{k}/{name}.ogg'], check=True)
    man[w] = name
    credits.append({'word': w, 'title': f['title'].replace('File:', ''), 'artist': re.sub(r'<[^>]+>', '', f['artist'] or '').strip(), 'license': f['license'], 'page': f['page'], 'dur': round(dur, 2)})
json.dump(man, open(f'{OUT}/real.json', 'w'), ensure_ascii=False, indent=0)
json.dump(credits, open('/home/user/hoc/real/credits.json', 'w'), ensure_ascii=False, indent=1)
print('real', len(man), 'skipped', skipped)
