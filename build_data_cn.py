import os, json, re
from collections import defaultdict
from lxml import html

CACHE = r'E:\000\poe2_craft_sim\cache_cn'
OUT = r'E:\000\poe2_craft_sim\data_cn'
os.makedirs(OUT, exist_ok=True)

def clean_text(frag):
    if not frag:
        return ''
    if '<' not in frag:
        return frag.strip()
    try:
        t = html.fromstring(f'<span>{frag}</span>').text_content()
        return re.sub(r'\s+', ' ', t).strip()
    except Exception:
        return re.sub(r'<[^>]+>', '', frag).strip()

def extract_tags(mod_no):
    tags = []
    for t in (mod_no or []):
        m = re.search(r'data-tag="([^"]+)"', t)
        label = clean_text(t)
        if m:
            tags.append({'id': m.group(1), 'label': label})
        elif label:
            tags.append({'id': label, 'label': label})
    return tags

def parse_modsview(raw):
    for line in raw.splitlines():
        if 'new ModsView(' in line:
            s = line.split('new ModsView(', 1)[1]
            return json.loads(s[:s.rfind(')')])
    return None

def parse_base_items(doc):
    items = []
    for card in doc.xpath('//div[contains(@class,"card")]'):
        h5s = card.xpath('./h5')
        if not h5s:
            continue
        ht = ' '.join(h5s[0].itertext()).strip()
        if '物品' not in ht or '傳奇' in ht:
            continue
        for col in card.xpath('.//div[contains(@class,"row")]/div[contains(@class,"col")]'):
            a_name = col.xpath('.//div[contains(@class,"flex-grow-1")]/a[1]')
            if not a_name:
                continue
            name = clean_text(' '.join(a_name[0].itertext()))
            href = a_name[0].get('href', '')
            img = col.xpath('.//img/@src')
            icon = img[0] if img else ''
            props = []
            for p in col.xpath('.//div[contains(@class,"property")]'):
                props.append(clean_text(' '.join(p.itertext())))
            reqs = ''
            req_el = col.xpath('.//div[contains(@class,"requirements")]')
            if req_el:
                reqs = clean_text(' '.join(req_el[0].itertext()))
            implicits = []
            for imp in col.xpath('.//div[contains(@class,"implicitMod")]'):
                implicits.append(clean_text(' '.join(imp.itertext())))
            drop_lvl = 1
            m_lvl = re.search(r'等級\s*(\d+)', reqs)
            if m_lvl:
                drop_lvl = int(m_lvl.group(1))
            has_str = '力量' in reqs or any('護甲' in x for x in props)
            has_dex = '敏捷' in reqs or any('閃避' in x for x in props)
            has_int = '智慧' in reqs or any('能量護盾' in x for x in props)
            items.append({
                'name': name,
                'slug': href,
                'icon': icon,
                'props': props,
                'reqs': reqs,
                'dropLevel': drop_lvl,
                'implicits': implicits,
                'hasStr': has_str,
                'hasDex': has_dex,
                'hasInt': has_int,
            })
    return items

