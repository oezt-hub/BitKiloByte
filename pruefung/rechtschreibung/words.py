import re, json, collections
rows=json.load(open("/tmp/sp/strings.json"))
def clean(s):
    s=re.sub(r"`[^`]*`"," ",s); s=re.sub(r"<[^>]+>"," ",s); s=re.sub(r"&[a-z#0-9]+;"," ",s)
    s=re.sub(r"https?://\S+"," ",s); s=re.sub(r"\{[^}]*\}"," ",s); s=re.sub(r"[*_]{1,2}"," ",s)
    return s
def prose(s):
    w=re.findall(r"[A-Za-zÄÖÜäöüß]{2,}",s)
    return len(w)>=2 and re.search(r"\b[a-zäöüß]{3,}\b",s) and not re.search(r"(;\s*$|\)\s*\{|=>|\bfunction\b|\bvar\b|\bpublic\b|\bSELECT\b.*\bFROM\b|\bprivate\b)",s)
freq=collections.Counter(); where=collections.defaultdict(list)
for r in rows:
    s=r["s"]
    if not prose(s): continue
    c=clean(s)
    for w in re.findall(r"[A-Za-zÄÖÜäöüß]+",c):
        if len(w)<3: continue
        if re.search(r"[a-zäöü][A-ZÄÖÜ]",w): continue  # camelCase
        if w.isupper(): continue
        freq[w]+=1
        if len(where[w])<3: where[w].append(f'{r["f"].split("/")[-1]}:{r["l"]}')
json.dump({"freq":freq,"where":where},open("/tmp/sp/freq.json","w"),ensure_ascii=False)
print("verschiedene Wörter:",len(freq),"| einmalig:",sum(1 for w,c in freq.items() if c==1),"| zweimal:",sum(1 for w,c in freq.items() if c==2))
