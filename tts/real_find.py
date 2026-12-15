import json, re, time, urllib.request, urllib.parse, sys
UA = "HocCungEchComBuilder/1.4 (offline educational app; one-time fetch)"
API = "https://commons.wikimedia.org/w/api.php"
def get(params, tries=40):
    url = API + "?" + urllib.parse.urlencode({**params, "format": "json", "formatversion": 2})
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429:
                ra = int(e.headers.get("Retry-After") or 5); print("429 wait", ra + 2 + i, file=sys.stderr, flush=True); time.sleep(ra + 2 + i); continue
            raise
    raise SystemExit("rate limited")
words = json.load(open(sys.argv[1]))
def norm(w): return re.sub(r"[!?.]", "", w).strip().lower().replace("’", "'")
cands = {}
for w in words:
    n = norm(w)
    cands[w] = [f"File:En-us-{n}.ogg", f"File:En-us-{n}.oga", f"File:En-us-{n}.wav", f"File:En-uk-{n}.ogg", f"File:En-au-{n}.ogg"]
allt = sorted({t for v in cands.values() for t in v})
info = {}
for i in range(0, len(allt), 50):
    d = get({"action": "query", "titles": "|".join(allt[i:i+50]), "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiextmetadatafilter": "LicenseShortName|Artist|UsageTerms"})
    norm_map = {x["from"]: x["to"] for x in d["query"].get("normalized", [])}
    for p in d["query"]["pages"]:
        if p.get("missing") or "imageinfo" not in p: continue
        ii = p["imageinfo"][0]; md = ii.get("extmetadata", {})
        info[p["title"]] = {"url": ii["url"], "page": ii.get("descriptionurl"), "license": md.get("LicenseShortName", {}).get("value", ""), "artist": re.sub("<[^>]+>", "", md.get("Artist", {}).get("value", "")).strip(), "duration": ii.get("duration")}
    for a, b in norm_map.items():
        if b in info: info[a] = info[b]
    time.sleep(3)
found = {}
for w in words:
    for t in cands[w]:
        tt = t[0:5] + t[5].upper() + t[6:] if False else t
        if t in info: found[w] = {"title": t, **info[t]}; break
print("En-* found", len(found), "of", len(words), file=sys.stderr, flush=True)
json.dump(found, open(sys.argv[2], "w"), ensure_ascii=False, indent=1)
if len(sys.argv) > 3: raise SystemExit(0)
# Lingua Libre cho từ còn thiếu
for w in words:
    if w in found: continue
    n = norm(w)
    d = get({"action": "query", "list": "search", "srnamespace": 6, "srlimit": 50, "srsearch": f'intitle:"LL-Q1860 (eng)" intitle:"{n}"'})
    hits = [h["title"] for h in d["query"]["search"] if re.search(r"-" + re.escape(n) + r"\.wav$", h["title"], re.I)]
    time.sleep(3)
    if not hits: continue
    d = get({"action": "query", "titles": "|".join(hits[:10]), "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiextmetadatafilter": "LicenseShortName|Artist"})
    opts = []
    for p in d["query"]["pages"]:
        if "imageinfo" not in p: continue
        ii = p["imageinfo"][0]; md = ii.get("extmetadata", {})
        opts.append({"title": p["title"], "url": ii["url"], "page": ii.get("descriptionurl"), "license": md.get("LicenseShortName", {}).get("value", ""), "artist": re.sub("<[^>]+>", "", md.get("Artist", {}).get("value", "")).strip(), "duration": ii.get("duration")})
    if opts: found[w] = sorted(opts, key=lambda o: o["title"])[0]; found[w]["alts"] = [o["title"] for o in opts]
    time.sleep(3)
json.dump(found, open(sys.argv[2], "w"), ensure_ascii=False, indent=1)
print("total found", len(found), file=sys.stderr)