CATEGORIES = [
    # One-Hand Weapons
    {'id': 'One_Hand_Swords', 'group': '單手武器', 'name': '單手劍', 'modSlug': 'One_Hand_Swords', 'itemSlug': 'One_Hand_Swords', 'craftType': 'weapon'},
    {'id': 'Daggers', 'group': '單手武器', 'name': '匕首', 'modSlug': 'Daggers', 'itemSlug': 'Daggers', 'craftType': 'weapon'},
    {'id': 'Claws', 'group': '單手武器', 'name': '爪', 'modSlug': 'Claws', 'itemSlug': 'Claws', 'craftType': 'weapon'},
    {'id': 'Wands', 'group': '單手武器', 'name': '法杖', 'modSlug': 'Wands', 'itemSlug': 'Wands', 'craftType': 'weapon'},
    {'id': 'One_Hand_Axes', 'group': '單手武器', 'name': '單手斧', 'modSlug': 'One_Hand_Axes', 'itemSlug': 'One_Hand_Axes', 'craftType': 'weapon'},
    {'id': 'One_Hand_Maces', 'group': '單手武器', 'name': '單手錘', 'modSlug': 'One_Hand_Maces', 'itemSlug': 'One_Hand_Maces', 'craftType': 'weapon'},
    {'id': 'Sceptres', 'group': '單手武器', 'name': '權杖', 'modSlug': 'Sceptres', 'itemSlug': 'Sceptres', 'craftType': 'weapon'},
    {'id': 'Spears', 'group': '單手武器', 'name': '長矛', 'modSlug': 'Spears', 'itemSlug': 'Spears', 'craftType': 'weapon'},
    {'id': 'Flails', 'group': '單手武器', 'name': '鏈錘', 'modSlug': 'Flails', 'itemSlug': 'Flails', 'craftType': 'weapon'},
    # Two-Hand Weapons
    {'id': 'Bows', 'group': '雙手武器', 'name': '弓', 'modSlug': 'Bows', 'itemSlug': 'Bows', 'craftType': 'weapon'},
    {'id': 'Crossbows', 'group': '雙手武器', 'name': '十字弓', 'modSlug': 'Crossbows', 'itemSlug': 'Crossbows', 'craftType': 'weapon'},
    {'id': 'Quarterstaves', 'group': '雙手武器', 'name': '細杖', 'modSlug': 'Quarterstaves', 'itemSlug': 'Quarterstaves', 'craftType': 'weapon'},
    {'id': 'Staves', 'group': '雙手武器', 'name': '長杖', 'modSlug': 'Staves', 'itemSlug': 'Staves', 'craftType': 'weapon'},
    {'id': 'Two_Hand_Swords', 'group': '雙手武器', 'name': '雙手劍', 'modSlug': 'Two_Hand_Swords', 'itemSlug': 'Two_Hand_Swords', 'craftType': 'weapon'},
    {'id': 'Two_Hand_Axes', 'group': '雙手武器', 'name': '雙手斧', 'modSlug': 'Two_Hand_Axes', 'itemSlug': 'Two_Hand_Axes', 'craftType': 'weapon'},
    {'id': 'Two_Hand_Maces', 'group': '雙手武器', 'name': '雙手錘', 'modSlug': 'Two_Hand_Maces', 'itemSlug': 'Two_Hand_Maces', 'craftType': 'weapon'},
    {'id': 'Talismans', 'group': '雙手武器', 'name': '魔符', 'modSlug': 'Talismans', 'itemSlug': 'Talismans', 'craftType': 'weapon'},
    {'id': 'Traps', 'group': '雙手武器', 'name': '陷阱', 'modSlug': 'Traps', 'itemSlug': 'Traps', 'craftType': 'weapon'},
    # Off-hand
    {'id': 'Quivers', 'group': '副手', 'name': '箭袋', 'modSlug': 'Quivers', 'itemSlug': 'Quivers', 'craftType': 'quiver'},
    {'id': 'Foci', 'group': '副手', 'name': '法器', 'modSlug': 'Foci', 'itemSlug': 'Foci', 'craftType': 'armour'},
    {'id': 'Tower_Shields', 'group': '副手', 'name': '塔盾', 'modSlug': 'Tower_Shields', 'itemSlug': 'Tower_Shields', 'craftType': 'armour'},
    {'id': 'Targes', 'group': '副手', 'name': '圓盾', 'modSlug': 'Targes', 'itemSlug': 'Targes', 'craftType': 'armour'},
    {'id': 'Bucklers', 'group': '副手', 'name': '輕盾', 'modSlug': 'Bucklers', 'itemSlug': 'Bucklers', 'craftType': 'armour'},
    {'id': 'Crest_Shields', 'group': '副手', 'name': '紋章盾', 'modSlug': 'Crest_Shields', 'itemSlug': 'Crest_Shields', 'craftType': 'armour'},
    # Body Armours
    {'id': 'Body_Armours_str', 'group': '胸甲', 'name': '胸甲 (護甲)', 'modSlug': 'Body_Armours_str', 'itemSlug': 'Body_Armours', 'attrFilter': 'str', 'craftType': 'armour'},
    {'id': 'Body_Armours_dex', 'group': '胸甲', 'name': '胸甲 (閃避)', 'modSlug': 'Body_Armours_dex', 'itemSlug': 'Body_Armours', 'attrFilter': 'dex', 'craftType': 'armour'},
    {'id': 'Body_Armours_int', 'group': '胸甲', 'name': '胸甲 (能量護盾)', 'modSlug': 'Body_Armours_int', 'itemSlug': 'Body_Armours', 'attrFilter': 'int', 'craftType': 'armour'},
    {'id': 'Body_Armours_str_dex', 'group': '胸甲', 'name': '胸甲 (護甲/閃避)', 'modSlug': 'Body_Armours_str_dex', 'itemSlug': 'Body_Armours', 'attrFilter': 'str_dex', 'craftType': 'armour'},
    {'id': 'Body_Armours_str_int', 'group': '胸甲', 'name': '胸甲 (護甲/護盾)', 'modSlug': 'Body_Armours_str_int', 'itemSlug': 'Body_Armours', 'attrFilter': 'str_int', 'craftType': 'armour'},
    {'id': 'Body_Armours_dex_int', 'group': '胸甲', 'name': '胸甲 (閃避/護盾)', 'modSlug': 'Body_Armours_dex_int', 'itemSlug': 'Body_Armours', 'attrFilter': 'dex_int', 'craftType': 'armour'},
    {'id': 'Body_Armours_str_dex_int', 'group': '胸甲', 'name': '胸甲 (三防)', 'modSlug': 'Body_Armours_str_dex_int', 'itemSlug': 'Body_Armours', 'attrFilter': 'str_dex_int', 'craftType': 'armour'},
    # Helmets
    {'id': 'Helmets_str', 'group': '頭部', 'name': '頭盔 (護甲)', 'modSlug': 'Helmets_str', 'itemSlug': 'Helmets', 'attrFilter': 'str', 'craftType': 'armour'},
    {'id': 'Helmets_dex', 'group': '頭部', 'name': '頭盔 (閃避)', 'modSlug': 'Helmets_dex', 'itemSlug': 'Helmets', 'attrFilter': 'dex', 'craftType': 'armour'},
    {'id': 'Helmets_int', 'group': '頭部', 'name': '頭盔 (能量護盾)', 'modSlug': 'Helmets_int', 'itemSlug': 'Helmets', 'attrFilter': 'int', 'craftType': 'armour'},
    {'id': 'Helmets_str_dex', 'group': '頭部', 'name': '頭盔 (護甲/閃避)', 'modSlug': 'Helmets_str_dex', 'itemSlug': 'Helmets', 'attrFilter': 'str_dex', 'craftType': 'armour'},
    {'id': 'Helmets_str_int', 'group': '頭部', 'name': '頭盔 (護甲/護盾)', 'modSlug': 'Helmets_str_int', 'itemSlug': 'Helmets', 'attrFilter': 'str_int', 'craftType': 'armour'},
    {'id': 'Helmets_dex_int', 'group': '頭部', 'name': '頭盔 (閃避/護盾)', 'modSlug': 'Helmets_dex_int', 'itemSlug': 'Helmets', 'attrFilter': 'dex_int', 'craftType': 'armour'},
    # Gloves
    {'id': 'Gloves_str', 'group': '手套', 'name': '手套 (護甲)', 'modSlug': 'Gloves_str', 'itemSlug': 'Gloves', 'attrFilter': 'str', 'craftType': 'armour'},
    {'id': 'Gloves_dex', 'group': '手套', 'name': '手套 (閃避)', 'modSlug': 'Gloves_dex', 'itemSlug': 'Gloves', 'attrFilter': 'dex', 'craftType': 'armour'},
    {'id': 'Gloves_int', 'group': '手套', 'name': '手套 (能量護盾)', 'modSlug': 'Gloves_int', 'itemSlug': 'Gloves', 'attrFilter': 'int', 'craftType': 'armour'},
    {'id': 'Gloves_str_dex', 'group': '手套', 'name': '手套 (護甲/閃避)', 'modSlug': 'Gloves_str_dex', 'itemSlug': 'Gloves', 'attrFilter': 'str_dex', 'craftType': 'armour'},
    {'id': 'Gloves_str_int', 'group': '手套', 'name': '手套 (護甲/護盾)', 'modSlug': 'Gloves_str_int', 'itemSlug': 'Gloves', 'attrFilter': 'str_int', 'craftType': 'armour'},
    {'id': 'Gloves_dex_int', 'group': '手套', 'name': '手套 (閃避/護盾)', 'modSlug': 'Gloves_dex_int', 'itemSlug': 'Gloves', 'attrFilter': 'dex_int', 'craftType': 'armour'},
    # Boots
    {'id': 'Boots_str', 'group': '鞋子', 'name': '鞋子 (護甲)', 'modSlug': 'Boots_str', 'itemSlug': 'Boots', 'attrFilter': 'str', 'craftType': 'armour'},
    {'id': 'Boots_dex', 'group': '鞋子', 'name': '鞋子 (閃避)', 'modSlug': 'Boots_dex', 'itemSlug': 'Boots', 'attrFilter': 'dex', 'craftType': 'armour'},
    {'id': 'Boots_int', 'group': '鞋子', 'name': '鞋子 (能量護盾)', 'modSlug': 'Boots_int', 'itemSlug': 'Boots', 'attrFilter': 'int', 'craftType': 'armour'},
    {'id': 'Boots_str_dex', 'group': '鞋子', 'name': '鞋子 (護甲/閃避)', 'modSlug': 'Boots_str_dex', 'itemSlug': 'Boots', 'attrFilter': 'str_dex', 'craftType': 'armour'},
    {'id': 'Boots_str_int', 'group': '鞋子', 'name': '鞋子 (護甲/護盾)', 'modSlug': 'Boots_str_int', 'itemSlug': 'Boots', 'attrFilter': 'str_int', 'craftType': 'armour'},
    {'id': 'Boots_dex_int', 'group': '鞋子', 'name': '鞋子 (閃避/護盾)', 'modSlug': 'Boots_dex_int', 'itemSlug': 'Boots', 'attrFilter': 'dex_int', 'craftType': 'armour'},
    # Accessories
    {'id': 'Amulets', 'group': '飾品', 'name': '項鍊', 'modSlug': 'Amulets', 'itemSlug': 'Amulets', 'craftType': 'jewellery'},
    {'id': 'Rings', 'group': '飾品', 'name': '戒指', 'modSlug': 'Rings', 'itemSlug': 'Rings', 'craftType': 'jewellery'},
    {'id': 'Belts', 'group': '飾品', 'name': '腰帶', 'modSlug': 'Belts', 'itemSlug': 'Belts', 'craftType': 'jewellery'},
    # Jewels & Flasks
    {'id': 'Ruby', 'group': '珠寶', 'name': '紅寶石', 'modSlug': 'Ruby', 'itemSlug': 'Jewels', 'craftType': 'jewel'},
    {'id': 'Emerald', 'group': '珠寶', 'name': '綠寶石', 'modSlug': 'Emerald', 'itemSlug': 'Jewels', 'craftType': 'jewel'},
    {'id': 'Sapphire', 'group': '珠寶', 'name': '藍寶石', 'modSlug': 'Sapphire', 'itemSlug': 'Jewels', 'craftType': 'jewel'},
    {'id': 'Time-Lost_Ruby', 'group': '珠寶', 'name': '時迭紅寶石', 'modSlug': 'Time-Lost_Ruby', 'itemSlug': 'Jewels', 'craftType': 'jewel'},
    {'id': 'Time-Lost_Emerald', 'group': '珠寶', 'name': '時迭綠寶石', 'modSlug': 'Time-Lost_Emerald', 'itemSlug': 'Jewels', 'craftType': 'jewel'},
    {'id': 'Time-Lost_Sapphire', 'group': '珠寶', 'name': '時迭藍寶石', 'modSlug': 'Time-Lost_Sapphire', 'itemSlug': 'Jewels', 'craftType': 'jewel'},
    {'id': 'Life_Flasks', 'group': '藥劑/護符', 'name': '生命藥劑', 'modSlug': 'Life_Flasks', 'itemSlug': 'Life_Flasks', 'craftType': 'flask'},
    {'id': 'Mana_Flasks', 'group': '藥劑/護符', 'name': '魔力藥劑', 'modSlug': 'Mana_Flasks', 'itemSlug': 'Mana_Flasks', 'craftType': 'flask'},
    {'id': 'Charms', 'group': '藥劑/護符', 'name': '護符', 'modSlug': 'Charms', 'itemSlug': 'Charms', 'craftType': 'flask'},
]

