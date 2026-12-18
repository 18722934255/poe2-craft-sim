import http.server
import socketserver
import os
import sys
import json
import time
import urllib.request
import urllib.error
import urllib.parse

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else int(os.environ.get('PORT', '8766'))
HOST = os.environ.get('POE2_HOST') or ('0.0.0.0' if os.environ.get('PORT') or os.name != 'nt' else '127.0.0.1')
ROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(ROOT)

# --- poe2scout 实时价格 API ----------------------------------------------
SCOUT_BASE = os.environ.get('POE2_SCOUT_BASE', 'https://api.poe2scout.com').rstrip('/')
SCOUT_LEAGUE = os.environ.get('POE2_SCOUT_LEAGUE', 'Conquerors of Wraeclast')  # 当前赛季（poe2scout 短名也可）
SCOUT_TTL = 60  # 缓存秒数

# { 'currency': (json_data, fetched_at) }
_SCOUT_CACHE = {}


def scout_league_segment():
    # poe2scout 的路径用 ShortName（Conquerors of Wraeclast -> conquerors），但完整 Value 也接受
    slug = SCOUT_LEAGUE.lower()
    if slug == 'conquerors of wraeclast':
        return 'conquerors'
    return urllib.parse.quote(SCOUT_LEAGUE)


# --- 中文名映射（poe2db.cn 抓的 英文→简体中文，data/live_names_cn.json）----------
_CN_NAMES = None


def load_cn_names():
    global _CN_NAMES
    if _CN_NAMES is None:
        try:
            with open(os.path.join(ROOT, 'data', 'live_names_cn.json'), 'r', encoding='utf-8') as f:
                _CN_NAMES = json.load(f)
        except Exception:
            _CN_NAMES = {}
    return _CN_NAMES


def fetch_scout_category(category):
    """拉取 poe2scout 的 ByCategory 价格列表（ReferenceCurrency=chaos）。"""
    now = time.time()
    cached = _SCOUT_CACHE.get(category)
    if cached and now - cached[1] < SCOUT_TTL:
        return cached[0], cached[1], True

    qs = urllib.parse.urlencode({
        'Category': category,
        'ReferenceCurrency': 'chaos',
        'Page': 1,
        'PerPage': 200,
    })
    url = f"{SCOUT_BASE}/poe2/Leagues/{scout_league_segment()}/Currencies/ByCategory?{qs}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 poe2-craft-sim'})
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            raw = json.loads(resp.read().decode('utf-8'))
    except Exception:
        # poe2scout 偶发 502/超时：有旧缓存就先用旧缓存（stale-while-error）
        if cached:
            return cached[0], cached[1], True
        raise

    items = []
    cn_map = (load_cn_names().get(category) or {})
    for it in raw.get('Items', []):
        logs = [l for l in (it.get('PriceLogs') or []) if l]
        # PriceLogs 按日期倒序（最新在前）还是正序？看数据：第一条 Time=今天 → 倒序
        logs_sorted = sorted(logs, key=lambda x: x.get('Time') or '')
        last = logs_sorted[-1]['Price'] if logs_sorted else None
        prev = logs_sorted[-2]['Price'] if len(logs_sorted) >= 2 else None
        cur = it.get('CurrentPrice')
        change = None
        if prev and prev > 0 and cur is not None:
            change = round((cur - prev) / prev * 100, 1)
        api_id = it.get('ApiId')
        items.append({
            'apiId': api_id,
            'text': it.get('Text'),
            'textCn': cn_map.get(api_id) or it.get('Text'),
            'priceChaos': cur,
            'quantity': it.get('CurrentQuantity'),
            'change24h': change,
            'prevPrice': prev,
        })
    items.sort(key=lambda x: -(x['priceChaos'] or 0))

    data = {'category': category, 'total': raw.get('Total'), 'items': items,
            'league': SCOUT_LEAGUE, 'fetchedAt': int(now * 1000)}
    _SCOUT_CACHE[category] = (data, now)
    return data, now, False


