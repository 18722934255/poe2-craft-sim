import json

base = r'E:\000\poe2_craft_sim\data'
cat = json.load(open(base + r'\catalog.json', encoding='utf-8'))
print('cats', len(cat['categories']), 'essences', len(cat['essences']))
for c in cat['categories']:
    d = json.load(open(base + '\\' + c['id'] + '.json', encoding='utf-8'))
    assert len(d['items']) == c['itemCount']
print('zero items:', [c['id'] for c in cat['categories'] if c['itemCount'] == 0])
print('zero mods:', [c['id'] for c in cat['categories'] if c['normalCount'] == 0])
# show one armor category sample
d = json.load(open(base + r'\Body_Armours_int.json', encoding='utf-8'))
print(d['group'], d['name'], len(d['items']), len(d['mods']['normal']), len(d['mods']['essence']), len(d['mods']['desecrated']))
print(d['items'][0]['name'], d['mods']['normal'][0]['text'])
