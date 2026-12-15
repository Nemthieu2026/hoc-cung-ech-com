import json, time, urllib.request, urllib.error, sys, os
UA = "HocCungEchComBuilder/1.4 (offline educational app; one-time fetch)"
found = json.load(open(sys.argv[1])); out = sys.argv[2]; maxfail = int(sys.argv[3])
os.makedirs(out, exist_ok=True)
fails = 0
def log(*a): print(time.strftime("%H:%M:%S"), *a, flush=True)
for w, f in found.items():
    ext = f["url"].rsplit(".", 1)[-1]
    name = w.replace("/", "_").replace(" ", "_") + "." + ext
    path = os.path.join(out, name)
    if os.path.exists(path) and os.path.getsize(path) > 1000: continue
    while True:
        try:
            with urllib.request.urlopen(urllib.request.Request(f["url"], headers={"User-Agent": UA}), timeout=60) as r:
                data = r.read()
            open(path + ".part", "wb").write(data); os.replace(path + ".part", path)
            log("ok", w, len(data)); fails = 0; time.sleep(20); break
        except urllib.error.HTTPError as e:
            if e.code == 429:
                fails += 1
                ra = int(e.headers.get("Retry-After") or 600)
                log("429", w, "retry-after", ra, "fails", fails)
                if fails >= maxfail: log("STOP: too many 429"); sys.exit(2)
                time.sleep(max(ra, 600) + 15); continue
            log("err", w, e.code); time.sleep(20); break
        except Exception as e:
            log("exc", w, repr(e)); time.sleep(60); break
log("DONE")