def build_live_summary():
    """给做装成本用的关键通货实时价 (chaos 计价)。"""
    out = {}
    want = {
        'chaos': 'chaos', 'divine': 'divine', 'exalted': 'exalted',
        'alch': 'alch', 'transmute': 'transmute', 'aug': 'aug',
        'regal': 'regal', 'annul': 'annul', 'vaal': 'vaal', 'gcp': 'gcp',
        'greater-exalted-orb': 'greater_exalted',
        'perfect-exalted-orb': 'perfect_exalted',
        'greater-chaos-orb': 'greater_chaos',
        'perfect-chaos-orb': 'perfect_chaos',
        'greater-regal-orb': 'greater_regal', 'perfect-regal-orb': 'perfect_regal',
        'greater-orb-of-augmentation': 'greater_aug',
        'perfect-orb-of-augmentation': 'perfect_aug',
        'greater-orb-of-transmutation': 'greater_trans',
        'perfect-orb-of-transmutation': 'perfect_trans',
        'greater-jewellers-orb': 'greater_jewel',
        'perfect-jewellers-orb': 'perfect_jewel',
        'fracturing-orb': 'fracture', 'mirror': 'mirror',
        'hinekoras-lock': 'hinekoras_lock', 'chance': 'chance',
        'scrap': 'scrap', 'whetstone': 'whetstone', 'bauble': 'bauble',
        'etcher': 'etcher', 'artificers': 'artificers',
        'lesser-jewellers-orb': 'lesser_jewel', 'cryptic-key': 'cryptic_key',
    }
    items = []
    try:
        data, _, _ = fetch_scout_category('currency')
        items = data.get('items') or []
    except Exception:
        items = []
    for it in items:
        k = want.get(it.get('apiId'))
        if k and it.get('priceChaos') is not None:
            out[k] = it['priceChaos']

    # poe2scout 偶发超时/502 时不能让汇率整包为空（否则成本与官网价折算会静默算错）。
    # 用本地保存的实时快照补上缺失的币种；快照只补缺，不覆盖本次实时价。
    if not out or any(k not in out for k in ('chaos', 'exalted', 'divine', 'alch', 'regal')):
        try:
            with open(os.path.join(ROOT, '_scripts', 'live_currency.json'), 'r', encoding='utf-8-sig') as f:
                snap = json.load(f)
            for it in (snap.get('items') or []):
                k = want.get(it.get('apiId'))
                if k and out.get(k) is None and it.get('priceChaos') is not None:
                    out[k] = it.get('priceChaos')
        except Exception:
            pass
    return out


# --- 推荐制作成本：extra prices (essence 名 -> price, omen 名 -> price) --------
_EXTRA_CACHE = {'ts': 0, 'data': None}


def _load_extra_fallback():
    """离网兜底：读 _scripts 里保存过的 live 数据。"""
    ess, omen = {}, {}
    try:
        p1 = os.path.join(ROOT, '_scripts', 'live_essences.json')
        if os.path.exists(p1):
            with open(p1, 'r', encoding='utf-8-sig') as f:
                d = json.load(f)
            for it in d.get('items', []):
                if it.get('text'):
                    ess[it['text']] = it.get('priceChaos')
    except Exception:
        pass
    try:
        p2 = os.path.join(ROOT, '_scripts', 'scout_items_raw.json')
        if os.path.exists(p2):
            with open(p2, 'r', encoding='utf-8-sig') as f:
                arr = json.load(f)
            for it in arr:
                txt = it.get('Text') or ''
                if txt.startswith('Omen of '):
                    omen[txt] = it.get('CurrentPrice')
    except Exception:
        pass
    return ess, omen


