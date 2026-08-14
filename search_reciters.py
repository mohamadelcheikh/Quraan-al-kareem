import json
with open('reciters.json', 'r', encoding='utf-8') as f:
    data = json.load(f)
for reciter in data['reciters']:
    if 'الغامدي' in reciter['name']:
        print(reciter['name'])
        for moshaf in reciter['moshaf']:
            print("  ", moshaf['server'])
