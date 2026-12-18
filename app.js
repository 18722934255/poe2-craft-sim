// PoE2 1.0 瓦尔克拉斯征服者 · 简体做装模拟器核心引擎

const CURRENCY_ICONS = {
  transmute: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyUpgradeToMagic.webp',
  greater_transmute: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyUpgradeToMagic.webp',
  perfect_transmute: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyUpgradeToMagic.webp',
  augment: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyAddModToMagic.webp',
  greater_augment: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyAddModToMagic.webp',
  perfect_augment: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyAddModToMagic.webp',
  regal: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyUpgradeMagicToRare.webp',
  greater_regal: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyUpgradeMagicToRare.webp',
  perfect_regal: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyUpgradeMagicToRare.webp',
  alch: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyUpgradeToRare.webp',
  chaos: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyRerollRare.webp',
  greater_chaos: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyRerollRare.webp',
  perfect_chaos: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyRerollRare.webp',
  exalt: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyAddModToRare.webp',
  greater_exalt: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyAddModToRare.webp',
  perfect_exalt: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyAddModToRare.webp',
  annul: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/AnnullOrb.webp',
  divine: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyModValues.webp',
  fracture: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/FracturingOrb.webp',
  vaal: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyVaal.webp',
  scour: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/CurrencyConvertToNormal.webp',
};

const ORBS = [
  { id: 'transmute', name: '蜕变石', sub: '白→蓝 +1词', icon: CURRENCY_ICONS.transmute },
  { id: 'greater_transmute', name: '高阶蜕变石', sub: '词缀>=Lv44', icon: CURRENCY_ICONS.greater_transmute },
  { id: 'perfect_transmute', name: '完美蜕变石', sub: '词缀>=Lv70', icon: CURRENCY_ICONS.perfect_transmute },
  { id: 'augment', name: '增幅石', sub: '蓝装 +1词', icon: CURRENCY_ICONS.augment },
  { id: 'greater_augment', name: '高阶增幅石', sub: '词缀>=Lv44', icon: CURRENCY_ICONS.greater_augment },
  { id: 'perfect_augment', name: '完美增幅石', sub: '词缀>=Lv70', icon: CURRENCY_ICONS.perfect_augment },
  { id: 'alch', name: '点金石', sub: '白→黄 +4词', icon: CURRENCY_ICONS.alch },
  { id: 'regal', name: '富豪石', sub: '蓝→黄 +1词', icon: CURRENCY_ICONS.regal },
  { id: 'greater_regal', name: '高阶富豪石', sub: '词缀>=Lv35', icon: CURRENCY_ICONS.greater_regal },
  { id: 'perfect_regal', name: '完美富豪石', sub: '词缀>=Lv50', icon: CURRENCY_ICONS.perfect_regal },
  { id: 'exalt', name: '崇高石', sub: '黄装 +1词', icon: CURRENCY_ICONS.exalt },
  { id: 'greater_exalt', name: '高阶崇高石', sub: '词缀>=Lv35', icon: CURRENCY_ICONS.greater_exalt },
  { id: 'perfect_exalt', name: '完美崇高石', sub: '词缀>=Lv50', icon: CURRENCY_ICONS.perfect_exalt },
  { id: 'chaos', name: '混沌石', sub: '移1加1 (黄)', icon: CURRENCY_ICONS.chaos },
  { id: 'greater_chaos', name: '高阶混沌石', sub: '词缀>=Lv35', icon: CURRENCY_ICONS.greater_chaos },
  { id: 'perfect_chaos', name: '完美混沌石', sub: '词缀>=Lv50', icon: CURRENCY_ICONS.perfect_chaos },
  { id: 'annul', name: '无效石', sub: '随机移除1词', icon: CURRENCY_ICONS.annul },
  { id: 'divine', name: '神圣石', sub: '重骰词缀数值', icon: CURRENCY_ICONS.divine },
  { id: 'fracture', name: '破裂石', sub: '锁定1词(>=4词)', icon: CURRENCY_ICONS.fracture },
  { id: 'vaal', name: '瓦尔宝珠', sub: '污染改造装备', icon: CURRENCY_ICONS.vaal },
  { id: 'scour', name: '重铸洗白', sub: '模拟器还原白装', icon: CURRENCY_ICONS.scour },
];