def build_extra_prices():
    """返回 {'essence': {英文名: chaos价}, 'omen': {英文名: chaos价}}。缓存 5 分钟。"""
    now = time.time()
    if _EXTRA_CACHE['data'] is not None and now - _EXTRA_CACHE['ts'] < 300:
        return _EXTRA_CACHE['data']

    ess = {}
    try:
        data, _, _ = fetch_scout_category('essences')
        for it in data.get('items', []):
            if it.get('text'):
                ess[it['text']] = it.get('priceChaos')
    except Exception:
        pass

    omen = {}
    try:
        url = f"{SCOUT_BASE}/poe2/Leagues/{scout_league_segment()}/Items"
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 poe2-craft-sim'})
        with urllib.request.urlopen(req, timeout=40) as resp:
            arr = json.loads(resp.read().decode('utf-8'))
        for it in arr:
            txt = it.get('Text') or ''
            if txt.startswith('Omen of '):
                omen[txt] = it.get('CurrentPrice')
    except Exception:
        pass

    if not ess or not omen:
        fb_ess, fb_omen = _load_extra_fallback()
        if not ess: ess = fb_ess
        if not omen: omen = fb_omen

    result = {'essence': ess, 'omen': omen}
    # 只有拿到数据才写入缓存（避免把空结果缓存 5 分钟）
    if ess or omen:
        _EXTRA_CACHE['data'] = result
        _EXTRA_CACHE['ts'] = now
    return result

# --- AI 顾问设定（支持本地网关 & 云端 OpenAI/DeepSeek 兼容接口）--------------
AI_API_KEY = (
    os.environ.get('POE2_AI_API_KEY')
    or os.environ.get('DEEPSEEK_API_KEY')
    or os.environ.get('OPENAI_API_KEY')
    or ''
).strip()
_explicit_ai_base = os.environ.get('POE2_AI_BASE', '').strip()
if _explicit_ai_base:
    AI_BASE = _explicit_ai_base.rstrip('/')
elif os.environ.get('DEEPSEEK_API_KEY'):
    AI_BASE = 'https://api.deepseek.com'
elif os.environ.get('OPENAI_API_KEY'):
    AI_BASE = 'https://api.openai.com'
else:
    AI_BASE = 'http://127.0.0.1:3425'

_explicit_ai_model = os.environ.get('POE2_AI_MODEL', '').strip()
if _explicit_ai_model:
    AI_MODEL = _explicit_ai_model
elif 'api.deepseek.com' in AI_BASE:
    AI_MODEL = 'deepseek-chat'
elif 'api.openai.com' in AI_BASE:
    AI_MODEL = 'gpt-4o-mini'
else:
    AI_MODEL = 'auto/deepseek-v4.1-flash'

AI_SYSTEM_PROMPT = """你是《流放之路 2》（PoE2 1.0 瓦尔克拉斯征服者）资深做装教练。像老玩家在语音里帮朋友看装备一样说话：直接、通透、好读、不啰嗦。

输出格式要求（严格遵守，方便右侧小窗一眼扫完）：
- 全文控制在 180～320 字，禁止长篇大论，禁止表格和分隔线。
- 第一句先给明确结论（格式：**结论**：一句话直接给判断；不要整句加 `**`，只在关键通货/预兆名上加 `**`）。
- 固定用以下 3 个简短小节（每节 2～3 条短句，只写关键判断与具体操作）：
### 🎯 下一步怎么按
### 🔍 词缀诊断
### ⚠️ 风险与省钱备选
- 用 `**关键词**` 标出推荐的通货/预兆，用 `` `词缀名` `` 标出具体词缀；不要堆砌括号英文家族名（除非必要）。
- 禁止输出“摘要未列所以无法确定”“以上依 ilvl XX 判定”等机械免责套话（只有当玩家追问某条明确不存在的词缀时，才直接告知该类别/ilvl 骰不到）。

1.0 做装机制底线（绝不编造规则或数值）：
- 稀有装 3 前 + 3 后（珠宝 2+2）；魔法(蓝)装严格只有 **1 前缀 + 1 后缀**（绝不可能在蓝装上做出双前缀或双后缀！）。ilvl 是词缀等级硬上限；同词缀族互斥。
- 蜕变(白→蓝+1)、增幅(蓝+1)、富豪(蓝→黄+1)、点金(白→黄4词)、崇高(黄+1)、混沌(黄移1加1)、无效(魔/黄移1)、瓦尔(污染锁死)。高阶/完美版只提高新词缀的最低等级门槛，不改基本规则。
- 精髓严格区分：**低/一般/高阶精髓只能对魔法(蓝)装用**（魔→稀并加 1 条精髓词），**不能**直接对黄装用；**完美/腐化精髓**才能对黄装用（移 1 随机词并加 1 条精髓词）。而且精髓给的是“精髓专属词条”，不要把常规词池里的词（如常规 `物理伤害提高`）编成精髓词。
- 深渊亵渎：黄装揭露 3 选 1；鲜血标记：替换 1 条后缀（武器/护甲/饰品）。
- 预兆必须配对正确通货：左/右旋**抹除**配混沌石；**削切**配混沌石删最低级词；大幅提升/左/右旋**提升**配崇高石；左/右旋**结晶**配完美精髓；深渊回响配亵渎。禁止张冠李戴。
- 若玩家提供了【目标词缀】或【通货参考价】，优先围绕“怎么最低成本做出目标词缀”给建议；烂底直接劝止损洗白重起（重铸洗白 → 蜕变/增幅挑蓝底），不要硬叫人往废底砸贵通货。
"""


