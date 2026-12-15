import json, time, urllib.request, sys, os
UA = "HocCungEchComBuilder/1.4 (offline educational app; one-time fetch)"
found = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
for w, f in found.items():
    ext = f["url"].rsplit(".", 1)[-1]
    dst = f"{out}/{abs(hash(w)) % 10**8}.{ext}"
    f["file"] = f"{w}.{ext}"
    path = os.path.join(out, f["file"].replace("/", "_"))
    if os.path.exists(path): continue
    for i in range(40):
        try:
            with urllib.request.urlopen(urllib.request.Request(f["url"], headers={"User-Agent": UA}), timeout=60) as r:
                open(path, "wb").write(r.read()); break
        except urllib.error.HTTPError as e:
            if e.code == 429:
                ra = int(e.headers.get("Retry-After") or 5); print("429", w, ra, file=sys.stderr, flush=True); time.sleep(ra + 2 + i); continue
            print("err", w, e.code, file=sys.stderr, flush=True); break
    print("ok", w, file=sys.stderr, flush=True)
    time.sleep(2)
json.dump(found, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