const OMENS = [
  { id: 'sinistral_alch', name: '左旋炼金之兆', desc: '点金石最大前缀', group: 'alch', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens1Green.webp' },
  { id: 'dextral_alch', name: '右旋炼金之兆', desc: '点金石最大后缀', group: 'alch', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens2Green.webp' },
  { id: 'sinistral_coron', name: '左旋加冕之兆', desc: '富豪石只加前缀', group: 'regal', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens1Red.webp' },
  { id: 'dextral_coron', name: '右旋加冕之兆', desc: '富豪石只加后缀', group: 'regal', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens2Red.webp' },
  { id: 'homo_coron', name: '均匀加冕之兆', desc: '富豪加同类词缀', group: 'regal_homo', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/OmenOnRegalAddExistingModType.webp' },
  { id: 'greater_exalt', name: '大幅提升之兆', desc: '崇高石附加 2 词', group: 'exalt_cnt', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens1Yellow.webp' },
  { id: 'sinistral_exalt', name: '左旋提升之兆', desc: '崇高石只加前缀', group: 'exalt_side', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens2Yellow.webp' },
  { id: 'dextral_exalt', name: '右旋提升之兆', desc: '崇高石只加后缀', group: 'exalt_side', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens3Yellow.webp' },
  { id: 'homo_exalt', name: '均匀喜悦之兆', desc: '崇高加同类词缀', group: 'exalt_homo', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/OmenOnExaltAddExistingModType.webp' },
  { id: 'greater_annul', name: '大幅废止之兆', desc: '无效石移除 2 词', group: 'annul_cnt', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens1Purple.webp' },
  { id: 'sinistral_annul', name: '左旋废止之兆', desc: '无效石只移前缀', group: 'annul_side', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens2Purple.webp' },
  { id: 'dextral_annul', name: '右旋废止之兆', desc: '无效石只移后缀', group: 'annul_side', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens3Purple.webp' },
  { id: 'omen_light', name: '光明之兆', desc: '无效只移亵渎词', group: 'annul_side', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/OmenOnAnnulRemoveAbyssMod.webp' },
  { id: 'whittling', name: '削切之兆', desc: '混沌移除最低等词', group: 'chaos', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens1Dark.webp' },
  { id: 'sinistral_erasure', name: '左旋抹除之兆', desc: '混沌只移除前缀', group: 'chaos', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens2Dark.webp' },
  { id: 'dextral_erasure', name: '右旋抹除之兆', desc: '混沌只移除后缀', group: 'chaos', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens3Dark.webp' },
  { id: 'sinistral_cryst', name: '左旋结晶之兆', desc: '完美精髓只移前缀', group: 'essence', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/OmenOnPerfectEssencePrefix.webp' },
  { id: 'dextral_cryst', name: '右旋结晶之兆', desc: '完美精髓只移后缀', group: 'essence', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/OmenOnPerfectEssenceSuffix.webp' },
  { id: 'abyss_echoes', name: '深渊回响之兆', desc: '揭露亵渎可重骰', group: 'abyss_echo', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/OmenOnAbyssRerollOptions.webp' },
  { id: 'sinistral_necro', name: '左旋死灵术之兆', desc: '亵渎只赋予前缀', group: 'abyss_side', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/OmenOnAbyssAddPrefixes.webp' },
  { id: 'dextral_necro', name: '右旋死灵术之兆', desc: '亵渎只赋予后缀', group: 'abyss_side', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/OmenOnAbyssAddSuffixes.webp' },
  { id: 'sovereign', name: '领主之兆', desc: '亵渎出乌拉曼词缀', group: 'abyss_lich', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/OmenOnAbyssGuarenteedLichTypeMod1.webp' },
  { id: 'liege', name: '诸侯之兆', desc: '亵渎出阿姆那姆词缀', group: 'abyss_lich', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/OmenOnAbyssGuarenteedLichTypeMod2.webp' },
  { id: 'blackblooded', name: '黑血者之兆', desc: '亵渎出柯戈词缀', group: 'abyss_lich', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/OmenOnAbyssGuarenteedLichTypeMod3.webp' },
  { id: 'omen_corruption', name: '腐化之兆', desc: '瓦尔宝珠必造成改变', group: 'vaal', icon: 'https://cdn.poe2db.tw/image/Art/2DItems/Currency/Omens/VoodooOmens3Red.webp' },
];

const RARE_PREFIXES = ['残暴', '血腥', '荣耀', '神圣', '毁灭', '虚空', '泰坦', '龙鳞', '黯影', '雷霆', '永恒', '苍白', '无情', '星辰'];
const RARE_SUFFIXES = ['之怒', '之歌', '之眼', '之誓', '庇护', '刻印', '徽记', '圣谕', '微光', '审判', '风暴', '低语', '核心', '皇冠'];

// 依 poe.ninja 瓦尔克拉斯征服者行情估算 (单位: Chaos Orb, 1 Divine = 32 Chaos)
const CURRENCY_COSTS_C = {
  '蜕变石': 0.05, '高阶蜕变石': 0.25, '完美蜕变石': 2.9,
  '增幅石': 0.05, '高阶增幅石': 0.25, '完美增幅石': 5.4,
  '点金石': 0.3,
  '富豪石': 0.2, '高阶富豪石': 0.6, '完美富豪石': 4.2,
  '崇高石': 0.22, '高阶崇高石': 2.0, '完美崇高石': 41.6,
  '混沌石': 1.0, '高阶混沌石': 2.8, '完美混沌石': 35.2,
  '无效石': 6.6, '神圣石': 32.0, '破裂石': 65.0, '瓦尔宝珠': 1.0,
};

const state = {
  catalog: null,
  categoryData: {},
  currentCatId: 'Bows',
  currentBaseIndex: 0,
  ilvl: 84,
  quality: 20,
  item: null,
  history: [],
  activeOmens: new Set(),
  spent: {},
  logs: [],
  modPoolTab: 'normal',
  genFilter: 'all',
  modSearch: '',
  onlyRollable: true,
  essenceSearch: '',
  essenceTypeFilter: 'all',
  targetMods: [],
  pendingUnveil: null,
};

// ---------------- Utility: Value Rolling ----------------
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function rollModText(template) {
  // Replace "(a—b)" or "(a-b)" with rolled integer or 1-decimal float
  return template.replace(/\((-?\d+(?:\.\d+)?)\s*[—–-]\s*(-?\d+(?:\.\d+)?)\)/g, (_, aStr, bStr) => {
    const a = parseFloat(aStr);
    const b = parseFloat(bStr);
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    if (aStr.includes('.') || bStr.includes('.')) {
      const val = lo + Math.random() * (hi - lo);
      return val.toFixed(1);
    }
    return String(randInt(Math.round(lo), Math.round(hi)));
  });
}

function pickWeighted(list) {
  let total = 0;
  for (const m of list) total += (m.weight || 1);
  if (total <= 0) return null;
  let r = Math.random() * total;
  for (const m of list) {
    r -= (m.weight || 1);
    if (r <= 0) return m;
  }
  return list[list.length - 1];
}

function genRareName() {
  return RARE_PREFIXES[randInt(0, RARE_PREFIXES.length - 1)] + RARE_SUFFIXES[randInt(0, RARE_SUFFIXES.length - 1)];
}

function getMaxSlots(rarity, craftType) {
  if (rarity === 'normal') return { prefix: 0, suffix: 0 };
  if (rarity === 'magic') return { prefix: 1, suffix: 1 };
  // Rare: Jewels have 2+2 (total 4), others 3+3 (total 6)
  if (craftType === 'jewel') return { prefix: 2, suffix: 2 };
  return { prefix: 3, suffix: 3 };
}

function cloneItem(it) {
  return JSON.parse(JSON.stringify(it));
}

function pushUndo() {
  state.history.push({
    item: cloneItem(state.item),
    spent: { ...state.spent },
  });
  if (state.history.length > 40) state.history.shift();
  document.getElementById('btnUndo').disabled = false;
}

function addSpent(name, count = 1) {
  state.spent[name] = (state.spent[name] || 0) + count;
}

function addLog(msg, cls = '') {
  const now = new Date().toLocaleTimeString('zh-Hant', { hour12: false });
  state.logs.unshift({ msg: `[${now}] ${msg}`, cls });
  if (state.logs.length > 60) state.logs.pop();
}

function consumeOmen(id) {
  if (state.activeOmens.has(id)) {
    state.activeOmens.delete(id);
    const o = OMENS.find(x => x.id === id);
    if (o) addSpent(o.name, 1);
    return true;
  }
  return false;
}

// ---------------- Mod Pool Filtering ----------------
function getCurrentCatData() {
  return state.categoryData[state.currentCatId];
}

function getCurrentBase() {
  const data = getCurrentCatData();
  return data.items[state.currentBaseIndex] || data.items[0];
}

function getItemModFamilies() {
  return new Set(state.item.mods.map(m => m.family).filter(Boolean));
}

function getItemTagSet() {
  const s = new Set();
  for (const m of state.item.mods) {
    for (const t of (m.tags || [])) s.add(t.id);
  }
  return s;
}

function getAvailableMods({ gen = null, minModLevel = 1, requireTags = null, pool = 'normal' } = {}) {
  const data = getCurrentCatData();
  const maxSlots = getMaxSlots(state.item.rarity, data.craftType);
  const existingFamilies = getItemModFamilies();

  const pCount = state.item.mods.filter(m => m.gen === '1').length;
  const sCount = state.item.mods.filter(m => m.gen === '2').length;

  let list = data.mods[pool] || [];
  let filtered = list.filter(m => {
    if (m.level > state.ilvl) return false;
    if (m.level < minModLevel) return false;
    if (gen && m.gen !== gen) return false;
    if (!gen) {
      if (m.gen === '1' && pCount >= maxSlots.prefix) return false;
      if (m.gen === '2' && sCount >= maxSlots.suffix) return false;
    } else {
      if (gen === '1' && pCount >= maxSlots.prefix) return false;
      if (gen === '2' && sCount >= maxSlots.suffix) return false;
    }
    if (m.family && existingFamilies.has(m.family)) return false;
    return true;
  });

  if (requireTags && requireTags.size > 0) {
    const tagMatched = filtered.filter(m => (m.tags || []).some(t => requireTags.has(t.id)));
    if (tagMatched.length > 0) filtered = tagMatched;
  }

  return filtered;
}

function makeModInstance(modDef, extra = {}) {
  return {
    uid: Math.random().toString(36).slice(2, 9),
    name: modDef.name,
    gen: modDef.gen,
    level: modDef.level,
    tier: modDef.tier || 1,
    maxTier: modDef.maxTier || 1,
    family: modDef.family,
    template: modDef.text,
    text: rollModText(modDef.text),
    tags: modDef.tags || [],
    fractured: !!extra.fractured,
    desecrated: !!extra.desecrated,
    bloodmark: !!extra.bloodmark,
    pool: modDef.pool,
  };
}

// ---------------- Init Item ----------------
function createBlankItem() {
  const base = getCurrentBase();
  state.item = {
    rarity: 'normal',
    rareName: '',
    corrupted: false,
    implicits: (base.implicits || []).map(imp => ({
      template: imp,
      text: rollModText(imp),
      corrupted: false,
    })),
    mods: [],
  };
}

// ---------------- Crafting Actions ----------------
function applyOrb(orbId) {
  if (orbId === 'scour') {
    pushUndo();
    createBlankItem();
    addLog('已重置为普通白装。');
    renderAll();
    return;
  }

  if (state.item.corrupted) {
    addLog('物品已污染，无法使用该通货。', 'warn');
    renderAll();
    return;
  }

  const data = getCurrentCatData();
  const item = state.item;

  // Transmute
  if (orbId === 'transmute' || orbId === 'greater_transmute' || orbId === 'perfect_transmute') {
    if (item.rarity !== 'normal') return addLog('只能对普通物品使用蜕变石。', 'warn');
    const minLvl = orbId === 'greater_transmute' ? 44 : orbId === 'perfect_transmute' ? 70 : 1;
    pushUndo();
    item.rarity = 'magic';
    const pool = getAvailableMods({ minModLevel: minLvl });
    const picked = pickWeighted(pool);
    if (picked) item.mods.push(makeModInstance(picked));
    const nm = ORBS.find(o => o.id === orbId).name;
    addSpent(nm);
    addLog(`使用 ${nm} → 升级为魔法物品${picked ? `，获得“${picked.name}”` : ''}。`, 'good');
    renderAll();
    return;
  }

  // Augment
  if (orbId === 'augment' || orbId === 'greater_augment' || orbId === 'perfect_augment') {
    if (item.rarity !== 'magic') return addLog('只能对魔法物品使用增幅石。', 'warn');
    const minLvl = orbId === 'greater_augment' ? 44 : orbId === 'perfect_augment' ? 70 : 1;
    const pool = getAvailableMods({ minModLevel: minLvl });
    if (pool.length === 0) return addLog('魔法词缀已满或无符合条件词缀。', 'warn');
    pushUndo();
    const picked = pickWeighted(pool);
    item.mods.push(makeModInstance(picked));
    const nm = ORBS.find(o => o.id === orbId).name;
    addSpent(nm);
    addLog(`使用 ${nm} → 获得“${picked.name}”(${picked.gen === '1' ? '前' : '后'} T${picked.tier})。`, 'good');
    renderAll();
    return;
  }

  // Alchemy
  if (orbId === 'alch') {
    if (item.rarity !== 'normal') return addLog('只能对普通物品使用点金石。', 'warn');
    pushUndo();
    item.rarity = 'rare';
    item.rareName = genRareName();
    const sinistral = consumeOmen('sinistral_alch');
    const dextral = !sinistral && consumeOmen('dextral_alch');
    const maxS = getMaxSlots('rare', data.craftType);
    const totalAdd = Math.min(4, maxS.prefix + maxS.suffix);
    if (sinistral) {
      for (let i = 0; i < maxS.prefix; i++) {
        const m = pickWeighted(getAvailableMods({ gen: '1' }));
        if (m) item.mods.push(makeModInstance(m));
      }
      for (let i = item.mods.length; i < totalAdd; i++) {
        const m = pickWeighted(getAvailableMods());
        if (m) item.mods.push(makeModInstance(m));
      }
    } else if (dextral) {
      for (let i = 0; i < maxS.suffix; i++) {
        const m = pickWeighted(getAvailableMods({ gen: '2' }));
        if (m) item.mods.push(makeModInstance(m));
      }
      for (let i = item.mods.length; i < totalAdd; i++) {
        const m = pickWeighted(getAvailableMods());
        if (m) item.mods.push(makeModInstance(m));
      }
    } else {
      for (let i = 0; i < totalAdd; i++) {
        const m = pickWeighted(getAvailableMods());
        if (m) item.mods.push(makeModInstance(m));
      }
    }
    addSpent('点金石');
    addLog(`使用 点金石 → 升级为稀有物品“${item.rareName}”（${item.mods.length} 词缀）。`, 'good');
    renderAll();
    return;
  }

  // Regal
  if (orbId === 'regal' || orbId === 'greater_regal' || orbId === 'perfect_regal') {
    if (item.rarity !== 'magic') return addLog('只能对魔法物品使用富豪石。', 'warn');
    const minLvl = orbId === 'greater_regal' ? 35 : orbId === 'perfect_regal' ? 50 : 1;
    pushUndo();
    item.rarity = 'rare';
    item.rareName = genRareName();
    let gen = null;
    if (consumeOmen('sinistral_coron')) gen = '1';
    else if (consumeOmen('dextral_coron')) gen = '2';
    const reqTags = consumeOmen('homo_coron') ? getItemTagSet() : null;
    const pool = getAvailableMods({ gen, minModLevel: minLvl, requireTags: reqTags });
    const picked = pickWeighted(pool);
    if (picked) item.mods.push(makeModInstance(picked));
    const nm = ORBS.find(o => o.id === orbId).name;
    addSpent(nm);
    addLog(`使用 ${nm} → 升级稀有${picked ? `，新增“${picked.name}”(T${picked.tier})` : ''}。`, 'good');
    renderAll();
    return;
  }

  // Exalted
  if (orbId === 'exalt' || orbId === 'greater_exalt' || orbId === 'perfect_exalt') {
    if (item.rarity !== 'rare') return addLog('只能对稀有物品使用崇高石。', 'warn');
    const minLvl = orbId === 'greater_exalt' ? 35 : orbId === 'perfect_exalt' ? 50 : 1;
    let gen = null;
    if (state.activeOmens.has('sinistral_exalt')) gen = '1';
    else if (state.activeOmens.has('dextral_exalt')) gen = '2';
    const testPool = getAvailableMods({ gen, minModLevel: minLvl });
    if (testPool.length === 0) return addLog('没有可新增的空位或符合条件的词缀。', 'warn');

    pushUndo();
    if (gen === '1') consumeOmen('sinistral_exalt');
    else if (gen === '2') consumeOmen('dextral_exalt');
    const cnt = consumeOmen('greater_exalt') ? 2 : 1;
    const reqTags = consumeOmen('homo_exalt') ? getItemTagSet() : null;

    const added = [];
    for (let i = 0; i < cnt; i++) {
      const pool = getAvailableMods({ gen, minModLevel: minLvl, requireTags: reqTags });
      const picked = pickWeighted(pool);
      if (picked) {
        item.mods.push(makeModInstance(picked));
        added.push(`${picked.name}(T${picked.tier})`);
      }
    }
    const nm = ORBS.find(o => o.id === orbId).name;
    addSpent(nm);
    addLog(`使用 ${nm} → 新增 ${added.join('、') || '无'}。`, 'good');
    renderAll();
    return;
  }

  // Annulment
  if (orbId === 'annul') {
    if (item.rarity === 'normal') return addLog('普通物品没有词缀可移除。', 'warn');
    let candidates = item.mods.filter(m => !m.fractured);
    const omenLight = state.activeOmens.has('omen_light');
    const sinAnnul = state.activeOmens.has('sinistral_annul');
    const dexAnnul = state.activeOmens.has('dextral_annul');
    if (omenLight) candidates = candidates.filter(m => m.desecrated);
    else if (sinAnnul) candidates = candidates.filter(m => m.gen === '1');
    else if (dexAnnul) candidates = candidates.filter(m => m.gen === '2');

    if (candidates.length === 0) return addLog('没有符合预兆条件（或非破裂）的词缀可移除。', 'warn');

    pushUndo();
    if (omenLight) consumeOmen('omen_light');
    else if (sinAnnul) consumeOmen('sinistral_annul');
    else if (dexAnnul) consumeOmen('dextral_annul');
    const cnt = consumeOmen('greater_annul') ? Math.min(2, candidates.length) : 1;

    const removedNames = [];
    for (let i = 0; i < cnt; i++) {
      const idxInCand = randInt(0, candidates.length - 1);
      const target = candidates.splice(idxInCand, 1)[0];
      const realIdx = item.mods.findIndex(m => m.uid === target.uid);
      if (realIdx >= 0) {
        removedNames.push(target.name || target.text);
        item.mods.splice(realIdx, 1);
      }
    }
    addSpent('无效石');
    addLog(`使用 无效石 → 移除“${removedNames.join('、')}”。`, 'warn');
    renderAll();
    return;
  }

  // Chaos (PoE2: removes 1 mod, adds 1 mod on Rare)
  if (orbId === 'chaos' || orbId === 'greater_chaos' || orbId === 'perfect_chaos') {
    if (item.rarity !== 'rare') return addLog('在 PoE2 中混沌石只能对稀有物品使用（移除 1 词并新增 1 词）。', 'warn');
    const minLvl = orbId === 'greater_chaos' ? 35 : orbId === 'perfect_chaos' ? 50 : 1;
    let removable = item.mods.filter(m => !m.fractured);
    const whittling = state.activeOmens.has('whittling');
    const sinEra = state.activeOmens.has('sinistral_erasure');
    const dexEra = state.activeOmens.has('dextral_erasure');
    if (sinEra) removable = removable.filter(m => m.gen === '1');
    else if (dexEra) removable = removable.filter(m => m.gen === '2');

    if (removable.length === 0) return addLog('没有可移除的词缀。', 'warn');

    pushUndo();
    if (whittling) {
      consumeOmen('whittling');
      removable.sort((a, b) => a.level - b.level);
      var victim = removable[0];
    } else {
      if (sinEra) consumeOmen('sinistral_erasure');
      else if (dexEra) consumeOmen('dextral_erasure');
      var victim = removable[randInt(0, removable.length - 1)];
    }

    const vIdx = item.mods.findIndex(m => m.uid === victim.uid);
    item.mods.splice(vIdx, 1);

    const pool = getAvailableMods({ minModLevel: minLvl });
    const picked = pickWeighted(pool);
    if (picked) item.mods.push(makeModInstance(picked));

    const nm = ORBS.find(o => o.id === orbId).name;
    addSpent(nm);
    addLog(`使用 ${nm} → 移除“${victim.name}”(Lv${victim.level})，新增“${picked ? picked.name : '无'}”${picked ? `(T${picked.tier})` : ''}。`, 'good');
    renderAll();
    return;
  }

  // Divine
  if (orbId === 'divine') {
    if (item.mods.length === 0 && item.implicits.length === 0) return addLog('没有可重骰数值的词缀。', 'warn');
    pushUndo();
    item.implicits.forEach(imp => { imp.text = rollModText(imp.template); });
    item.mods.forEach(m => { m.text = rollModText(m.template); });
    addSpent('神圣石');
    addLog('使用 神圣石 → 已重骰所有词缀数值区间。', 'good');
    renderAll();
    return;
  }

  // Fracturing Orb
  if (orbId === 'fracture') {
    if (item.rarity !== 'rare' || item.mods.length < 4) return addLog('破裂石需要至少拥有 4 条词缀的稀有物品。', 'warn');
    if (item.mods.some(m => m.fractured)) return addLog('该物品已经有破裂词缀。', 'warn');
    pushUndo();
    const candidates = item.mods;
    const picked = candidates[randInt(0, candidates.length - 1)];
    picked.fractured = true;
    addSpent('破裂石');
    addLog(`使用 破裂石 → 成功锁定破裂词缀“${picked.text}”！`, 'good');
    renderAll();
    return;
  }

  // Vaal Orb
  if (orbId === 'vaal') {
    pushUndo();
    const mustChange = consumeOmen('omen_corruption');
    item.corrupted = true;
    const outcomes = mustChange ? [0, 1, 2] : [0, 1, 2, 3];
    const roll = outcomes[randInt(0, outcomes.length - 1)];
    if (roll === 0 && data.mods.corrupted.length > 0) {
      const impDef = data.mods.corrupted[randInt(0, data.mods.corrupted.length - 1)];
      item.implicits.push({ template: impDef.text, text: rollModText(impDef.text), corrupted: true });
      addLog(`使用 瓦尔宝珠 → 新增腐化附魔“${item.implicits[item.implicits.length - 1].text}”！`, 'good');
    } else if (roll === 1 && item.rarity === 'rare') {
      // Reroll / 4-6 mods
      item.mods = item.mods.filter(m => m.fractured);
      const maxS = getMaxSlots('rare', data.craftType);
      const target = Math.min(maxS.prefix + maxS.suffix, randInt(4, 6));
      while (item.mods.length < target) {
        const m = pickWeighted(getAvailableMods());
        if (!m) break;
        item.mods.push(makeModInstance(m));
      }
      addLog('使用 瓦尔宝珠 → 装备词缀发生剧烈重铸并已污染！', 'warn');
    } else if (roll === 2) {
      // +Quality or add socket/mod
      state.quality = Math.min(30, state.quality + randInt(1, 5));
      document.getElementById('qualityInput').value = state.quality;
      addLog(`使用 瓦尔宝珠 → 品质变动为 ${state.quality}% 并已污染。`, 'good');
    } else {
      addLog('使用 瓦尔宝珠 → 物品已污染（无词缀变化）。');
    }
    addSpent('瓦尔宝珠');
    renderAll();
  }
}

// ---------------- Essence Crafting ----------------
function applyEssence(essName, isPerfect) {
  if (state.item.corrupted) return addLog('物品已污染，无法使用精髓。', 'warn');
  const data = getCurrentCatData();
  const pool = isPerfect ? data.mods.perfect_essence : data.mods.essence;
  const modDef = pool.find(m => m.name === essName);
  if (!modDef) return addLog(`此物品类型无法套用“${essName}”。`, 'warn');

  const item = state.item;
  if (!isPerfect) {
    // Magic -> Rare + 1 guaranteed essence mod
    if (item.rarity !== 'magic') return addLog('低阶/一般/高阶精髓只能对“魔法”物品使用（升级为稀有并新增该精髓词缀）。', 'warn');
    const maxS = getMaxSlots('rare', data.craftType);
    const pCnt = item.mods.filter(m => m.gen === '1').length;
    const sCnt = item.mods.filter(m => m.gen === '2').length;
    if (modDef.gen === '1' && pCnt >= maxS.prefix) return addLog('前缀已满，无法加入此精髓词缀。', 'warn');
    if (modDef.gen === '2' && sCnt >= maxS.suffix) return addLog('后缀已满，无法加入此精髓词缀。', 'warn');
    if (modDef.family && getItemModFamilies().has(modDef.family)) return addLog('物品上已存在同词缀群组，无法重复套用。', 'warn');

    pushUndo();
    item.rarity = 'rare';
    item.rareName = genRareName();
    item.mods.push(makeModInstance(modDef));
    addSpent(essName);
    addLog(`使用 ${essName} → 升级稀有并获得“${item.mods[item.mods.length - 1].text}”。`, 'good');
    renderAll();
  } else {
    // Perfect / Corrupted Essence: Rare -> removes 1 random (or prefix/suffix with omen), adds essence mod
    if (item.rarity !== 'rare') return addLog('完美/腐化精髓只能对“稀有”物品使用（移除 1 词并赋予特定词缀）。', 'warn');
    let removable = item.mods.filter(m => !m.fractured);
    const sinC = state.activeOmens.has('sinistral_cryst');
    const dexC = state.activeOmens.has('dextral_cryst');
    if (sinC) removable = removable.filter(m => m.gen === '1');
    else if (dexC) removable = removable.filter(m => m.gen === '2');
    if (removable.length === 0) return addLog('没有符合条件的可移除词缀。', 'warn');

    pushUndo();
    if (sinC) consumeOmen('sinistral_cryst');
    else if (dexC) consumeOmen('dextral_cryst');

    const victim = removable[randInt(0, removable.length - 1)];
    const vIdx = item.mods.findIndex(m => m.uid === victim.uid);
    item.mods.splice(vIdx, 1);

    const maxS = getMaxSlots('rare', data.craftType);
    const pCnt = item.mods.filter(m => m.gen === '1').length;
    const sCnt = item.mods.filter(m => m.gen === '2').length;
    const famOk = !modDef.family || !getItemModFamilies().has(modDef.family);
    const slotOk = (modDef.gen === '1' && pCnt < maxS.prefix) || (modDef.gen === '2' && sCnt < maxS.suffix);
    if (!famOk || !slotOk) {
      // Undo removal if target slot still blocked
      state.history.pop();
      item.mods.splice(vIdx, 0, victim);
      return addLog('目标前后缀已满或已有同群组词缀（建议搭配左/右旋结晶之兆）。', 'warn');
    }

    const inst = makeModInstance(modDef);
    item.mods.push(inst);
    addSpent(essName);
    addLog(`使用 ${essName} → 移除“${victim.name}”，赋予“${inst.text}”！`, 'good');
    renderAll();
  }
}

// ---------------- Abyss Desecration (3-choose-1 unveil) ----------------
function buildDesecrateChoices(sideGen, lichTag) {
  const data = getCurrentCatData();
  const maxS = getMaxSlots('rare', data.craftType);
  const existingFams = getItemModFamilies();
  const pCnt = state.item.mods.filter(m => m.gen === '1').length;
  const sCnt = state.item.mods.filter(m => m.gen === '2').length;

  let pool = (data.mods.desecrated || []).filter(m => {
    if (m.level > state.ilvl) return false;
    if (sideGen && m.gen !== sideGen) return false;
    if (m.gen === '1' && pCnt >= maxS.prefix) return false;
    if (m.gen === '2' && sCnt >= maxS.suffix) return false;
    if (m.family && existingFams.has(m.family)) return false;
    return true;
  });

  if (lichTag) {
    const lichMatched = pool.filter(m => (m.fossil || []).includes(lichTag) || (m.tags || []).some(t => t.id === lichTag));
    if (lichMatched.length > 0) pool = lichMatched;
  }

  // Fallback to normal pool if desecrated pool has fewer than 3
  const copy = [...pool];
  const choices = [];
  while (choices.length < 3 && copy.length > 0) {
    const idx = randInt(0, copy.length - 1);
    choices.push(copy.splice(idx, 1)[0]);
  }
  return choices;
}

function startDesecrate() {
  if (state.item.corrupted) { addLog('物品已污染，无法亵渎。', 'warn'); renderStatsAndLog(); return; }
  if (state.item.rarity !== 'rare') { addLog('深渊亵渎仅适用于稀有物品。', 'warn'); renderStatsAndLog(); return; }

  let sideGen = null;
  if (state.activeOmens.has('sinistral_necro')) sideGen = '1';
  else if (state.activeOmens.has('dextral_necro')) sideGen = '2';

  let lichTag = null;
  if (state.activeOmens.has('sovereign')) lichTag = 'ulaman_mod';
  else if (state.activeOmens.has('liege')) lichTag = 'amanamu_mod';
  else if (state.activeOmens.has('blackblooded')) lichTag = 'kurgal_mod';

  const choices = buildDesecrateChoices(sideGen, lichTag);
  if (choices.length === 0) { addLog('此装备没有可用于深渊亵渎的空余词缀或深渊词池为空。', 'warn'); renderStatsAndLog(); return; }

  if (sideGen === '1') consumeOmen('sinistral_necro');
  else if (sideGen === '2') consumeOmen('dextral_necro');
  if (lichTag === 'ulaman_mod') consumeOmen('sovereign');
  else if (lichTag === 'amanamu_mod') consumeOmen('liege');
  else if (lichTag === 'kurgal_mod') consumeOmen('blackblooded');

  addSpent('深渊骨骸');
  state.pendingUnveil = { choices, sideGen, lichTag };
  showUnveilModal();
}

function showUnveilModal() {
  const modal = document.getElementById('unveilModal');
  const box = document.getElementById('unveilChoices');
  const badge = document.getElementById('unveilTypeBadge');
  const btnReroll = document.getElementById('btnUnveilReroll');
  const { choices, sideGen, lichTag } = state.pendingUnveil;

  badge.textContent = sideGen === '1' ? '限定前缀' : sideGen === '2' ? '限定后缀' : '前后缀皆可';
  box.innerHTML = '';
  choices.forEach((m, idx) => {
    const btn = document.createElement('button');
    btn.className = 'unveil-btn';
    const preview = rollModText(m.text);
    btn.innerHTML = `<div><strong>[${m.gen === '1' ? '前缀' : '后缀'}] ${m.name}</strong> <span class="muted">(ilvl ${m.level})</span></div><div style="margin-top:4px;font-size:13px;">${preview}</div>`;
    btn.onclick = () => {
      pushUndo();
      const inst = makeModInstance(m, { desecrated: true });
      inst.text = preview;
      state.item.mods.push(inst);
      state.pendingUnveil = null;
      modal.classList.add('hidden');
      addLog(`☠ 深渊揭露成功 → 获得“${inst.text}”。`, 'good');
      renderAll();
    };
    box.appendChild(btn);
  });

  if (state.activeOmens.has('abyss_echoes')) {
    btnReroll.classList.remove('hidden');
    btnReroll.onclick = () => {
      consumeOmen('abyss_echoes');
      state.pendingUnveil.choices = buildDesecrateChoices(sideGen, lichTag);
      showUnveilModal();
      renderOmens();
    };
  } else {
    btnReroll.classList.add('hidden');
  }
  modal.classList.remove('hidden');
}

// ---------------- 1.0 Bloodmark (Conquerors Bloodvials) ----------------
function applyBloodmark(targetUid, bmMod) {
  if (state.item.corrupted) return addLog('物品已污染。', 'warn');
  const idx = state.item.mods.findIndex(m => m.uid === targetUid);
  if (idx < 0) return;
  if (state.item.mods[idx].fractured) return addLog('破裂词缀无法被血瓶替换。', 'warn');
  pushUndo();
  const old = state.item.mods[idx];
  const inst = makeModInstance(bmMod, { bloodmark: true });
  state.item.mods.splice(idx, 1, inst);
  addSpent('鲜血瓶 (Bloodvial)');
  addLog(`🩸 鲜血标记：将后缀“${old.name}”替换为“${inst.text}”。`, 'good');
  renderAll();
}

// ---------------- Auto Crafting ----------------
function checkTargetsMatched() {
  if (state.targetMods.length === 0) return false;
  return state.targetMods.every(tgt => {
    return state.item.mods.some(m => m.family === tgt.family && m.level >= tgt.minLevel && (!tgt.gen || m.gen === tgt.gen));
  });
}

function runAutoCraft() {
  if (state.targetMods.length === 0) {
    return showAutoResult('请先从右侧词缀库点击“+ 目标”加入至少 1 条目标词缀。', false);
  }
  const method = document.getElementById('autoMethod').value;
  const maxTries = Math.max(10, Math.min(10000, parseInt(document.getElementById('autoMaxTries').value, 10) || 1000));
  const data = getCurrentCatData();

  pushUndo();
  let tries = 0;
  let matched = false;

  if (method === 'chaos' || method === 'greater_chaos' || method === 'perfect_chaos') {
    if (state.item.rarity !== 'rare' || state.item.mods.length === 0) {
      // Auto upgrade to rare 4-mod first
      createBlankItem();
      state.item.rarity = 'rare';
      state.item.rareName = genRareName();
      for (let i = 0; i < 4; i++) {
        const m = pickWeighted(getAvailableMods());
        if (m) state.item.mods.push(makeModInstance(m));
      }
    }
    const minLvl = method === 'greater_chaos' ? 35 : method === 'perfect_chaos' ? 50 : 1;
    const orbLabel = method === 'greater_chaos' ? '高阶混沌石' : method === 'perfect_chaos' ? '完美混沌石' : '混沌石';
    for (tries = 1; tries <= maxTries; tries++) {
      if (checkTargetsMatched()) { matched = true; break; }
      const removable = state.item.mods.filter(m => !m.fractured);
      if (removable.length === 0) break;
      const victim = removable[randInt(0, removable.length - 1)];
      state.item.mods.splice(state.item.mods.findIndex(m => m.uid === victim.uid), 1);
      const picked = pickWeighted(getAvailableMods({ minModLevel: minLvl }));
      if (picked) state.item.mods.push(makeModInstance(picked));
      addSpent(orbLabel);
    }
    if (!matched && checkTargetsMatched()) matched = true;
  } else if (method === 'transmute_aug') {
    for (tries = 1; tries <= maxTries; tries++) {
      createBlankItem();
      state.item.rarity = 'magic';
      const m1 = pickWeighted(getAvailableMods());
      if (m1) state.item.mods.push(makeModInstance(m1));
      addSpent('蜕变石');
      if (checkTargetsMatched()) { matched = true; break; }
      const m2 = pickWeighted(getAvailableMods());
      if (m2) {
        state.item.mods.push(makeModInstance(m2));
        addSpent('增幅石');
      }
      if (checkTargetsMatched()) { matched = true; break; }
    }
  } else if (method === 'alch_reset') {
    const maxS = getMaxSlots('rare', data.craftType);
    const total = Math.min(4, maxS.prefix + maxS.suffix);
    for (tries = 1; tries <= maxTries; tries++) {
      createBlankItem();
      state.item.rarity = 'rare';
      state.item.rareName = genRareName();
      for (let i = 0; i < total; i++) {
        const m = pickWeighted(getAvailableMods());
        if (m) state.item.mods.push(makeModInstance(m));
      }
      addSpent('点金石');
      if (checkTargetsMatched()) { matched = true; break; }
    }
  } else if (method === 'exalt_loop') {
    const maxS = getMaxSlots('rare', data.craftType);
    const maxTotal = maxS.prefix + maxS.suffix;
    for (tries = 1; tries <= maxTries; tries++) {
      createBlankItem();
      state.item.rarity = 'rare';
      state.item.rareName = genRareName();
      for (let i = 0; i < Math.min(4, maxTotal); i++) {
        const m = pickWeighted(getAvailableMods());
        if (m) state.item.mods.push(makeModInstance(m));
      }
      addSpent('点金石');
      while (state.item.mods.length < maxTotal && !checkTargetsMatched()) {
        const m = pickWeighted(getAvailableMods());
        if (!m) break;
        state.item.mods.push(makeModInstance(m));
        addSpent('崇高石');
      }
      if (checkTargetsMatched()) { matched = true; break; }
    }
  }

  if (matched) {
    showAutoResult(`✅ 成功命中所有目标词缀！共尝试 <strong>${tries}</strong> 次，结果已显示在中间装备卡上。`, true);
    addLog(`自动连点成功（${tries} 次）命中目标词缀！`, 'good');
  } else {
    showAutoResult(`⚠️ 已达上限 ${maxTries} 次，暂未同时命中全部目标（可再次点击继续洗装或放宽 T 阶级）。`, false);
    addLog(`自动连点 ${maxTries} 次未命中全部目标。`, 'warn');
  }
  renderAll();
}

function showAutoResult(htmlMsg, ok) {
  const el = document.getElementById('autoResult');
  el.innerHTML = htmlMsg;
  el.style.borderLeft = `3px solid ${ok ? '#4ade80' : '#f87171'}`;
  el.classList.add('show');
}

// ---------------- Rendering ----------------
function renderAll() {
  renderItemCard();
  renderAffixSlots();
  renderOrbs();
  renderOmens();
  renderEssences();
  renderBloodmarkPanel();
  renderModPool();
  renderStatsAndLog();
  renderTargetMods();
  if (typeof renderProfitValuation === 'function' && document.getElementById('profitValuation')) renderProfitValuation();
}

function renderItemCard() {
  const data = getCurrentCatData();
  const base = getCurrentBase();
  const item = state.item;

  const card = document.getElementById('itemCard');
  card.className = `poe-item rarity-${item.rarity}`;

  const nameEl = document.getElementById('itemName');
  const baseEl = document.getElementById('itemBase');
  if (item.rarity === 'rare') {
    nameEl.textContent = item.rareName || '荒野之魂';
    baseEl.textContent = base.name;
    baseEl.style.display = 'block';
  } else if (item.rarity === 'magic') {
    const pre = item.mods.find(m => m.gen === '1')?.name || '';
    const suf = item.mods.find(m => m.gen === '2')?.name || '';
    nameEl.textContent = `${pre}${base.name}${suf ? ' ' + suf : ''}`.trim();
    baseEl.style.display = 'none';
  } else {
    nameEl.textContent = base.name;
    baseEl.style.display = 'none';
  }

  document.getElementById('itemIcon').src = base.icon || '';

  const propsLines = [...(base.props || [])];
  if (state.quality > 0 && ['weapon', 'armour', 'flask'].includes(data.craftType)) {
    propsLines.unshift(`品质: +${state.quality}%`);
  }
  propsLines.push(`物品等级: ${state.ilvl}`);
  document.getElementById('itemProps').innerHTML = propsLines
    .map(p => `<div>${p.replace(/(: )(.+)$/, '$1<span class="val">$2</span>')}</div>`)
    .join('');

  document.getElementById('itemReqs').textContent = base.reqs || '';

  const impEl = document.getElementById('itemImplicits');
  if (item.implicits.length > 0) {
    impEl.style.display = 'block';
    impEl.innerHTML = item.implicits.map(imp => `<div class="${imp.corrupted ? 'corrupt-imp' : ''}">${imp.text}</div>`).join('');
  } else {
    impEl.style.display = 'none';
  }

  const expEl = document.getElementById('itemExplicits');
  if (item.mods.length > 0) {
    const ordered = [...item.mods].sort((a, b) => Number(a.gen) - Number(b.gen));
    expEl.innerHTML = ordered.map(m => {
      const cls = m.fractured ? 'is-fractured' : m.desecrated ? 'is-desecrated' : m.bloodmark ? 'is-bloodmark' : '';
      return `<div class="mod-line ${cls}">${m.text}</div>`;
    }).join('');
  } else {
    expEl.innerHTML = `<div class="mod-line is-empty">（尚无外显词缀 — 请点击左侧通货开始做装）</div>`;
  }

  const flags = [];
  if (item.mods.some(m => m.fractured)) flags.push('<span class="flag-fractured">◆ 破裂物品</span>');
  if (item.mods.some(m => m.desecrated)) flags.push('<span class="flag-desecrated">☠ 含亵渎词缀</span>');
  if (item.corrupted) flags.push('<span class="flag-corrupted">已污染</span>');
  document.getElementById('itemFlags').innerHTML = flags.join('');
}

function renderAffixSlots() {
  const data = getCurrentCatData();
  const maxS = getMaxSlots(state.item.rarity, data.craftType);
  const prefixes = state.item.mods.filter(m => m.gen === '1');
  const suffixes = state.item.mods.filter(m => m.gen === '2');

  document.getElementById('prefixCount').textContent = prefixes.length;
  document.getElementById('prefixMax').textContent = state.item.rarity === 'normal' ? 0 : maxS.prefix;
  document.getElementById('suffixCount').textContent = suffixes.length;
  document.getElementById('suffixMax').textContent = state.item.rarity === 'normal' ? 0 : maxS.suffix;

  const renderSide = (elId, mods, maxCnt) => {
    const el = document.getElementById(elId);
    el.innerHTML = '';
    for (let i = 0; i < Math.max(maxCnt, mods.length); i++) {
      const m = mods[i];
      const card = document.createElement('div');
      if (!m) {
        card.className = 'slot-card empty';
        card.textContent = '空余词缀槽';
      } else {
        card.className = 'slot-card';
        const badgeCls = m.desecrated || m.bloodmark ? 'special' : m.tier === 1 ? 't1' : m.tier === 2 ? 't2' : '';
        const tierLabel = m.desecrated ? '深渊' : m.bloodmark ? '鲜血' : m.pool === 'essence' || m.pool === 'perfect_essence' ? '精髓' : `T${m.tier}`;
        card.innerHTML = `
          <div class="slot-top">
            <span><span class="tier-badge ${badgeCls}">${tierLabel}</span> <strong>${m.name}</strong> <span class="muted">ilvl ${m.level}</span></span>
            <span class="slot-actions">
              <button data-act="frac" title="模拟破裂锁定">锁</button>
              <button data-act="del" title="移除此词缀">✕</button>
            </span>
          </div>
          <div style="color:${m.fractured ? '#e0b35a' : m.desecrated ? '#4ade80' : m.bloodmark ? '#f87171' : '#93c5fd'}">${m.text}</div>
        `;
        card.querySelector('[data-act="frac"]').onclick = () => {
          pushUndo();
          m.fractured = !m.fractured;
          renderAll();
        };
        card.querySelector('[data-act="del"]').onclick = () => {
          pushUndo();
          const idx = state.item.mods.findIndex(x => x.uid === m.uid);
          if (idx >= 0) state.item.mods.splice(idx, 1);
          renderAll();
        };
      }
      el.appendChild(card);
    }
  };

  renderSide('prefixSlots', prefixes, state.item.rarity === 'normal' ? 1 : maxS.prefix);
  renderSide('suffixSlots', suffixes, state.item.rarity === 'normal' ? 1 : maxS.suffix);
}

function renderOrbs() {
  const grid = document.getElementById('orbGrid');
  grid.innerHTML = '';
  const r = state.item.rarity;
  const cor = state.item.corrupted;
  for (const orb of ORBS) {
    const btn = document.createElement('button');
    btn.className = 'orb-btn';
    let disabled = false;
    if (orb.id !== 'scour' && cor) disabled = true;
    else if (['transmute', 'greater_transmute', 'perfect_transmute', 'alch'].includes(orb.id) && r !== 'normal') disabled = true;
    else if (['augment', 'greater_augment', 'perfect_augment', 'regal', 'greater_regal', 'perfect_regal'].includes(orb.id) && r !== 'magic') disabled = true;
    else if (['exalt', 'greater_exalt', 'perfect_exalt', 'chaos', 'greater_chaos', 'perfect_chaos'].includes(orb.id) && r !== 'rare') disabled = true;
    else if (orb.id === 'annul' && r === 'normal') disabled = true;
    else if (orb.id === 'fracture' && (r !== 'rare' || state.item.mods.length < 4)) disabled = true;

    btn.disabled = disabled;
    btn.innerHTML = `<img src="${orb.icon}" alt="" /><div class="orb-meta"><span class="orb-name">${orb.name}</span><span class="orb-sub">${orb.sub}</span></div>`;
    btn.onclick = () => applyOrb(orb.id);
    grid.appendChild(btn);
  }
}

function renderOmens() {
  const grid = document.getElementById('omenGrid');
  grid.innerHTML = '';
  for (const om of OMENS) {
    const btn = document.createElement('button');
    btn.className = `omen-btn ${state.activeOmens.has(om.id) ? 'active' : ''}`;
    btn.innerHTML = `<img src="${om.icon}" alt="" /><div><div style="font-weight:600;color:inherit">${om.name}</div><div style="font-size:10px;opacity:0.8">${om.desc}</div></div>`;
    btn.onclick = () => {
      if (state.activeOmens.has(om.id)) {
        state.activeOmens.delete(om.id);
      } else {
        // Mutually exclusive within same group
        for (const other of OMENS) {
          if (other.group === om.group) state.activeOmens.delete(other.id);
        }
        state.activeOmens.add(om.id);
      }
      renderOmens();
      renderEssences();
    };
    grid.appendChild(btn);
  }

  // Also sync abyss omen status in Special tab
  const abyssList = document.getElementById('abyssOmenList');
  const abyssActive = OMENS.filter(o => o.group.startsWith('abyss_') && state.activeOmens.has(o.id));
  abyssList.innerHTML = abyssActive.length
    ? abyssActive.map(o => `<span class="tag-perfect">${o.name}</span>`).join('')
    : '<span class="muted">目前未启用深渊预兆</span>';
}

function renderEssences() {
  const data = getCurrentCatData();
  const listEl = document.getElementById('essenceList');
  const q = state.essenceSearch.trim().toLowerCase();
  const tf = state.essenceTypeFilter;

  const essStatus = [];
  if (state.activeOmens.has('sinistral_cryst')) essStatus.push('左旋结晶之兆（移前缀）');
  if (state.activeOmens.has('dextral_cryst')) essStatus.push('右旋结晶之兆（移后缀）');
  document.getElementById('essenceOmenStatus').textContent = essStatus.join('、') || '无';

  const merged = [
    ...(data.mods.essence || []).map(m => ({ ...m, isPerf: false })),
    ...(data.mods.perfect_essence || []).map(m => ({ ...m, isPerf: true })),
  ].filter(m => {
    if (tf === 'normal' && m.isPerf) return false;
    if (tf === 'perfect' && !m.isPerf) return false;
    if (q && !m.name.toLowerCase().includes(q) && !m.text.toLowerCase().includes(q)) return false;
    return true;
  });

  if (merged.length === 0) {
    listEl.innerHTML = '<p class="muted" style="padding:10px;">此装备类别没有符合条件的精髓词缀。</p>';
    return;
  }

  listEl.innerHTML = '';
  for (const m of merged) {
    const btn = document.createElement('button');
    btn.className = 'essence-item';
    btn.disabled = state.item.corrupted || (m.isPerf ? state.item.rarity !== 'rare' : state.item.rarity !== 'magic');
    btn.innerHTML = `
      <img src="${m.icon || ''}" alt="" />
      <div class="essence-info">
        <div class="essence-title">
          <span>${m.name}</span>
          <span class="${m.isPerf ? 'tag-perfect' : 'tag-normal-ess'}">${m.isPerf ? '完美/腐化(稀)' : '精髓(魔→稀)'}</span>
          <span class="muted">${m.gen === '1' ? '前缀' : '后缀'}</span>
        </div>
        <div class="essence-mod">${m.text}</div>
      </div>
    `;
    btn.onclick = () => applyEssence(m.name, m.isPerf);
    listEl.appendChild(btn);
  }
}

function renderBloodmarkPanel() {
  const panel = document.getElementById('bloodmarkPanel');
  const data = getCurrentCatData();
  const bmMods = data.mods.bloodmark || [];
  if (bmMods.length === 0) {
    panel.innerHTML = '<p class="muted">此物品类别暂无 1.0 鲜血标记词缀。</p>';
    return;
  }
  const suffixes = state.item.mods.filter(m => m.gen === '2' && !m.fractured);
  if (state.item.rarity !== 'rare' || suffixes.length === 0) {
    panel.innerHTML = `<p class="muted">需为稀有装备且至少拥有 1 条非破裂后缀。此类别共有 ${bmMods.length} 种鲜血标记（如：${bmMods.slice(0, 2).map(x => x.text).join('；')}）。</p>`;
    return;
  }

  panel.innerHTML = '';
  for (const suf of suffixes) {
    const card = document.createElement('div');
    card.className = 'bloodmark-card';
    card.innerHTML = `<div class="bm-text">替换后缀：<strong>${suf.text}</strong></div><div class="bm-replace-row"></div>`;
    const row = card.querySelector('.bm-replace-row');
    bmMods.forEach(bm => {
      const b = document.createElement('button');
      b.className = 'btn-mini';
      b.textContent = bm.text.slice(0, 22) + (bm.text.length > 22 ? '…' : '');
      b.title = bm.text;
      b.onclick = () => applyBloodmark(suf.uid, bm);
      row.appendChild(b);
    });
    panel.appendChild(card);
  }
}

function renderModPool() {
  const data = getCurrentCatData();
  const poolKey = state.modPoolTab;
  const list = data.mods[poolKey] || [];
  const q = state.modSearch.trim().toLowerCase();

  // Compute total rollable weight for probability display (in normal pool)
  let totalWeight = 0;
  for (const m of (data.mods.normal || [])) {
    if (m.level <= state.ilvl) totalWeight += (m.weight || 0);
  }

  const filtered = list.filter(m => {
    if (state.genFilter !== 'all' && m.gen !== state.genFilter) return false;
    if (state.onlyRollable && m.level > state.ilvl) return false;
    if (q) {
      const tagStr = (m.tags || []).map(t => t.label).join(' ').toLowerCase();
      if (!m.text.toLowerCase().includes(q) && !m.name.toLowerCase().includes(q) && !tagStr.includes(q)) return false;
    }
    return true;
  });

  // Group by (gen, family)
  const groups = new Map();
  for (const m of filtered) {
    const key = `${m.gen}::${m.family || m.text}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(m);
  }

  document.getElementById('poolSummary').textContent = `${groups.size} 类 / ${filtered.length} 阶词缀`;

  const wrap = document.getElementById('modPoolList');
  wrap.innerHTML = '';

  if (groups.size === 0) {
    wrap.innerHTML = '<p class="muted" style="padding:12px;">没有符合搜寻条件的词缀。</p>';
    return;
  }

  for (const [, mods] of groups) {
    mods.sort((a, b) => b.level - a.level);
    const rep = mods[0];
    const famWeight = mods.filter(m => m.level <= state.ilvl).reduce((acc, m) => acc + (m.weight || 0), 0);
    const prob = (poolKey === 'normal' && totalWeight > 0 && famWeight > 0)
      ? ((famWeight / totalWeight) * 100).toFixed(2) + '%'
      : null;

    const card = document.createElement('div');
    card.className = 'family-card';

    const genBadge = rep.gen === '1'
      ? '<span class="badge-prefix">前缀</span>'
      : rep.gen === '2'
        ? '<span class="badge-suffix">后缀</span>'
        : '<span class="badge-special">附魔</span>';

    const tagsHtml = (rep.tags || []).map(t => `<span class="tag-chip">${t.label}</span>`).join('');

    card.innerHTML = `
      <div class="family-head">
        <div>
          <div class="family-title">${rep.text}</div>
          ${tagsHtml ? `<div class="family-tags">${tagsHtml}</div>` : ''}
        </div>
        <div class="family-meta">
          ${genBadge}
          ${prob ? `<span class="prob-pill" title="占当前 ilvl 常规词池权重比例">${prob}</span>` : ''}
          <span class="muted">${mods.length}阶</span>
        </div>
      </div>
      <div class="tier-rows"></div>
    `;

    const head = card.querySelector('.family-head');
    head.onclick = (e) => { if (e.target.closest('button')) return; card.classList.toggle('open'); };
    const quickAdd = document.createElement('button');
    quickAdd.className = 'btn-add-mod';
    quickAdd.textContent = '＋目标';
    quickAdd.title = '将此类别最高可骰 T 级加入自动做装目标';
    quickAdd.onclick = (e) => { e.stopPropagation(); addTargetMod(mods[0]); };
    head.querySelector('.family-meta').appendChild(quickAdd);

    const rowsEl = card.querySelector('.tier-rows');
    mods.forEach(m => {
      const locked = m.level > state.ilvl;
      const canDirectAdd = (m.gen === '1' || m.gen === '2');
      const row = document.createElement('div');
      row.className = `tier-row ${locked ? 'locked' : ''}`;
      const tierTxt = poolKey === 'normal' ? `T${m.tier}` : m.pool === 'desecrated' ? '深渊' : m.pool === 'bloodmark' ? '血瓶' : '-';
      row.innerHTML = `
        <span class="tier-badge ${m.tier === 1 ? 't1' : ''}">${tierTxt}</span>
        <span class="muted">Lv${m.level}</span>
        <span>${m.text} <small class="muted">(${m.name})</small></span>
        <span class="muted" style="text-align:right">权重 ${m.weight || '-'}</span>
        <span class="tier-actions">
          <button class="btn-add-mod" title="设为自动做装目标">+ 目标</button>
          ${canDirectAdd ? `<button class="btn-add-now" ${locked ? `disabled title="ilvl 不够：需要 Lv${m.level}，当前 ilvl ${state.ilvl}"` : 'title="直接把这个词缀加到当前装备（不消耗通货）"'}>＋装备</button>` : ''}
        </span>
      `;
      row.querySelector('.btn-add-mod').onclick = (e) => {
        e.stopPropagation();
        addTargetMod(m);
      };
      const addNowBtn = row.querySelector('.btn-add-now');
      if (addNowBtn) addNowBtn.onclick = (e) => { e.stopPropagation(); addModDirect(m); };
      rowsEl.appendChild(row);
    });

    wrap.appendChild(card);
  }
}

function addTargetMod(m) {
  if (state.targetMods.some(t => t.family === m.family && t.gen === m.gen)) {
    state.targetMods = state.targetMods.map(t => (t.family === m.family && t.gen === m.gen)
      ? { family: m.family, gen: m.gen, minLevel: m.level, tier: m.tier, text: m.text }
      : t);
  } else {
    state.targetMods.push({ family: m.family, gen: m.gen, minLevel: m.level, tier: m.tier, text: m.text });
  }
  renderTargetMods();
  // Switch hint in log
  addLog(`已加入自动做装目标：T${m.tier} ${m.text} (ilvl >= ${m.level})`);
  renderStatsAndLog();
}

// ---------------- 手动添加词条（从词缀库选一条，直接加到当前装备） ----------------
function canAddModDirect(m) {
  if (state.item.corrupted) return { ok: false, reason: '物品已污染，无法再添加词缀。' };
  if (m.level > state.ilvl) return { ok: false, reason: `该词缀需要 ilvl ≥ ${m.level}（当前 ilvl ${state.ilvl}），骰不出。` };
  if (state.item.rarity === 'normal') return { ok: false, reason: '白装没有词缀槽：先用蜕变石 / 点金石升成魔法 / 稀有。' };
  const data = getCurrentCatData();
  const maxS = getMaxSlots(state.item.rarity, data.craftType);
  const isPre = m.gen === '1';
  const cnt = state.item.mods.filter(x => x.gen === m.gen).length;
  const max = isPre ? maxS.prefix : maxS.suffix;
  if (cnt >= max) return { ok: false, reason: `${isPre ? '前缀' : '后缀'}已满（${cnt}/${max}）。` };
  if (m.family && state.item.mods.some(x => x.family === m.family)) {
    return { ok: false, reason: `词缀族「${m.family}」已在装备上（同族只能出现一次）。` };
  }
  return { ok: true };
}

function addModDirect(m) {
  const c = canAddModDirect(m);
  if (!c.ok) {
    addLog('✗ 无法添加词缀：' + c.reason, 'warn');
    renderStatsAndLog();
    return;
  }
  pushUndo();
  state.item.mods.push(makeModInstance(m));
  addLog(`✚ 手动添加词缀（不耗通货）：${m.gen === '1' ? '前缀' : '后缀'} T${m.tier} ${m.text}`, 'good');
  renderAll();
}

function renderTargetMods() {
  const el = document.getElementById('targetModList');
  if (state.targetMods.length === 0) {
    el.innerHTML = '<p class="muted">尚未选择目标词缀。</p>';
    return;
  }
  el.innerHTML = '';
  state.targetMods.forEach((t, idx) => {
    const div = document.createElement('div');
    div.className = 'target-item';
    div.innerHTML = `<span><strong>[${t.gen === '1' ? '前' : '后'} T${t.tier}+]</strong> ${t.text} <small class="muted">(Lv>=${t.minLevel})</small></span><button class="btn-mini">✕</button>`;
    div.querySelector('button').onclick = () => {
      state.targetMods.splice(idx, 1);
      renderTargetMods();
    };
    el.appendChild(div);
  });
}

function renderStatsAndLog() {
  const chips = document.getElementById('spentChips');
  const entries = Object.entries(state.spent).sort((a, b) => b[1] - a[1]);
  const totalCount = entries.reduce((acc, [, v]) => acc + v, 0);
  let totalChaos = 0;
  for (const [k, v] of entries) {
    totalChaos += (CURRENCY_COSTS_C[k] || 0) * v;
  }
  const divEq = (totalChaos / 32).toFixed(2);
  document.getElementById('costSummary').textContent = totalCount
    ? `(共 ${totalCount} 次 · 约 ${totalChaos.toFixed(1)} C / ${divEq} Div)`
    : '';
  chips.innerHTML = entries.length
    ? entries.map(([k, v]) => `<span class="spent-chip">${k} × <strong>${v}</strong></span>`).join('')
    : '<span class="muted">尚未消耗任何通货</span>';

  const logEl = document.getElementById('craftLog');
  logEl.innerHTML = state.logs.map(l => `<div class="log-entry ${l.cls}">${l.msg}</div>`).join('');
}

// ---------------- Data Loading & Bootstrap ----------------
async function loadCategory(catId) {
  state.currentCatId = catId;
  if (!state.categoryData[catId]) {
    const resp = await fetch(`data/${catId}.json`);
    state.categoryData[catId] = await resp.json();
  }
  const data = state.categoryData[catId];

  const baseSel = document.getElementById('baseSelect');
  baseSel.innerHTML = '';
  data.items.forEach((it, idx) => {
    const opt = document.createElement('option');
    opt.value = idx;
    opt.textContent = `${it.name}${it.dropLevel > 1 ? ` (Lv.${it.dropLevel})` : ''}`;
    baseSel.appendChild(opt);
  });
  // Pick a high-level endgame base by default
  let defaultIdx = 0;
  let maxLvl = -1;
  data.items.forEach((it, idx) => {
    if (it.dropLevel >= maxLvl) { maxLvl = it.dropLevel; defaultIdx = idx; }
  });
  state.currentBaseIndex = defaultIdx;
  baseSel.value = defaultIdx;
  state.targetMods = [];
  state.history = [];
  state.spent = {};
  state.logs = [];
  state.activeOmens = new Set();
  document.getElementById('btnUndo').disabled = true;
  const ar = document.getElementById('autoResult');
  if (ar) ar.classList.remove('show');
  createBlankItem();
  addLog('已切换类别：' + data.name);
  renderAll();
}

async function init() {
  const resp = await fetch('data/catalog.json');
  state.catalog = await resp.json();

  const catSel = document.getElementById('categorySelect');
  const groups = new Map();
  for (const c of state.catalog.categories) {
    if (!groups.has(c.group)) groups.set(c.group, []);
    groups.get(c.group).push(c);
  }
  for (const [grpName, cats] of groups) {
    const og = document.createElement('optgroup');
    og.label = grpName;
    for (const c of cats) {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.name} (${c.normalCount}词)`;
      og.appendChild(opt);
    }
    catSel.appendChild(og);
  }
  catSel.value = state.currentCatId;

  // Bind controls
  catSel.onchange = (e) => loadCategory(e.target.value);
  document.getElementById('baseSelect').onchange = (e) => {
    state.currentBaseIndex = parseInt(e.target.value, 10) || 0;
    createBlankItem();
    renderAll();
  };
  document.getElementById('ilvlInput').onchange = (e) => {
    state.ilvl = Math.max(1, Math.min(100, parseInt(e.target.value, 10) || 84));
    e.target.value = state.ilvl;
    renderAll();
  };
  document.getElementById('qualityInput').onchange = (e) => {
    state.quality = Math.max(0, Math.min(30, parseInt(e.target.value, 10) || 0));
    e.target.value = state.quality;
    renderItemCard();
  };

  document.getElementById('btnReset').onclick = () => {
    pushUndo();
    createBlankItem();
    addLog('已重置为普通白装。');
    renderAll();
  };
  document.getElementById('btnUndo').onclick = () => {
    const prev = state.history.pop();
    if (!prev) return;
    state.item = prev.item;
    state.spent = prev.spent;
    document.getElementById('btnUndo').disabled = state.history.length === 0;
    addLog('已复原上一步操作。');
    renderAll();
  };
  document.getElementById('btnClearHistory').onclick = () => {
    state.spent = {};
    state.logs = [];
    renderStatsAndLog();
  };

  // Left Tabs
  document.querySelectorAll('#craftTabs .tab').forEach(tab => {
    tab.onclick = () => {
      document.querySelectorAll('#craftTabs .tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-body').forEach(b => b.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
    };
  });

  // Right Filters
  document.getElementById('modSearch').oninput = (e) => { state.modSearch = e.target.value; renderModPool(); };
  document.getElementById('modPoolSelect').onchange = (e) => { state.modPoolTab = e.target.value; renderModPool(); };
  document.getElementById('chkOnlyRollable').onchange = (e) => { state.onlyRollable = e.target.checked; renderModPool(); };
  document.querySelectorAll('#genFilter .pill').forEach(p => {
    p.onclick = () => {
      document.querySelectorAll('#genFilter .pill').forEach(x => x.classList.remove('active'));
      p.classList.add('active');
      state.genFilter = p.dataset.gen;
      renderModPool();
    };
  });

  // Essence filters
  document.getElementById('essenceSearch').oninput = (e) => { state.essenceSearch = e.target.value; renderEssences(); };
  document.getElementById('essenceTypeFilter').onchange = (e) => { state.essenceTypeFilter = e.target.value; renderEssences(); };

  // Special & Auto
  document.getElementById('btnDesecrate').onclick = startDesecrate;
  document.getElementById('btnUnveilCancel').onclick = () => {
    state.pendingUnveil = null;
    document.getElementById('unveilModal').classList.add('hidden');
  };
  document.getElementById('btnRunAuto').onclick = runAutoCraft;
  document.getElementById('btnClearTargets').onclick = () => {
    state.targetMods = [];
    renderTargetMods();
  };

  await loadCategory(state.currentCatId);
}

initAiAdvisor();
init().then(() => { initProfitTab(); initLiveTab(); initRecCrafts(); });

// ============================================================================
// AI 做装顾问 (AI Advisor) — 呼叫本机 server /api/ai-advice
// ============================================================================
const aiState = {
  open: false,
  busy: false,
  history: [], // {role:'user'|'assistant', content}
};

function aiOpen() {
  aiState.open = true;
  document.getElementById('aiPanel').classList.remove('hidden');
  document.getElementById('aiFab').classList.add('ai-open');
}
function aiClosePanel() {
  aiState.open = false;
  document.getElementById('aiPanel').classList.add('hidden');
  document.getElementById('aiFab').classList.remove('ai-open');
}

function aiBuildItemSnapshot() {
  const data = getCurrentCatData();
  const base = getCurrentBase();
  const item = state.item;
  const maxS = getMaxSlots(item.rarity, data.craftType);
  const affixes = item.mods.map(m => ({
    name: m.name || '', gen: m.gen === '1' ? '前缀' : '后缀', tier: m.tier,
    ilvl: m.level, family: m.family || '', text: m.text,
    desecrated: !!m.desecrated, bloodmark: !!m.bloodmark, fractured: !!m.fractured,
  }));
  return {
    category: data.name,
    group: data.group,
    craftType: data.craftType,
    base: base.name,
    ilvl: state.ilvl,
    quality: state.quality,
    rarity: item.rarity,
    name: item.rarity === 'rare' ? item.rareName : base.name,
    prefixSlotsUsed: item.mods.filter(m => m.gen === '1').length,
    prefixSlotsMax: item.rarity === 'normal' ? 0 : maxS.prefix,
    suffixSlotsUsed: item.mods.filter(m => m.gen === '2').length,
    suffixSlotsMax: item.rarity === 'normal' ? 0 : maxS.suffix,
    corrupted: item.corrupted,
    implicits: (item.implicits || []).map(i => i.text),
    affixes: affixes,
    activeOmens: Array.from(state.activeOmens),
  };
}

// 为 AI 准备 compact 的词缀库摘要（依 ilvl 可骰的词缀族）
function aiBuildModPoolSummary() {
  const data = getCurrentCatData();
  const pool = data.mods.normal || [];
  const byFamily = new Map();
  for (const m of pool) {
    if (m.level > state.ilvl) continue;
    const key = m.gen + '|' + (m.family || m.text);
    if (!byFamily.has(key)) byFamily.set(key, { gen: m.gen, text: m.text, maxTier: m.tier, maxLevel: m.level, names: m.name });
    else {
      const e = byFamily.get(key);
      if (m.tier < e.maxTier) { e.maxTier = m.tier; e.text = m.text; }
      e.maxLevel = Math.max(e.maxLevel, m.level);
    }
  }
  const lines = [];
  for (const e of byFamily.values()) {
    lines.push(`${e.gen === '1' ? '前缀' : '后缀'} T${e.maxTier} Lv${e.maxLevel} ${e.text}`);
  }
  return lines.join('\n');
}

function aiEscapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function aiInlineMd(raw) {
  let s = aiEscapeHtml(raw);
  s = s.replace(/`([^`\n]+)`/g, '<code class="ai-code">$1</code>');
  s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*\*/g, '');
  return s;
}

function aiRenderMarkdown(md) {
  const lines = String(md || '').replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let listTag = null;
  const closeList = () => {
    if (listTag) {
      out.push(`</${listTag}>`);
      listTag = null;
    }
  };
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      closeList();
      continue;
    }
    if (/^---+$/.test(line)) {
      closeList();
      continue;
    }
    const hm = line.match(/^#{1,4}\s+(.+)$/);
    if (hm) {
      closeList();
      out.push(`<h4 class="ai-h">${aiInlineMd(hm[1])}</h4>`);
      continue;
    }
    const ulm = line.match(/^[-*•]\s+(.+)$/);
    if (ulm) {
      if (listTag !== 'ul') {
        closeList();
        listTag = 'ul';
        out.push('<ul>');
      }
      out.push(`<li>${aiInlineMd(ulm[1])}</li>`);
      continue;
    }
    const olm = line.match(/^\d+[.)、]\s+(.+)$/);
    if (olm) {
      if (listTag !== 'ol') {
        closeList();
        listTag = 'ol';
        out.push('<ol>');
      }
      out.push(`<li>${aiInlineMd(olm[1])}</li>`);
      continue;
    }
    closeList();
    out.push(`<p>${aiInlineMd(line)}</p>`);
  }
  closeList();
  return out.join('') || '<p>（无回应内容）</p>';
}

function aiAddMessage(role, text, extraClass = '') {
  const log = document.getElementById('aiChatLog');
  const div = document.createElement('div');
  const isUser = role === 'user';
  div.className = `ai-msg ai-msg-${isUser ? 'user' : 'bot'} ${!isUser && !extraClass ? 'ai-md' : ''} ${extraClass}`.trim();
  if (isUser || extraClass) {
    div.textContent = text;
  } else {
    div.innerHTML = aiRenderMarkdown(text);
  }
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
  return div;
}

async function aiAsk(question) {
  if (aiState.busy) return;
  const q = (question || '').trim();
  if (!q) return;

  const historySnapshot = aiState.history.slice(-6);
  document.getElementById('aiQuestion').value = '';
  aiAddMessage('user', q);
  aiState.history.push({ role: 'user', content: q });

  const thinking = aiAddMessage('bot', '🤔 顾问思考中…', 'thinking');
  aiState.busy = true;
  document.getElementById('aiSend').disabled = true;
  document.getElementById('aiStatus').textContent = '呼叫 AI 中…';

  try {
    const includePool = document.getElementById('aiIncludePool').checked;
    const payload = {
      item: aiBuildItemSnapshot(),
      category: getCurrentCatData().name,
      ilvl: state.ilvl,
      question: q,
      modPoolSummary: includePool ? aiBuildModPoolSummary() : '',
      recentLog: state.logs.slice(0, 8).map(l => l.msg).join('\n'),
      targetMods: state.targetMods || [],
      liveSummary: (typeof LIVE_SUMMARY !== 'undefined' && LIVE_SUMMARY) ? LIVE_SUMMARY : {},
      history: historySnapshot,
    };
    const resp = await fetch('/api/ai-advice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const rd = await resp.json();
    thinking.remove();
    if (!rd.ok) {
      aiAddMessage('bot', '⚠️ AI 回应失败：' + (rd.error || '未知错误'), 'error');
      document.getElementById('aiStatus').textContent = '失败';
    } else {
      aiAddMessage('bot', rd.text || '（无回应内容）');
      aiState.history.push({ role: 'assistant', content: rd.text || '' });
      document.getElementById('aiStatus').textContent = '已回复 · ' + (rd.model || '');
    }
  } catch (err) {
    thinking.remove();
    aiAddMessage('bot', '⚠️ 无法连线到 AI 服务（请确认 server.py 已启动）。\n' + err, 'error');
    document.getElementById('aiStatus').textContent = '连线失败';
  } finally {
    aiState.busy = false;
    document.getElementById('aiSend').disabled = false;
    document.getElementById('aiChatLog').scrollTop = document.getElementById('aiChatLog').scrollHeight;
  }
}

function initAiAdvisor() {
  document.getElementById('aiFab').onclick = aiOpen;
  document.getElementById('aiClose').onclick = aiClosePanel;
  const clr = document.getElementById('aiClear');
  if (clr) {
    clr.onclick = () => {
      aiState.history = [];
      const log = document.getElementById('aiChatLog');
      log.innerHTML = '<div class="ai-msg ai-msg-bot ai-md"><p>👋 对话已清空。继续问我这件装备下一步怎么处理。</p></div>';
      document.getElementById('aiStatus').textContent = '';
    };
  }
  document.getElementById('aiSend').onclick = () => aiAsk(document.getElementById('aiQuestion').value);
  document.getElementById('aiQuestion').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      aiAsk(document.getElementById('aiQuestion').value);
    }
  });
  document.querySelectorAll('#aiQuickChips .ai-chip').forEach(chip => {
    chip.onclick = () => aiAsk(chip.dataset.q);
  });
}

// ============================================================================
// 💰 赚钱指南：装备估值 + 最便宜做装路线 + 热销榜 + 上架流程
// ============================================================================

// 词缀「好卖度」评分：依 PoE2 1.0 主流 build 的需求
const PROFIT_MOD_RULES = [
  { re: /移動速度|移动速度/i, score: 9, note: '鞋必备，最先挑' },
  { re: /全部.*技能等級|全部.*技能等级|法術技能等級|法术技能等级/i, score: 10, note: '法系/召唤核心' },
  { re: /元素抗性|全元素抗性|火焰抗性|冰冷抗性|閃電抗性|闪电抗性|混沌抗性/i, score: 6, note: '通用抗性，人人要' },
  { re: /最大生命|最大生命值/i, score: 8, note: '通用生命' },
  { re: /最大魔力|魔力回復|魔力回复/i, score: 4, note: '法系可选' },
  { re: /攻擊速度|攻击速度|施法速度/i, score: 7, note: '手/武器主词' },
  { re: /暴擊|暴击/i, score: 6, note: '攻击流派要' },
  { re: /物理傷害|物理伤害/i, score: 6, note: '武器前缀必看' },
  { re: /火焰傷害|冰冷傷害|閃電傷害|元素傷害|元素伤害/i, score: 5, note: '元素前缀' },
  { re: /%?.*生命偷取|擊中時回復|击中时回复/i, score: 3, note: '轻度价值' },
  { re: /護甲值|护甲值|閃避值|闪避值|能量護盾|能量护盾/i, score: 4, note: '防御型' },
  { re: /暈眩|晕眩|抗性門檻|门槛/i, score: 2, note: '冷门' },
  { re: /物品稀有度|物品數量|物品数量/i, score: 3, note: 'MF 向' },
  { re: /生命回復|生命回复|魔力回復率|魔力回复率/i, score: 2, note: '次要' },
  { re: /力量|敏捷|智慧/i, score: 2, note: '属性（低阶）' },
];

function scoreModForSale(m) {
  let best = 0, note = '';
  for (const r of PROFIT_MOD_RULES) {
    if (r.re.test(m.text || '')) {
      if (r.score > best) { best = r.score; note = r.note; }
    }
  }
  if (m.desecrated) best += 4;
  if (m.bloodmark) best += 2;
  // T1/T2 top tiers are worth more
  if (m.pool === 'normal' && m.tier === 1) best += 4;
  else if (m.pool === 'normal' && m.tier === 2) best += 2;
  return { score: best, note };
}

function estimateItemValueChaos() {
  const item = state.item;
  if (!item) return { min: 0, max: 0, grade: '—', reasons: [] };
  const data = getCurrentCatData();
  let total = 0;
  const reasons = [];

  if (item.rarity === 'normal') {
    // white bases: a few alts, unless it's a premium base with high ilvl
    const base = getCurrentBase();
    total = 0.5;
    reasons.push('普通白装：无词缀基本只值底色价');
  } else if (item.rarity === 'magic') {
    total = 1;
    reasons.push('魔法物品（蓝装）：价值低，通常只当底材卖');
  } else if (item.rarity === 'rare') {
    total = 2; // base rarity premium
    let sum = 0;
    for (const m of item.mods) {
      const sc = scoreModForSale(m);
      sum += sc.score;
      if (sc.score >= 6) reasons.push(`${m.text.slice(0, 22)} → ${sc.note}`);
    }
    // completeness bonus
    if (item.mods.length >= 5) sum += 3;
    if (item.mods.length >= 6) sum += 5;
    total += sum * 1.3;
  }

  // Penalties
  if (item.corrupted) { total *= 0.7; reasons.push('已污染：不能再改，只能低价卖'); }
  if (item.mods.some(m => m.fractured)) { total *= 1.15; reasons.push('含破裂词缀：可继续做装，略增值'); }

  const maxTier = item.mods.filter(m => m.pool === 'normal').reduce((acc, m) => Math.min(acc, m.tier || 9), 99);
  if (maxTier <= 2) reasons.push('有 T1/T2 顶级词缀 → 大幅升值');
  if (state.ilvl >= 82) reasons.push('ilvl 82+ → 可骰最高阶级词缀（底子本身值钱）');

  total = Math.max(0.1, total);
  const grade = total >= 200 ? 'S · 大货' : total >= 50 ? 'A · 高价值' : total >= 20 ? 'B · 好卖' : total >= 5 ? 'C · 能卖' : 'D · 底材/卖商人';
  return { min: Math.round(total * 0.6 * 10) / 10, max: Math.round(total * 1.6 * 10) / 10, grade, reasons: reasons.slice(0, 8) };
}

function renderProfitValuation() {
  const el = document.getElementById('profitValuation');
  if (!el) return;
  const v = estimateItemValueChaos();
  const item = state.item;
  const base = getCurrentBase();
  const priceStr = `${v.min} ~ ${v.max} C`;
  const div = (v.max / 32).toFixed(2);

  el.innerHTML = `
    <div class="pv-row"><span>装备：${item.rarity === 'rare' ? (item.rareName || '—') : base.name} <span class="muted">(${item.rarity})</span></span><strong>${priceStr}</strong></div>
    <div class="pv-row"><span>评级：<strong>${v.grade}</strong></span><span class="muted">≈ ${div} Div (1 Div = 32 C)</span></div>
    <div class="pv-row"><span class="muted">词缀数：${item.mods.length} · ilvl ${state.ilvl} · 已污染：${item.corrupted ? '是' : '否'}</span></div>
    ${v.reasons.length ? '<div style="margin-top:4px">' + v.reasons.map(r => `• ${r}`).join('<br>') + '</div>' : '<div class="muted">（还没做任何词缀，先去做装再估价）</div>'}
  `;
}

const PROFIT_ROUTES = {
  cheap: {
    title: '💡 极低预算（<5C） — 只靠白/蓝底 + 便宜通货',
    steps: [
      '1️⃣ 找底材：拾取 / trade2 搜 **ilvl 82 的白底（Normal）或带 1 条好词的蓝底（Magic）** — 靴(移动速度)、手套、戒指、项链优先。',
      '2️⃣ 白底 → 蜕变石 → 增幅石（把 2 个词位填满，~0.1 C）。只要出现好词（如移速/抗性/生命）才继续。',
      '3️⃣ 蓝底 → 富豪石（Regal Orb, ~0.2C）→ 变稀有 +1 词。',
      '4️⃣ 有空位用 崇高石（~0.22C）补；总共 4-5 词就看货。',
      '5️⃣ 关键：**不用高阶/完美通货**，只用廉价通货，失败就换下一张底（白底成本几乎为 0）。',
      '6️⃣ 卖价：3-5 条有效词（如鞋 25% 移速 + 两条抗性）就能挂 **5-15 C**。',
      '💰 单件利润：成本约 1-2 C，卖 5-15 C → 净赚 3-13 C。'
    ].join('\n')
  },
  mid: {
    title: '💡 中低预算（<30C） — 「魔法底 + 大/完美精髓」标准套路（最大性价比）',
    steps: [
      '1️⃣ trade2 搜 **Magic 品质 + 1-2 条好词（如靴 30%+ 移速 + 一条抗性）** 的底，通常 1-5 C。',
      '2️⃣ 用 **高阶精髓（Greater Essence）**（约 5-15C）→ 魔法变稀有 + **必出该精髓的词**（例如盗贼之息/护盾等，按缺的抗性选 Greater Essence of Grounding/Insulation/Thawing/Ruin → 31-35% 抗性保底）。',
      '3️⃣ 🎯 这时你已有 3 条词！还可以加 **1 个 预兆 + 崇高石**：',
      '    - 预兆「左旋提升之兆」(Sinistral Exaltation, ~5C) + 崇高石 → 必加 **前缀**（生命 / 防御）',
      '    - 「右旋提升之兆」→ 必加 **后缀**（抗性 / 属性）',
      '4️⃣ 剩下的空位用 2-3 个 崇高石 (~0.22C 各) 拍满。也可以用 1 个 深渊骨（Preserved Rib 约 17C）3 选 1 揭露更省。',
      '5️⃣ 最后：护甲片/磨刀石 → 品质 20%；巧匠石 → 加 1 个符文孔；打上抗性符文。',
      '💰 总成本：约 15-35 C → 成品鞋/戒指 可卖 40-80 C + ；~50-100% 利润',
      '📌 参考：ConquestCapped / Maxroll 1.0 指南：30%+ 移速双抗鞋 自己造 15-35 Ex，比 1 Div 便宜。'
    ].join('\n')
  },
  high: {
    title: '💡 有本钱 — 完美通货 + 高端底材，做高价装',
    steps: [
      '• 用 **完美 蜕变石/增幅石（Perfect Orb）**（~7-10 Ex）→ 只出 70 级以上的词 → 出 T1 的概率高很多（e.g. 30%+ 移速 更容易）。',
      '• **完美精髓（Perfect Essence）** → 稀有装备移除 1 条词并 **必加指定词**（例如 完美 智慧之精髓 = +2 全法技能等级，在法杖/魔杖是前缀）。',
      '• **预兆套装**：左/右旋结晶之兆（~28/80 Ex）限定完美精髓移除 前/后缀 → 让你的「完美精髓」精确落位；',
      '• **深渊骨 + 预兆**：领主/诸侯/黑血者之兆 必出 乌姆/阿姆那姆/柯戈 专属深渊词；深淵迴響之兆 可重骰 3 选 1。',
      '• **Forgemark（1.0 锻造印记）**：Crimson Iron / Scarlet Hide / Vermilion Gold 把你的烂词标印 → 到 Varric 的 Reforging Bench 重铸 → 变 **ruptured（破裂）词缀**，之后可以无限混沌洗而不掉。',
      '• 组装顺序建议：先用 完美蜕变+增幅 洗出 1-2 个顶级词（如 35% 移速 / +2 法术等级）→ 富豪石上稀有 → 用 1 个完美精髓 + 结晶之兆 定向填补 → 崇高补满 → 最后才瓦。',
      '💰 目标：单件 1 Div+ 的装备；一次成功即可大赚。没算好（~>50 次不出货）就先停手。'
    ].join('\n')
  }
};

let profitBudget = 'cheap';

function renderProfitRoute() {
  const el = document.getElementById('profitRoute');
  if (!el) return;
  const r = PROFIT_ROUTES[profitBudget];
  el.innerHTML = `<div style="font-weight:700;color:#d4af6a;margin-bottom:4px">${r.title}</div>` +
    '<div style="white-space:pre-wrap">' + r.steps.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') + '</div>';
}

const PROFIT_HOT = [
  { name: '靴子（移动速度 25–35% + 2 条抗性）', tag: 'good', why: '人人必备 · 抗性+移速 · 最好卖' },
  { name: '戒指（生命 + 2 条抗性）', tag: 'good', why: '所有流派都要 · 底材便宜' },
  { name: '项链（+1/2 法术技能等级 / 生命 + 抗性）', tag: 'good', why: '法系刚需 · 好卖' },
  { name: '法杖（+法术等级 + 施法速度）', tag: 'ok', why: '法系刚需，成本较高' },
  { name: '手套（攻速 + 生命 + 抗性）', tag: 'ok', why: '物理流派主流需求' },
  { name: '胸甲（生命 + 2 条抗性 + 防护）', tag: 'ok', why: '量大价稳' },
  { name: '腰带（生命 + 抗性）', tag: 'ok', why: '便宜好做' },
  { name: '珠宝（时迭珠宝 / 命运珠宝）', tag: 'hard', why: '需求高但门槛高（需看时迭词）' },
  { name: '弓 / 十字弓（高物理 + 攻速）', tag: 'hard', why: '高价但要懂配装' },
];

function renderProfitHotList() {
  const el = document.getElementById('profitHotList');
  if (!el) return;
  el.innerHTML = PROFIT_HOT.map((h, i) =>
    `<div class="pv-hot-row"><span class="pv-hot-rank">${i + 1}</span>` +
    `<span class="pv-hot-name">${h.name}<span class="pv-tag ${h.tag}">${h.tag === 'good' ? '最推荐' : h.tag === 'ok' ? '推荐' : '进阶'}</span></span>` +
    `<span class="muted" style="white-space:nowrap">${h.why}</span></div>`
  ).join('');
}

function initProfitTab() {
  document.getElementById('btnPriceCheck').onclick = () => { renderProfitValuation(); };
  document.querySelectorAll('#profitBudgetRow .pill').forEach(p => {
    p.onclick = () => {
      document.querySelectorAll('#profitBudgetRow .pill').forEach(x => x.classList.remove('active'));
      p.classList.add('active');
      profitBudget = p.dataset.budget;
      renderProfitRoute();
    };
  });
  renderProfitValuation();
  renderProfitRoute();
  renderProfitHotList();
}

// ============================================================================
// 📈 实时价格监测（poe2scout API 经 server.py 代理 /api/live-prices）
// ============================================================================
const liveState = {
  category: 'currency',
  data: null,
  search: '',
  sort: 'price-desc',
  ref: 'chaos',
  timer: null,
  loading: false,
  lastFetch: 0,
};

let LIVE_DIVINE_CHAOS = 26.94; // 由 summary.divine 更新（1 Divine = ? Chaos）
let LIVE_SUMMARY = {};

function liveSetStatus(text, cls = '') {
  const el = document.getElementById('liveStatus');
  if (!el) return;
  el.textContent = text;
  el.className = 'live-status ' + cls;
}

function liveFmtChaos(v) {
  if (v === null || v === undefined) return '—';
  if (v >= 1000) return v.toFixed(0);
  if (v >= 10) return v.toFixed(1);
  if (v >= 1) return v.toFixed(2);
  return v.toFixed(2);
}

function displayLiveName(it) {
  const cn = it.textCn || it.text || '';
  const en = it.text || '';
  if (cn && en && cn !== en) return `<span class="live-cn">${cn}</span><span class="live-en">${en}</span>`;
  return `<span class="live-cn">${cn}</span>`;
}

function liveRenderTable() {
  const box = document.getElementById('liveTable');
  if (!box) return;
  const d = liveState.data;
  if (!d || !d.items) { box.innerHTML = '<p class="muted">（还没加载实时数据）</p>'; return; }

  const q = liveState.search.trim().toLowerCase();
  let items = d.items.filter(x => !q || (x.textCn || x.text || '').toLowerCase().includes(q) || (x.text || '').toLowerCase().includes(q));

  const sorters = {
    'price-desc': (a, b) => (b.priceChaos || 0) - (a.priceChaos || 0),
    'price-asc': (a, b) => (a.priceChaos || 0) - (b.priceChaos || 0),
    'change-desc': (a, b) => (b.change24h ?? -999) - (a.change24h ?? -999),
    'change-asc': (a, b) => (a.change24h ?? 999) - (b.change24h ?? 999),
    'qty-desc': (a, b) => (b.quantity || 0) - (a.quantity || 0),
  };
  items.sort(sorters[liveState.sort] || sorters['price-desc']);

  const refDiv = liveState.ref === 'divine';
  const divRate = LIVE_DIVINE_CHAOS || 26.94;
  const fmtPrice = (v) => refDiv ? (v / divRate).toFixed(3) + ' Div' : liveFmtChaos(v) + ' C';

  let html = '<table class="live-tbl"><thead><tr><th>#</th><th>名称</th><th style="text-align:right">价格</th><th style="text-align:right">24h</th><th style="text-align:right">量</th></tr></thead><tbody>';
  items.forEach((it, i) => {
    const chg = it.change24h;
    const chgStr = chg === null || chg === undefined ? '—' : (chg > 0 ? '+' : '') + chg.toFixed(1) + '%';
    const chgCls = chg === null || chg === undefined ? 'pv-warn' : chg > 0 ? 'pv-ok' : chg < 0 ? 'pv-bad' : '';
    html += `<tr class="live-row">` +
      `<td class="muted">${i + 1}</td>` +
      `<td>${displayLiveName(it)}</td>` +
      `<td style="text-align:right"><strong>${fmtPrice(it.priceChaos)}</strong></td>` +
      `<td style="text-align:right" class="${chgCls}">${chgStr}</td>` +
      `<td style="text-align:right" class="muted">${it.quantity ? it.quantity.toLocaleString('en-US') : '—'}</td>` +
      `</tr>`;
  });
  html += '</tbody></table>';
  box.innerHTML = html;
}

function liveRenderSummary() {
  const el = document.getElementById('liveSummary');
  if (!el) return;
  const s = LIVE_SUMMARY || {};
  if (!s.divine) { el.innerHTML = ''; return; }
  const divC = s.divine;
  el.innerHTML =
    `<span class="live-chip">1 Divine = <strong>${divC.toFixed(2)} C</strong></span>` +
    `<span class="live-chip">1 Exalted = <strong>${(s.exalted || 0).toFixed(3)} C</strong></span>` +
    `<span class="live-chip">点金石 = <strong>${(s.alch || 0).toFixed(2)} C</strong></span>` +
    `<span class="live-chip">混沌石 = 1 C</span>` +
    `<span class="live-chip">崇高石 = ${(s.exalted || 0).toFixed(2)} C</span>`;
}

function applyLiveSummaryToCosts() {
  // 用实时价覆盖 CURRENCY_COSTS_C（chaos 为单位）；若缺值则保留原估算
  const s = LIVE_SUMMARY || {};
  const map = {
    '蜕变石': s.transmute, '高阶蜕变石': s.greater_trans, '完美蜕变石': s.perfect_trans,
    '增幅石': s.aug, '高阶增幅石': s.greater_aug, '完美增幅石': s.perfect_aug,
    '点金石': s.alch,
    '富豪石': s.regal, '高阶富豪石': s.greater_regal, '完美富豪石': s.perfect_regal,
    '崇高石': s.exalted, '高阶崇高石': s.greater_exalted, '完美崇高石': s.perfect_exalted,
    '混沌石': 1, '高阶混沌石': s.greater_chaos, '完美混沌石': s.perfect_chaos,
    '无效石': s.annul, '神圣石': s.divine, '破裂石': s.fracture, '瓦尔宝珠': s.vaal,
  };
  let changed = false;
  for (const [k, v] of Object.entries(map)) {
    if (typeof v === 'number' && v > 0) { CURRENCY_COSTS_C[k] = v; changed = true; }
  }
  if (changed) {
    // 更新 DIVINE 汇率，重画统计
    if (s.divine) LIVE_DIVINE_CHAOS = s.divine;
    try { renderStatsAndLog(); } catch (e) {}
  }
  return changed;
}

async function liveFetch(force = false) {
  if (liveState.loading) return;
  liveState.loading = true;
  liveSetStatus('加载中…');
  try {
    const resp = await fetch(`/api/live-prices?category=${encodeURIComponent(liveState.category)}`);
    const d = await resp.json();
    if (!d.ok) throw new Error(d.error || 'api error');
    liveState.data = d;
    if (d.summary) LIVE_SUMMARY = d.summary;
    if (d.summary && d.summary.divine) LIVE_DIVINE_CHAOS = d.summary.divine;
    applyLiveSummaryToCosts();
    liveState.lastFetch = Date.now();
    liveSetStatus('✓ 已更新 · ' + (d.cached ? '缓存' : '实时') , 'live-ok');
    document.getElementById('liveTime').textContent = new Date(d.fetchedAt || Date.now()).toLocaleTimeString('zh-CN', { hour12: false });
    liveRenderSummary();
    liveRenderTable();
  } catch (e) {
    liveSetStatus('✗ 加载失败：' + effectMsg(e), 'live-err');
    console.error(e);
  } finally {
    liveState.loading = false;
  }
}

function effectMsg(e) { return (e && e.message) ? e.message : String(e); }

function liveStartTimer() {
  if (liveState.timer) clearInterval(liveState.timer);
  liveState.timer = setInterval(() => {
    const chk = document.getElementById('liveAutoRefresh');
    if (chk && chk.checked) liveFetch();
  }, 60000);
}

function initLiveTab() {
  const btn = document.getElementById('btnLiveRefresh');
  if (!btn) return;
  btn.onclick = () => liveFetch(true);
  document.getElementById('liveCategory').onchange = (e) => {
    liveState.category = e.target.value;
    liveState.data = null;
    liveFetch(true);
  };
  document.getElementById('liveSearch').oninput = (e) => { liveState.search = e.target.value; liveRenderTable(); };
  document.getElementById('liveSort').onchange = (e) => { liveState.sort = e.target.value; liveRenderTable(); };
  document.getElementById('liveRef').onchange = (e) => { liveState.ref = e.target.value; liveRenderTable(); };
  liveStartTimer();
  liveFetch(true); // 首次加载
  // 每次切换到 live 标签页时也刷新（如果已过 60 秒）
  document.querySelectorAll('#craftTabs .tab').forEach(t => {
    t.addEventListener('click', () => {
      if (t.dataset.tab === 'live') {
        if (!liveState.data || Date.now() - liveState.lastFetch > 60000) liveFetch(true);
      }
    });
  });
}

// ============================================================================
// 🛠 候选制作方案 · 做法 / 制作成本（/api/recommended-crafts，按实时材料价动态算）
// 注意：这里不再展示「估算售价 / 估算利润」——那只是拍脑袋的参考区间，会与官方 trade2 挂价冲突。
// 售价与利润统一由下方 official_price.js（/api/official-prices，官方 trade2 挂价）给出。
// ============================================================================
let recState = { data: null, loading: false, open: {} };

function recFmt(n) {
  if (n === null || n === undefined || isNaN(n)) return '—';
  if (n >= 1000) return n.toFixed(0);
  if (n >= 10) return n.toFixed(1);
  return n.toFixed(2);
}

function recRender() {
  const box = document.getElementById('recList');
  if (!box) return;
  const d = recState.data;
  if (!d || !d.plans) { box.innerHTML = '<p class="muted">加载中…（首次会拉实时价，稍等）</p>'; return; }

  box.innerHTML = '';
  d.plans.forEach((p, idx) => {
    const card = document.createElement('div');
    card.className = 'rec-card' + (recState.open[p.id] ? ' open' : '');
    let detail = '';
    (p.costDetail || []).forEach(ci => {
      detail += `<div class="rec-cost-row"><span>${ci.label} ×${ci.qty}</span><span>${ci.price == null ? '（未取到价）' : recFmt(ci.price) + ' C → ' + recFmt(ci.sub) + ' C'}</span></div>`;
    });
    const bc = p.baseCost || [0, 0];
    detail += `<div class="rec-cost-row"><span>底材（估）</span><span>${bc[0]}–${bc[1]} C</span></div>`;
    detail += `<div class="rec-cost-total"><span>总成本（中位估）</span><strong>${recFmt(p.calcCost)} C</strong></div>`;
    detail += `<div class="rec-cost-row"><span>官网挂价 / 利润</span><span>看下方「🏛 查官网价」结果</span></div>`;
    detail += `<div class="muted" style="margin-top:4px;font-size:11.5px;">${p.src || ''}</div>`;

    card.innerHTML = `
      <div class="rec-head">
        <span class="rec-icon">${p.icon || '🛠'}</span>
        <div class="rec-main">
          <div class="rec-name">${p.name}</div>
          <div class="rec-goal">${p.goal}</div>
        </div>
        <div class="rec-metrics">
          <div class="rec-metric"><span class="muted">制作成本</span><strong>${recFmt(p.calcCost)} C</strong></div>
        </div>
      </div>
      <div class="rec-detail">
        <div class="muted" style="margin-bottom:4px;">底材：${p.base}</div>
        <ol class="rec-steps">${(p.steps || []).map(s => `<li>${s}</li>`).join('')}</ol>
        ${detail}
      </div>
    `;
    card.querySelector('.rec-head').onclick = () => {
      recState.open[p.id] = !recState.open[p.id];
      recRender();
    };
    box.appendChild(card);
  });
}

async function recLoad() {
  if (recState.loading) return;
  recState.loading = true;
  const st = document.getElementById('recStatus');
  if (st) st.textContent = '加载中…（首次抓实时价可能要几秒）';
  try {
    const r = await fetch('/api/recommended-crafts');
    const d = await r.json();
    if (!d.ok) throw new Error(d.error || 'api error');
    recState.data = d;
    if (st) st.textContent = '✓ 已按最新实时价计算';
    recRender();
  } catch (e) {
    if (st) st.textContent = '✗ 加载失败：' + (e.message || e) + '（可点「重新计算」重试）';
  } finally {
    recState.loading = false;
  }
}

function initRecCrafts() {
  const b = document.getElementById('btnRecRefresh');
  if (b) b.onclick = () => recLoad();
  recLoad();
}