base_items_cache = {}
def get_base_items(item_slug):
    if item_slug not in base_items_cache:
        p = os.path.join(CACHE, f"{item_slug}.html")
        with open(p, encoding='utf-8') as f:
            doc = html.fromstring(f.read())
        base_items_cache[item_slug] = parse_base_items(doc)
    return base_items_cache[item_slug]

def filter_armour_items(items, attr_filter):
    if not attr_filter:
        return items
    want_str = 'str' in attr_filter
    want_dex = 'dex' in attr_filter
    want_int = 'int' in attr_filter
    res = [it for it in items if it['hasStr'] == want_str and it['hasDex'] == want_dex and it['hasInt'] == want_int]
    return res if res else items

def normalize_mod(m, pool_name):
    gen = str(m.get('ModGenerationTypeID', ''))
    lvl = int(m.get('Level') or 1)
    wt = int(m.get('DropChance') or 0)
    fam = m.get('ModFamilyList') or []
    name = clean_text(m.get('Name') or '')
    text = clean_text(m.get('str') or '')
    tags = extract_tags(m.get('mod_no'))
    icon = ''
    if pool_name in ('essence', 'perfect_essence'):
        m_img = re.search(r'src="([^"]+)"', m.get('Name') or '')
        if m_img:
            icon = m_img.group(1)
    return {
        'name': name,
        'level': lvl,
        'gen': gen,
        'family': fam[0] if fam else name,
        'families': fam,
        'weight': wt,
        'text': text,
        'tags': tags,
        'pool': pool_name,
        'icon': icon,
        'isPerfect': str(m.get('IsPerfect', '0')) == '1',
        'removes': bool(m.get('Removes', False)),
        'reqlvl': int(m.get('reqlvl') or 0),
        'code': m.get('Code') or '',
        'fossil': m.get('fossil_no') or [],
        'tier': 1,
    }