def build_context_payload(payload):
    """把前端送来的精简上下文转成文字摘要（省 token）。"""
    lines = []
    lines.append('【玩家当前装备状态】')
    lines.append(json.dumps(payload.get('item', {}), ensure_ascii=False))
    cat = payload.get('category')
    if cat:
        lines.append(f"物品类别：{cat}")
    lines.append(f"物品等级 ilvl：{payload.get('ilvl')}")
    targets = payload.get('targetMods') or []
    if targets:
        lines.append('【玩家设定的目标词缀】')
        lines.append('；'.join(
            f"{'前缀' if t.get('gen') == '1' else '后缀'} T{t.get('tier', '?')}+ {t.get('text', '')} (Lv>={t.get('minLevel', '?')})"
            for t in targets
        ))
    live_cur = payload.get('liveSummary') or {}
    if live_cur:
        keys = [k for k in ('divine', 'exalted', 'chaos', 'annul', 'vaal', 'alch', 'regal') if live_cur.get(k) is not None]
        if keys:
            lines.append('【参考通货价 (Chaos)】' + ', '.join(f"{k}={round(float(live_cur[k]), 2)}C" for k in keys))
    if payload.get('modPoolSummary'):
        lines.append('【可用词缀库摘要（依 ilvl 可骰）】')
        lines.append(payload['modPoolSummary'])
    if payload.get('question'):
        lines.append('【玩家问题】' + payload['question'])
    if payload.get('recentLog'):
        lines.append('【最近做装操作纪录】')
        lines.append(payload['recentLog'])
    return '\n'.join(lines)


# ============================================================================
# 🏛 官方 trade2 价格（用于「按官网价格推荐制作装备」）
# ----------------------------------------------------------------------------
# 官方 API 有严格 rate limit: 5/10s, 15/60s, 30/300s, 600/21600s。
# 这里做一个非常保守的排队 + 长缓存（10 分钟），避免触发限流。
# ============================================================================
import threading as _threading

TRADE2_SEARCH_URL = ('https://www.pathofexile.com/api/trade2/search/poe2/'
                     'Conquerors%20of%20Wraeclast')
TRADE2_FETCH_URL = 'https://www.pathofexile.com/api/trade2/fetch/'
TRADE2_HEADERS = {
    'User-Agent': ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
                   '(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'),
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'Referer': 'https://www.pathofexile.com/trade2',
}

TRADE2_TTL = 600          # 每个目标缓存 10 分钟
_TRADE2_CACHE = {}        # plan_id -> (data, ts)
_TRADE2_LOCK = _threading.Lock()
_TRADE2_LAST_CALL = [0.0]  # 上次请求时刻（全局节流）
_OFFICIAL_DOC_LOCK = _threading.Lock()


def _trade2_throttle():
    """全局最小间隔 3.2s：官方限制 5 次/10s、15 次/60s、30 次/300s。
    3.2s 间隔下任意 10s 最多 4 次；6 个目标合计只发 12 次请求，也在 15 次/60s 以内。"""
    with _TRADE2_LOCK:
        import time as _t
        wait = 3.2 - (_t.time() - _TRADE2_LAST_CALL[0])
        if wait > 0:
            _t.sleep(wait)
        _TRADE2_LAST_CALL[0] = _t.time()


