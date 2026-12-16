# Listet die Dateien der GitHub-Fassung, die sich seit der letzten Veröffentlichung geändert haben (für publish_files).
import hashlib, os, json, sys
root = '/home/claude/plattform/dist/github'
man = json.load(open('/home/claude/plattform/tools/.pub_manifest.json'))
cur = {}
for dp, dn, fn in os.walk(root):
    for f in fn:
        p = os.path.join(dp, f); cur[os.path.relpath(p, root)] = hashlib.sha256(open(p, 'rb').read()).hexdigest()
ch = [k for k in sorted(cur) if man.get(k) != cur[k] and not k.endswith('.docx') and k != 'config.js']
if len(sys.argv) > 1 and sys.argv[1] == 'save':
    json.dump(cur, open('/home/claude/plattform/tools/.pub_manifest.json', 'w')); print('gespeichert'); sys.exit()
print(json.dumps([{"as": k, "path": root + "/" + k} for k in ch]))
