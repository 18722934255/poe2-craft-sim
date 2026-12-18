// ============================================================================
// 🏛 官方 trade2 价格 → 按官网挂价重新推荐「做什么装备」
// 数据来自本地服务 /api/official-prices（由 server.py 代查官方 trade2，避免浏览器 CORS）。
// 全部包在 IIFE 里，不污染 app.js 的全局作用域。
// ============================================================================
(function () {
  'use strict';

  var state = { loading: false, data: null, error: null, startedAt: 0, timer: null };

  function el(id) { return document.getElementById(id); }

  function fmtC(n) {
    if (n === null || n === undefined || isNaN(n)) return '—';
    var a = Math.abs(n);
    if (a >= 1000) return n.toFixed(0);
    if (a >= 10) return n.toFixed(1);
    return n.toFixed(2);
  }

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // 有官网价的排前面；按「官网价 − 制作成本」从高到低
  function hasQuote(p) {
    return !!(p.official && p.official.ok && p.official.medianC !== null &&
              p.official.medianC !== undefined && p.officialProfit !== null &&
              p.officialProfit !== undefined);
  }

  function verdict(p) {
    var off = p.official || {};
    if (!off.ok) return { label: '— 未取到官网价', cls: 'off-na', key: -2 };
    if (!off.total) return { label: '— 官网无同类在售', cls: 'off-na', key: -2 };
    if (!hasQuote(p)) return { label: '— 挂单币种无汇率', cls: 'off-na', key: -2 };
    var profit = p.officialProfit;
    var margin = p.officialMargin;
    if (profit > 0) {
      if (margin !== null && margin !== undefined && margin >= 30) {
        return { label: '✅ 优先做', cls: 'off-good', key: 2 };
      }
      return { label: '🟡 可做 · 薄利', cls: 'off-mid', key: 1 };
    }
    return { label: '⛔ 按官网价亏本', cls: 'off-bad', key: 0 };
  }

  function render() {
    var box = el('recOfficialList');
    if (!box) return;

    if (state.loading) {
      var waited = state.startedAt ? Math.floor((Date.now() - state.startedAt) / 1000) : 0;
      box.innerHTML =
        '<div class="off-msg">⏳ 正在查官方 trade2 挂价… 6 个目标共 12 次官方请求，约 40~120 秒（网络慢时更久）。' +
        '已等待 <strong id="offWaitSec">' + waited + '</strong> 秒，页面没有卡死，可以继续等或先看别的。</div>';
      return;
    }
    if (state.error) {
      box.innerHTML =
        '<div class="off-msg off-bad">✗ 查询失败：' + esc(state.error) +
        '（官方 API 偶发限流 429，等 1~3 分钟再点一次即可）</div>';
      return;
    }
    if (!state.data) {
      box.innerHTML =
        '<div class="off-msg muted">点上面「🏛 查官网价（trade2）」→ 抓官方挂价后按「官网价 − 制作成本」重新排名，告诉你哪些值得做、哪些会亏。</div>';
      return;
    }

    var plans = (state.data.plans || []).slice().sort(function (a, b) {
      var ka = hasQuote(a) ? a.officialProfit : null;
      var kb = hasQuote(b) ? b.officialProfit : null;
      if (ka === null && kb === null) return 0;
      if (ka === null) return 1;
      if (kb === null) return -1;
      return kb - ka;
    });

    var when = '';
    if (state.data.fetchedAt) {
      try { when = new Date(state.data.fetchedAt).toLocaleTimeString('zh-CN', { hour12: false }); } catch (e) {}
    }

    var good = plans.filter(function (p) { return hasQuote(p) && p.officialProfit > 0; });
    var top = good.length ? good[0] : null;

    var html = '<div class="off-summary">';
    if (state.data.rateLimited) {
      html += '<span class="off-bad">⚠ 官方 API 正在限流（429），部分目标未查到，等几分钟再点一次。</span><br>';
    }
    if (top) {
      html += '🏆 官网价下最值得做：<strong class="off-good">' + esc(top.icon || '') + ' ' + esc(top.name) +
        '</strong>（官网价利润 <strong class="off-good">+' + fmtC(top.officialProfit) + ' C</strong>）';
    } else {
      html += '按官网挂价，这一批目标<strong class="off-bad">都没有正利润</strong>——现在做这些会亏本，先别开工。';
    }
    html += '<span class="muted">' + (when ? ' · 查询时间 ' + esc(when) : '') + '</span></div>';

    plans.forEach(function (p, i) {
      var off = p.official || {};
      var v = verdict(p);
      var ok = off.ok === true;
      var hasNumbers = ok && off.total > 0 && off.medianC !== null && off.medianC !== undefined;
      var profitCls = hasQuote(p) ? (p.officialProfit > 0 ? 'off-good' : 'off-bad') : 'off-na';
      var profitTxt = hasQuote(p)
        ? (p.officialProfit > 0 ? '+' : '') + fmtC(p.officialProfit) + ' C'
        : '—';
      var marginTxt = (hasQuote(p) && p.officialMargin !== null && p.officialMargin !== undefined)
        ? ' (' + (p.officialProfit > 0 ? '+' : '') + p.officialMargin + '%)'
        : '';

      html += '<div class="off-row ' + v.cls + '">';
      html += '<div class="off-head"><span class="off-idx">#' + (i + 1) + '</span>' +
        '<span class="off-name">' + esc(p.icon || '🛠') + ' ' + esc(p.name) + '</span>' +
        '<span class="off-badge ' + v.cls + '">' + v.label + '</span></div>';

      if (hasNumbers) {
        html += '<div class="off-line">官网最低 <strong class="off-good">' + fmtC(off.minC) +
          ' C</strong> · 最便宜10条中位 <strong>' + fmtC(off.medianC) + ' C</strong> · 在售 ' +
          esc(off.total) + ' 条</div>';
        html += '<div class="off-line">制作成本 <strong>' + fmtC(p.calcCost) + ' C</strong> → 按官网价利润 ' +
          '<strong class="' + profitCls + '">' + profitTxt + '</strong>' + marginTxt + '</div>';
      } else if (ok && off.total === 0) {
        html += '<div class="off-line muted">官方 trade2 没有匹配「' + esc((p.trade2 || {}).note || p.goal || '') +
          '」的在线挂单。</div>';
      } else {
        html += '<div class="off-line off-bad">' + esc(off.error || '未取到官网数据') + '</div>';
      }
      html += '<div class="off-line muted off-note">查询条件：' + esc((p.trade2 || {}).note || (p.trade2 || {}).label || '') + '</div>';
      html += '</div>';
    });

    html += '<div class="off-foot muted">官网价 = 官方 trade2 在线挂单按价格升序取最便宜的 10 条（最低 / 样本中位价），' +
      '按 poe2scout 实时汇率折算成 C。它代表「挂到最低价附近能较快卖掉」的价位，不是保证成交价；' +
      '非法/异常低价挂单也会混进最低价，所以以中位价利润为主要参考。制作成本来自 poe2scout 实时材料价（含底材估价）。' +
      '官方 API 限流严格（5次/10秒、15次/分钟、600次/6小时），服务端缓存 10 分钟。</div>';

    box.innerHTML = html;
  }

  function setBtnBusy(busy) {
    var btn = el('btnOfficialPrice');
    if (!btn) return;
    if (busy) {
      btn.dataset.label = btn.textContent;
      btn.textContent = '⏳ 查官网价中…';
    } else if (btn.dataset.label) {
      btn.textContent = btn.dataset.label;
    }
  }

  async function loadOfficial() {
    if (state.loading) return;
    state.loading = true;
    state.error = null;
    state.startedAt = Date.now();
    if (state.timer) clearInterval(state.timer);
    state.timer = setInterval(function () {
      if (!state.loading) return;
      var e = document.getElementById('offWaitSec');
      if (e) e.textContent = Math.floor((Date.now() - state.startedAt) / 1000);
    }, 1000);
    setBtnBusy(true);
    render();
    try {
      var r = await fetch('/api/official-prices', { cache: 'no-store' });
      var d = await r.json();
      if (!r.ok || !d.ok) throw new Error(d.error || ('HTTP ' + r.status));
      state.data = d;
    } catch (e) {
      state.error = (e && e.message) ? e.message : String(e);
    } finally {
      state.loading = false;
      if (state.timer) { clearInterval(state.timer); state.timer = null; }
      setBtnBusy(false);
      render();
    }
  }

  function init() {
    var btn = el('btnOfficialPrice');
    if (!btn) return;
    btn.addEventListener('click', loadOfficial);
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