def _trade2_post(url, body):
    """POST JSON 到官方 trade2；返回 (status, parsed_json_or_text)。"""
    _trade2_throttle()
    data = json.dumps(body).encode('utf-8')
    req = urllib.request.Request(url, data=data, headers=TRADE2_HEADERS, method='POST')
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            txt = resp.read().decode('utf-8')
            return resp.status, json.loads(txt)
    except urllib.error.HTTPError as e:
        try:
            return e.code, json.loads(e.read().decode('utf-8'))
        except Exception:
            return e.code, {'error': str(e)}


def _trade2_get(url):
    _trade2_throttle()
    req = urllib.request.Request(url, headers={k: v for k, v in TRADE2_HEADERS.items()
                                              if k != 'Content-Type'})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode('utf-8'))


def _currency_to_chaos(currency, amount, summary):
    """把 trade2 挂单币种按 poe2scout 实时汇率折算为 chaos。

    汇率只认 build_live_summary() 取到的实时价；未识别/缺价的币种返回 None 并跳过该条挂单，
    不再把未知币种（例如 mirror）当作 chaos，避免把价格算得离谱地低。"""
    c = (currency or '').lower()
    try:
        amt = float(amount or 0)
    except (TypeError, ValueError):
        return None
    if c == 'chaos':
        return amt
    key = {
        'exalted': 'exalted', 'divine': 'divine', 'alch': 'alch', 'alchemy': 'alch',
        'transmute': 'transmute', 'aug': 'aug', 'regal': 'regal', 'vaal': 'vaal',
        'annul': 'annul', 'gcp': 'gcp', 'mirror': 'mirror', 'chance': 'chance',
    }.get(c, c)
    rate = summary.get(key)
    if rate is None:
        return None
    try:
        return amt * float(rate)
    except (TypeError, ValueError):
        return None


def build_trade2_query(spec):
    """从 recommended_crafts 的 trade2 规格生成 trade2 search 的 POST body。"""
    stats_groups = []
    and_filters = []
    for st in (spec.get('stats') or []):
        and_filters.append({
            'id': st['id'], 'value': {'min': st['min']}, 'disabled': False,
        })
    if and_filters:
        stats_groups.append({'type': 'and', 'filters': and_filters})
    cs = spec.get('countStats')
    if cs:
        stats_groups.append({
            'type': 'count', 'value': {'min': cs['min']},
            'filters': [{'id': i, 'value': {'min': cs['minValue']}, 'disabled': False}
                        for i in cs['ids']],
        })
    q = {
        'query': {
            'status': {'option': 'online'},
            'stats': stats_groups,
            'filters': {
                'type_filters': {'filters': {'category': {'option': spec['category']},
                                              'rarity': {'option': 'rare'}}},
                'misc_filters': {'filters': {'ilvl': {'min': spec.get('ilvlMin', 82)}}},
            },
        },
        'sort': {'price': 'asc'},
    }
    return q


