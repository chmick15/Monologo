import json, sys, os
# usage: python3 merge-part.py <cible.json> <part.json>   → fusionne part dans cible
cible, part = sys.argv[1], sys.argv[2]
os.makedirs(os.path.dirname(cible), exist_ok=True)
d = json.load(open(cible)) if os.path.exists(cible) else {}
p = json.load(open(part))
if isinstance(d, dict) and isinstance(p, dict):
    for k in list(p.keys()):
        if isinstance(p[k], str):
            p[k] = p[k].replace("'", "\u2019")
    for k, v in p.items():
        if k in d and d[k] != v:
            print('ATTENTION: clé %s déjà présente avec valeur différente — remplacée' % k)
        d[k] = v
    json.dump(d, open(cible, 'w'), ensure_ascii=False, indent=0)
    print('OK', cible, len(d), 'entrées')
else:
    print('formats incompatibles'); sys.exit(1)