def assign_tiers(mods):
    groups = defaultdict(list)
    for m in mods:
        groups[(m['gen'], m['family'])].append(m)
    for key, glist in groups.items():
        levels = sorted({m['level'] for m in glist}, reverse=True)
        lvl_to_tier = {lv: idx + 1 for idx, lv in enumerate(levels)}
        for m in glist:
            m['tier'] = lvl_to_tier[m['level']]
            m['maxTier'] = len(levels)

catalog = []
all_essences = {}

for cat in CATEGORIES:
    mod_path = os.path.join(CACHE, f"{cat['modSlug']}.html")
    with open(mod_path, encoding='utf-8') as f:
        mv = parse_modsview(f.read())
    if not mv:
        continue

    items = get_base_items(cat['itemSlug'])
    if cat.get('attrFilter'):
        items = filter_armour_items(items, cat['attrFilter'])
    elif cat['itemSlug'] == 'Jewels':
        target_map = {
            'Ruby': '紅寶石', 'Emerald': '綠寶石', 'Sapphire': '藍寶石',
            'Time-Lost_Ruby': '時迭紅寶石', 'Time-Lost_Emerald': '時迭綠寶石', 'Time-Lost_Sapphire': '時迭藍寶石'
        }
        tn = target_map.get(cat['id'], '')
        matched = [it for it in items if it['name'] == tn]
        if matched:
            items = matched

    raw_normal = [m for m in mv.get('normal', []) if str(m.get('ModGenerationTypeID')) in ('1', '2')]
    # Flasks/Charms in poe2db have DropChance=0 for all normal mods; fallback to 1000 when all are 0
    has_positive_wt = any(int(m.get('DropChance') or 0) > 0 for m in raw_normal)
    normal_mods = []
    for m in raw_normal:
        nm = normalize_mod(m, 'normal')
        if not has_positive_wt:
            nm['weight'] = 1000
        if nm['weight'] > 0:
            normal_mods.append(nm)

    assign_tiers(normal_mods)

    essence_mods = [normalize_mod(m, 'essence') for m in mv.get('essence', [])]
    perfect_essence_mods = [normalize_mod(m, 'perfect_essence') for m in mv.get('perfect_essence', [])]
    desecrated_mods = [normalize_mod(m, 'desecrated') for m in mv.get('desecrated', []) if str(m.get('ModGenerationTypeID')) in ('1', '2')]
    corrupted_mods = [normalize_mod(m, 'corrupted') for m in mv.get('corrupted', [])]
    bloodmark_mods = [normalize_mod(m, 'bloodmark') for m in mv.get('bloodmark', [])]

    for em in essence_mods + perfect_essence_mods:
        en = em['name']
        if en and en not in all_essences:
            all_essences[en] = {
                'name': en,
                'icon': em['icon'],
                'isPerfect': em['isPerfect'] or ('完美' in en) or (em['pool'] == 'perfect_essence'),
                'pool': em['pool'],
            }

    cat_payload = {
        'id': cat['id'],
        'group': cat['group'],
        'name': cat['name'],
        'craftType': cat['craftType'],
        'items': items,
        'mods': {
            'normal': normal_mods,
            'essence': essence_mods,
            'perfect_essence': perfect_essence_mods,
            'desecrated': desecrated_mods,
            'corrupted': corrupted_mods,
            'bloodmark': bloodmark_mods,
        }
    }
    with open(os.path.join(OUT, f"{cat['id']}.json"), 'w', encoding='utf-8') as f:
        json.dump(cat_payload, f, ensure_ascii=False)

    catalog.append({
        'id': cat['id'],
        'group': cat['group'],
        'name': cat['name'],
        'craftType': cat['craftType'],
        'itemCount': len(items),
        'normalCount': len(normal_mods),
        'prefixCount': sum(1 for m in normal_mods if m['gen'] == '1'),
        'suffixCount': sum(1 for m in normal_mods if m['gen'] == '2'),
        'desecratedCount': len(desecrated_mods),
        'essenceCount': len(essence_mods) + len(perfect_essence_mods),
        'corruptedCount': len(corrupted_mods),
        'bloodmarkCount': len(bloodmark_mods),
    })

with open(os.path.join(OUT, 'catalog.json'), 'w', encoding='utf-8') as f:
    json.dump({'categories': catalog, 'essences': list(all_essences.values())}, f, ensure_ascii=False, indent=2)

print(f"Built {len(catalog)} categories, 0 empty check:")
for c in catalog:
    if c['itemCount'] == 0 or c['normalCount'] == 0:
        print("  EMPTY:", c)
print("Done! Total normal mods:", sum(c['normalCount'] for c in catalog))