def fetch_trade2_for_plan(plan, summary):
    """查一个目标在官方 trade2 的挂价（最低 / 中位），返回 dict。带缓存。"""
    import time as _t
    pid = plan['id']
    now = _t.time()
    cached = _TRADE2_CACHE.get(pid)
    if cached and now - cached[1] < TRADE2_TTL:
        return cached[0]

    spec = plan.get('trade2')
    if not spec:
        return {'ok': False, 'error': 'no trade2 spec'}

    body = build_trade2_query(spec)
    try:
        status, rd = _trade2_post(TRADE2_SEARCH_URL, body)
    except Exception as e:
        return {'ok': False, 'error': f'trade2 search failed: {e}'}

    if status != 200 or not isinstance(rd, dict) or 'id' not in rd:
        return {'ok': False, 'rateLimited': status == 429,
                'error': f'trade2 http {status}: {str(rd)[:200]}'}

    total = rd.get('total', 0)
    ids = rd.get('result') or []
    if not ids:
        res = {'ok': True, 'total': 0, 'sampled': 0,
               'note': '官方 trade2 无匹配 — 无人挂这种装备'}
        _TRADE2_CACHE[pid] = (res, now)
        return res

    # trade2 fetch 接口一次最多 10 个 id；取价格升序的前 10 条（最便宜的 10 个挂单）
    take = ids[:10]
    url = TRADE2_FETCH_URL + ','.join(take) + '?query=' + rd.get('id', '')
    try:
        fj = _trade2_get(url)
    except urllib.error.HTTPError as e:
        return {'ok': False, 'rateLimited': e.code == 429, 'error': f'trade2 fetch failed: HTTP {e.code}'}
    except Exception as e:
        return {'ok': False, 'error': f'trade2 fetch failed: {e}'}

    prices = []
    for it in fj.get('result', []):
        lp = (it.get('listing') or {}).get('price') or {}
        if lp.get('amount') is not None:
            try:
                val = _currency_to_chaos(lp.get('currency'), lp.get('amount'), summary)
                if val is not None:
                    prices.append(val)
            except Exception:
                pass

    prices.sort()
    n = len(prices)
    if n == 0:
        return {'ok': False, 'error': 'no priced listings'}

    median = prices[n // 2] if n % 2 else (prices[n // 2 - 1] + prices[n // 2]) / 2
    res = {
        'ok': True, 'total': total, 'sampled': n,
        'minC': round(prices[0], 2),
        'medianC': round(median, 2),
        'p25C': round(prices[n // 4], 2) if n >= 4 else round(prices[0], 2),
        'p75C': round(prices[(3 * n) // 4], 2) if n >= 4 else round(prices[-1], 2),
        'note': spec.get('note', ''),
        'basis': '官方 trade2 在线挂单，价格升序取最便宜的 10 条（最低 / 样本中位）',
    }
    _TRADE2_CACHE[pid] = (res, now)
    return res



def compute_plan_costs(plans, summary, extra):
    """给 plans 里每个 plan 计算 costDetail / calcCost（与 /api/recommended-crafts 一致）。"""
    for p in plans.get('plans', []):
        cost = 0.0
        rows = []
        for ci in p.get('costItems', []):
            key = ci.get('key', '')
            kind, _, name = key.partition(':')
            price = None
            if kind == 'currency':
                price = summary.get(name)
            elif kind == 'essence':
                price = extra.get('essence', {}).get(name)
            elif kind == 'omen':
                price = extra.get('omen', {}).get(name)
            if price is None:
                rows.append({'label': ci.get('label') or name, 'qty': ci.get('qty', 1),
                             'price': None, 'sub': None})
                continue
            sub = price * (ci.get('qty') or 1)
            cost += sub
            rows.append({'label': ci.get('label') or name, 'qty': ci.get('qty', 1),
                         'price': round(price, 3), 'sub': round(sub, 3)})
        bc = p.get('baseCost') or [0, 0]
        cost_mid = round(cost + (bc[0] + bc[1]) / 2, 2)
        p['costDetail'] = rows
        p['calcCost'] = cost_mid
    return plans


def official_prices_doc():
    """返回：6 个目标按官方 trade2 挂价的统计 + 按官网价算的利润，已排序。"""
    with _OFFICIAL_DOC_LOCK:
        with open(os.path.join(ROOT, 'data', 'recommended_crafts.json'), 'r', encoding='utf-8') as f:
            plans = json.load(f)
        summary = build_live_summary()
        extra = build_extra_prices()
        compute_plan_costs(plans, summary, extra)

        out = []
        rate_limited = False
        for p in plans.get('plans', []):
            o = dict(p)
            if rate_limited:
                off = {'ok': False, 'rateLimited': True,
                       'error': '官方 trade2 限流中，本目标尚未查询（等几分钟再试）'}
            else:
                off = fetch_trade2_for_plan(p, summary)
                if off.get('rateLimited'):
                    rate_limited = True
            o['official'] = off
            if off.get('ok') and off.get('medianC') is not None:
                med = off['medianC']
                o['officialProfit'] = round(med - o.get('calcCost', 0), 1)
                o['officialMargin'] = round((med - o.get('calcCost', 0)) / med * 100, 0) if med else 0
            out.append(o)
        # 按 officialProfit 排序（无 official 的放最后）
        out.sort(key=lambda x: (0 if x.get('official', {}).get('ok') else 1,
                                 -(x.get('officialProfit') or -9999)))
        return {'ok': True, 'plans': out, 'rateLimited': rate_limited,
                'fetchedAt': int(time.time() * 1000)}


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        '.html': 'text/html; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.js': 'application/javascript; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
    }

    def end_headers(self):
        path = urllib.parse.urlparse(getattr(self, 'path', '') or '').path
        if path.startswith('/data/') and path.endswith('.json'):
            self.send_header('Cache-Control', 'public, max-age=3600')
        elif os.environ.get('PORT') and path in ('/styles.css', '/app.js', '/official_price.js'):
            self.send_header('Cache-Control', 'public, max-age=300')
        else:
            self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, format, *args):
        pass

    # ---- GET /api/live-prices?category=currency ----------------------
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == '/healthz':
            self.send_json(200, {'ok': True, 'league': SCOUT_LEAGUE})
            return
        if parsed.path == '/api/live-prices':
            qs = urllib.parse.parse_qs(parsed.query)
            cat = (qs.get('category') or ['currency'])[0]
            if cat not in ('currency', 'essences', 'runes', 'fragments'):
                self.send_json(400, {'ok': False, 'error': 'unknown category'})
                return
            try:
                data, ts, from_cache = fetch_scout_category(cat)
                data = dict(data)
                data['ok'] = True
                data['cached'] = from_cache
                data['summary'] = build_live_summary()
                self.send_json(200, data)
            except Exception as e:
                self.send_json(502, {'ok': False, 'error': str(e)})
            return
        # 其它 GET 走静态文件
        # ---- /api/recommended-crafts : 推荐制作 + 动态成本/利润 ----
        if parsed.path == '/api/recommended-crafts':
            try:
                with open(os.path.join(ROOT, 'data', 'recommended_crafts.json'), 'r', encoding='utf-8') as f:
                    plans = json.load(f)
                summary = build_live_summary()
                extra = build_extra_prices()
                for p in plans.get('plans', []):
                    cost = 0.0
                    rows = []
                    for ci in p.get('costItems', []):
                        key = ci.get('key', '')
                        kind, _, name = key.partition(':')
                        price = None
                        if kind == 'currency':
                            price = summary.get(name)
                        elif kind == 'essence':
                            price = extra.get('essence', {}).get(name)
                        elif kind == 'omen':
                            price = extra.get('omen', {}).get(name)
                        if price is None:
                            rows.append({'label': ci.get('label') or name, 'qty': ci.get('qty', 1), 'price': None, 'sub': None})
                            continue
                        sub = price * (ci.get('qty') or 1)
                        cost += sub
                        rows.append({'label': ci.get('label') or name, 'qty': ci.get('qty', 1), 'price': round(price, 3), 'sub': round(sub, 3)})
                    bc = p.get('baseCost') or [0, 0]
                    cost_mid = round(cost + (bc[0] + bc[1]) / 2, 2)
                    sell_mid = round((p.get('sell') or [0, 0])[0] / 2 + (p.get('sell') or [0, 0])[1] / 2, 1)
                    p['costDetail'] = rows
                    p['calcCost'] = cost_mid
                    p['calcProfit'] = round(sell_mid - cost_mid, 1)
                    p['calcMargin'] = round((sell_mid - cost_mid) / sell_mid * 100, 0) if sell_mid else 0
                plans['ok'] = True
                plans['summary'] = summary
                plans['extra'] = extra
                self.send_json(200, plans)
            except Exception as e:
                self.send_json(502, {'ok': False, 'error': str(e)})
            return

        # ---- /api/official-prices : 官方 trade2 价格 + 按官网价推荐 ----
        if parsed.path == '/api/official-prices':
            try:
                self.send_json(200, official_prices_doc())
            except Exception as e:
                self.send_json(502, {'ok': False, 'error': str(e)})
            return

        # 静态文件白名单：公网部署时不暴露 server.py / _scripts / cache 等内部文件
        req_path = urllib.parse.unquote(parsed.path)
        allowed_static = ('/', '/index.html', '/styles.css', '/app.js', '/official_price.js', '/favicon.ico')
        is_data_json = (
            req_path.startswith('/data/')
            and req_path.endswith('.json')
            and '..' not in req_path
            and '\\' not in req_path
            and '\x00' not in req_path
        )
        if req_path not in allowed_static and not is_data_json:
            self.send_error(404, 'Not found')
            return
        if req_path == '/favicon.ico':
            self.send_response(204)
            self.end_headers()
            return
        return http.server.SimpleHTTPRequestHandler.do_GET(self)

    # ---- POST /api/ai-advice ------------------------------------------
    def do_POST(self):
        if self.path.split('?')[0] != '/api/ai-advice':
            self.send_error(404, 'Not found')
            return
        try:
            length = int(self.headers.get('Content-Length', 0) or 0)
            if length > 262144:
                self.send_json(413, {'ok': False, 'error': 'payload too large'})
                return
            body = json.loads(self.rfile.read(length).decode('utf-8')) if length else {}
        except Exception as e:
            self.send_json(400, {'ok': False, 'error': f'bad request: {e}'})
            return

        try:
            result = call_ai(body)
            self.send_json(200, {'ok': True, 'text': result, 'model': AI_MODEL})
        except RuntimeError as e:
            self.send_json(503, {'ok': False, 'error': str(e)})
        except Exception as e:
            self.send_json(502, {'ok': False, 'error': str(e)})

    def send_json(self, code, obj):
        data = json.dumps(obj, ensure_ascii=False).encode('utf-8')
        self.send_response(code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)


def call_ai(payload):
    """呼叫本地 AI 网关或云端 OpenAI/DeepSeek 兼容接口取得做装建议。"""
    is_cloud_env = bool(os.environ.get('PORT') or os.name != 'nt')
    if is_cloud_env and AI_BASE.startswith('http://127.0.0.1') and not AI_API_KEY:
        raise RuntimeError('云端版尚未配置 AI Key（请在部署环境变量里设置 DEEPSEEK_API_KEY 或 OPENAI_API_KEY）；做装模拟、实时价格和官网查价功能不受影响。')

    ctx = build_context_payload(payload)
    messages = [{'role': 'system', 'content': AI_SYSTEM_PROMPT}]
    for h in (payload.get('history') or [])[-6:]:
        role = h.get('role')
        content = (h.get('content') or '').strip()
        if role in ('user', 'assistant') and content:
            messages.append({'role': role, 'content': content[:1200]})
    messages.append({'role': 'user', 'content': ctx})
    req_body = {
        'model': AI_MODEL,
        'messages': messages,
        'max_tokens': 650,
        'temperature': 0.4,
    }
    data = json.dumps(req_body, ensure_ascii=False).encode('utf-8')
    headers = {'Content-Type': 'application/json'}
    if AI_API_KEY:
        headers['Authorization'] = f'Bearer {AI_API_KEY}'
    chat_url = AI_BASE + ('/chat/completions' if AI_BASE.endswith('/v1') else '/v1/chat/completions')
    req = urllib.request.Request(
        chat_url,
        data=data,
        headers=headers,
        method='POST',
    )
    try:
        with urllib.request.urlopen(req, timeout=150) as resp:
            rd = json.loads(resp.read().decode('utf-8'))
    except urllib.error.HTTPError as e:
        err_body = ''
        try:
            err_body = e.read().decode('utf-8')[:300]
        except Exception:
            pass
        raise RuntimeError(f'AI 接口返回 HTTP {e.code}：{err_body or e.reason}')
    choices = rd.get('choices') or []
    if not choices:
        raise RuntimeError('AI 回应为空：' + json.dumps(rd)[:300])
    return choices[0].get('message', {}).get('content', '')


class ReusableTCPServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == '__main__':
    with ReusableTCPServer((HOST, PORT), Handler) as httpd:
        print(f"PoE2 Craft Simulator + AI Advisor running at http://{HOST}:{PORT}/", flush=True)
        httpd.serve_forever()
