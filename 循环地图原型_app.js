/* ============================================================
   循环地图 · 可点击原型
   纯原生 JS，无外部依赖；所有数据均为演示用模拟数据
   ============================================================ */
(function () {
  'use strict';

  // ---------- 模拟数据 ----------
  const CATEGORIES = ['全部', '家电', '纸类', '金属', '塑料', '旧衣物', '数码'];
  const CATEGORY_COLORS = {
    '全部': 'linear-gradient(135deg, #22c795, #f0a52a)',
    '家电': '#4f8ef7',
    '纸类': '#c98b3a',
    '金属': '#8a94a6',
    '塑料': '#2fb3a8',
    '旧衣物': '#d66b9a',
    '数码': '#7b61ff'
  };

  const ENTERPRISES = [
    {
      id: 'e1',
      name: '绿循环保科技有限公司',
      short: '绿',
      color: '#0f9d77',
      region: '下沙大学城',
      rating: '4.9',
      years: '2019 年成立',
      cats: ['家电', '金属', '塑料', '纸类'],
      intro: '专注下沙大学城校园及社区再生资源回收，提供定点交投与预约上门服务，覆盖学源街、学林街沿线高校。',
      contact: '0571-8888 0001（示意）',
      license: '营业执照（示意）',
      filing: '再生资源回收经营备案（示意）'
    },
    {
      id: 'e2',
      name: '钱塘再生资源回收中心',
      short: '钱',
      color: '#2f7fb8',
      region: '金沙湖 · 高沙片区',
      rating: '4.7',
      years: '2016 年成立',
      cats: ['纸类', '金属', '塑料', '家电', '数码'],
      intro: '钱塘区综合回收中心，服务金沙湖、高沙商业街及大学城周边网点，具备较完整的回收与运输体系。',
      contact: '0571-8888 0002（示意）',
      license: '营业执照（示意）',
      filing: '再生资源回收经营备案（示意）'
    },
    {
      id: 'e3',
      name: '金沙旧物回收服务社',
      short: '金',
      color: '#d98a2b',
      region: '学正街 · 学生生活区',
      rating: '4.6',
      years: '2020 年成立',
      cats: ['旧衣物', '纸类', '数码'],
      intro: '以旧衣物、旧书和数码产品回收为特色，结合公益捐赠与循环利用，服务下沙大学城及周边社区。',
      contact: '0571-8888 0003（示意）',
      license: '营业执照（示意）',
      filing: '再生资源回收经营备案（示意）'
    },
    {
      id: 'e4',
      name: '循环派环保服务有限公司',
      short: '循',
      color: '#6a5acd',
      region: '文泽路 · 高教东区',
      rating: '4.8',
      years: '2018 年成立',
      cats: ['数码', '纸类', '塑料', '家电'],
      intro: '校园环保服务商，运营文泽路、文海南路等回收驿站，支持数码产品预约回收（示意）。',
      contact: '0571-8888 0004（示意）',
      license: '营业执照（示意）',
      filing: '再生资源回收经营备案（示意）'
    }
  ];

  const OUTLETS = [
    { id: 'o1', name: '绿循环·学林街回收站', enterpriseId: 'e1', address: '学林街 18 号 · 文渊路口', hours: '09:00–19:00', cats: ['家电', '金属', '塑料'], x: 76, y: 194, distance: '0.3km', note: '家电、小家电及金属交投；大件物品支持预约上门（示意）。' },
    { id: 'o2', name: '绿循环·学源街网点', enterpriseId: 'e1', address: '学源街 66 号 · 文渊路口', hours: '08:30–18:30', cats: ['纸类', '旧衣物'], x: 76, y: 112, distance: '0.6km', note: '纸箱、书本、旧衣物定点回收（示意）。' },
    { id: 'o3', name: '钱塘再生·金沙湖站', enterpriseId: 'e2', address: '金沙湖公园北门 · 便民回收亭', hours: '09:00–18:00', cats: ['纸类', '金属', '塑料'], x: 116, y: 280, distance: '1.1km', note: '社区便民回收亭，紧邻金沙湖地铁站（示意）。' },
    { id: 'o4', name: '钱塘再生·钱塘江畔站', enterpriseId: 'e2', address: '金沙大道 9 号 · 江滨仓储点', hours: '08:00–20:00', cats: ['家电', '金属'], x: 334, y: 334, distance: '1.4km', note: '大件家电和金属回收点，靠近钱塘江畔（示意）。' },
    { id: 'o5', name: '金沙旧物·高沙社区网点', enterpriseId: 'e3', address: '高沙路 88 号 · 高沙商业街', hours: '10:00–20:00', cats: ['旧衣物', '纸类'], x: 156, y: 112, distance: '0.9km', note: '旧衣物、旧书回收，毕业季开放延时（示意）。' },
    { id: 'o6', name: '金沙旧物·学正街站', enterpriseId: 'e3', address: '学正街 27 号 · 文泽路口', hours: '09:30–19:00', cats: ['数码', '旧衣物'], x: 226, y: 262, distance: '1.0km', note: '旧数码产品与衣物回收（示意）。' },
    { id: 'o7', name: '循环派·文泽路驿站', enterpriseId: 'e4', address: '文泽路 66 号 · 学林街口', hours: '09:00–20:00', cats: ['数码', '纸类', '塑料'], x: 226, y: 194, distance: '0.4km', note: '大学城主力回收驿站，数码产品可预约估价（示意）。' },
    { id: 'o8', name: '循环派·文海南路站', enterpriseId: 'e4', address: '文海南路 8 号 · 高教东区', hours: '08:30–19:30', cats: ['家电', '纸类'], x: 302, y: 194, distance: '0.8km', note: '高教东区回收点，节假日照常开放（示意）。' },
    { id: 'o9', name: '绿循环·传媒学院点', enterpriseId: 'e1', address: '学源街西段 · 浙江传媒学院生活区', hours: '09:00–17:30', cats: ['旧衣物', '家电'], x: 40, y: 112, distance: '0.7km', note: '高校生活区回收点（示意）。' },
    { id: 'o10', name: '钱塘再生·学正街东站', enterpriseId: 'e2', address: '学正街 12 号 · 文海南路口', hours: '08:00–18:00', cats: ['金属', '塑料', '数码'], x: 302, y: 262, distance: '0.5km', note: '学正街沿线回收点，服务周边高校与社区（示意）。' }
  ];

  const AD_SLOTS = [
    { id: 'home', name: '首页横幅', desc: '地图页顶部横幅，曝光集中', price: '¥600/天', estimate: '预计曝光 8k–15k/日' },
    { id: 'feed', name: '企业列表信息流', desc: '穿插在企业列表中，原生样式', price: '¥300/天', estimate: '预计曝光 4k–8k/日' },
    { id: 'detail', name: '网点详情底部', desc: '用户查看网点后的推荐位', price: '¥150/天', estimate: '预计曝光 2k–5k/日' }
  ];

  const CAMPAIGNS_INITIAL = [
    { name: '校园开学季 · 家电以旧换新', slot: 'home', status: 'live', statusText: '投放中', date: '12/01–12/31', exposure: '52.3k', clicks: '1,480', spend: '¥2,400' },
    { name: '金沙旧衣回收公益计划', slot: 'feed', status: 'review', statusText: '审核中', date: '12/16–12/31', exposure: '—', clicks: '—', spend: '¥0' },
    { name: '循环派数码回收', slot: 'detail', status: 'ended', statusText: '已结束', date: '11/01–11/30', exposure: '9.9k', clicks: '312', spend: '¥600' }
  ];

  const LEADS = [
    { user: '同学 A（脱敏）', cat: '家电', time: '10 分钟前', area: '学林街', note: '一台旧洗衣机，希望上门' },
    { user: '同学 B（脱敏）', cat: '纸类', time: '32 分钟前', area: '学源街', note: '毕业季纸箱约 8kg' },
    { user: '同学 C（脱敏）', cat: '数码', time: '1 小时前', area: '文泽路', note: '旧笔记本电脑询价' }
  ];

  const AD_TREND = [
    { day: '周一', value: 15.2 },
    { day: '周二', value: 16.8 },
    { day: '周三', value: 17.4 },
    { day: '周四', value: 18.1 },
    { day: '周五', value: 19.3 },
    { day: '周六', value: 20.2 },
    { day: '周日', value: 21.4 }
  ];

  // ---------- 状态 ----------
  const state = {
    activeCat: '全部',
    mapSearch: '',
    entCat: '全部',
    entSearch: '',
    selectedOutlet: OUTLETS[0].id,
    selectedSlot: 'home',
    stack: []
  };

  let campaigns = CAMPAIGNS_INITIAL.map((item) => Object.assign({}, item));

  // ---------- 工具 ----------
  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function getEnterprise(id) {
    return ENTERPRISES.find((ent) => ent.id === id) || null;
  }

  function getOutlet(id) {
    return OUTLETS.find((outlet) => outlet.id === id) || null;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  // ---------- 页面切换 ----------
  const screens = {};
  $$('.screen').forEach((el) => { screens[el.dataset.screen] = el; });

  const tabbar = document.getElementById('tabbar');
  const quickNavButtons = $$('.quick-nav [data-go]');
  const ROOT_SCREENS = ['map', 'enterprises', 'enterprise-home', 'enterprise-dashboard', 'advertiser-home', 'ad-campaigns', 'ad-dashboard'];

  function renderForScreen(screen, params) {
    if (screen === 'outlet') renderOutlet(params.id);
    if (screen === 'enterprise') renderEnterprise(params.id);
  }

  function showScreen(screen) {
    const el = screens[screen];
    if (!el) return;
    Object.keys(screens).forEach((key) => {
      screens[key].classList.toggle('is-active', key === screen);
    });
    el.scrollTop = 0;

    const usesTab = el.dataset.tabbar === 'true';
    if (tabbar) tabbar.classList.toggle('is-hidden', !usesTab);
    if (usesTab) {
      $$('.tab').forEach((tab) => {
        tab.classList.toggle('is-active', tab.dataset.tab === screen);
      });
    }
    quickNavButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.go === screen);
    });
  }

  function go(screen, params, resetStack) {
    if (!screens[screen]) return;
    params = params || {};
    if (resetStack) {
      state.stack = [{ screen: screen, params: params }];
    } else {
      state.stack.push({ screen: screen, params: params });
    }
    renderForScreen(screen, params);
    showScreen(screen);
  }

  function back() {
    if (state.stack.length <= 1) return;
    state.stack.pop();
    const top = state.stack[state.stack.length - 1];
    renderForScreen(top.screen, top.params);
    showScreen(top.screen);
  }

  // ---------- Toast ----------
  let toastTimer = null;
  function toast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.classList.remove('is-show');
    }, 2400);
  }

  // ---------- 地图页 ----------
  function matchingOutlets() {
    const query = state.mapSearch.trim().toLowerCase();
    return OUTLETS.filter(function (outlet) {
      if (state.activeCat !== '全部' && outlet.cats.indexOf(state.activeCat) === -1) return false;
      if (!query) return true;
      const ent = getEnterprise(outlet.enterpriseId);
      const haystack = [outlet.name, outlet.address, ent ? ent.name : '', outlet.cats.join(' ')].join(' ').toLowerCase();
      return haystack.indexOf(query) !== -1;
    });
  }

  function renderChips(containerId, active, type) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = CATEGORIES.map(function (cat) {
      const dotColor = CATEGORY_COLORS[cat] || '#9aa9a2';
      return '<button type="button" class="chip-btn' + (cat === active ? ' is-active' : '') +
        '" data-chip="' + type + '" data-cat="' + cat + '"><span class="chip-dot" style="background:' + dotColor + '"></span>' + cat + '</button>';
    }).join('');
  }

  function renderMarkers(list) {
    const layer = document.getElementById('mapMarkers');
    if (!layer) return;
    layer.innerHTML = list.map(function (outlet) {
      const left = ((outlet.x / 390) * 100).toFixed(2);
      const top = ((outlet.y / 400) * 100).toFixed(2);
      const selected = outlet.id === state.selectedOutlet ? ' is-selected' : '';
      return '<button type="button" class="marker' + selected + '" style="left:' + left + '%;top:' + top +
        '%" data-marker="' + outlet.id + '" aria-label="' + escapeHtml(outlet.name) + '">' +
        '<svg viewBox="0 0 30 40" aria-hidden="true">' +
        '<path class="pin-body" d="M15 2C8 2 2.5 7.6 2.5 14.6 2.5 24 15 38 15 38s12.5-14 12.5-23.4C27.5 7.6 22 2 15 2Z"/>' +
        '<circle class="pin-ring" cx="15" cy="14.6" r="5.4"/>' +
        '<circle class="pin-dot" cx="15" cy="14.6" r="2.4"/>' +
        '</svg></button>';
    }).join('');
  }

  function renderMapPreview() {
    const el = document.getElementById('mapPreview');
    if (!el) return;
    const outlet = getOutlet(state.selectedOutlet);
    if (!outlet) {
      el.innerHTML = '<div class="map-preview__empty">没有找到符合条件的网点，换个品类或关键词试试。</div>';
      return;
    }
    const ent = getEnterprise(outlet.enterpriseId);
    el.innerHTML =
      '<div class="map-preview__head">' +
        '<div>' +
          '<div class="map-preview__cat">' + outlet.cats.join(' · ') + '</div>' +
          '<h3>' + outlet.name + '</h3>' +
        '</div>' +
        '<span class="distance">' + outlet.distance + '</span>' +
      '</div>' +
      '<p class="map-preview__addr"><svg class="icon icon--xs"><use href="#i-pin"/></svg>' + outlet.address + '</p>' +
      '<div class="map-preview__row">' +
        '<span class="mini-ent">' +
          (ent ? '<span class="mini-logo" style="background:' + ent.color + '">' + ent.short + '</span><span class="mini-ent__name">' + ent.name + '</span>' : '') +
        '</span>' +
        '<div class="map-preview__actions">' +
          '<button type="button" class="btn btn--ghost btn--sm" data-toast="原型演示：将唤起地图导航（实际由地图服务商提供）">导航</button>' +
          '<button type="button" class="btn btn--primary btn--sm" data-outlet-detail="' + outlet.id + '">查看详情</button>' +
        '</div>' +
      '</div>';
  }

  function refreshMap() {
    const list = matchingOutlets();
    if (!list.some(function (outlet) { return outlet.id === state.selectedOutlet; })) {
      state.selectedOutlet = list.length ? list[0].id : null;
    }
    renderMarkers(list);
    renderMapPreview();
    const countEl = document.getElementById('outletCount');
    if (countEl) countEl.textContent = String(list.length);
  }

  function selectOutlet(id) {
    if (!getOutlet(id)) return;
    state.selectedOutlet = id;
    refreshMap();
  }

  // ---------- 企业目录 ----------
  function matchingEnterprises() {
    const query = state.entSearch.trim().toLowerCase();
    return ENTERPRISES.filter(function (ent) {
      if (state.entCat !== '全部' && ent.cats.indexOf(state.entCat) === -1) return false;
      if (!query) return true;
      const haystack = [ent.name, ent.region, ent.cats.join(' ')].join(' ').toLowerCase();
      return haystack.indexOf(query) !== -1;
    });
  }

  function enterpriseCardHtml(ent) {
    const outletCount = OUTLETS.filter(function (outlet) {
      return outlet.enterpriseId === ent.id;
    }).length;
    return '<article class="card ent-card" role="button" tabindex="0" data-enterprise="' + ent.id +
      '" aria-label="查看 ' + escapeHtml(ent.name) + '">' +
      '<div class="ent-logo" style="background:' + ent.color + '">' + ent.short + '</div>' +
      '<div class="ent-body">' +
        '<div class="ent-head">' +
          '<h3>' + ent.name + '</h3>' +
          '<span class="trust"><svg class="icon icon--xs"><use href="#i-shield"/></svg>已备案（示意）</span>' +
        '</div>' +
        '<p class="ent-meta">' + ent.region + ' · ' + outletCount + ' 个网点 · ' + ent.years + '</p>' +
        '<div class="tag-row">' + ent.cats.map(function (cat) { return '<span class="tag">' + cat + '</span>'; }).join('') + '</div>' +
      '</div>' +
      '<svg class="icon ent-arrow"><use href="#i-chevron"/></svg>' +
    '</article>';
  }

  function adFeedHtml() {
    return '<div class="card ad-feed">' +
      '<div class="ad-feed__art">绿色<br>行动</div>' +
      '<div class="ad-feed__body">' +
        '<strong>校园环保行动招募中 <span class="ad-tag">广告</span></strong>' +
        '<span>示例广告 · 用于展示信息流广告位</span>' +
      '</div>' +
      '<button type="button" class="btn btn--ghost btn--sm" data-toast="原型演示：广告位展示，不投放真实广告">了解</button>' +
    '</div>';
  }

  function renderEnterprises() {
    const list = matchingEnterprises();
    const listEl = document.getElementById('enterpriseList');
    const countEl = document.getElementById('enterpriseCount');
    if (countEl) countEl.textContent = String(list.length);
    if (!listEl) return;
    if (!list.length) {
      listEl.innerHTML = '<div class="empty">没有找到匹配的企业，试试其他关键词或品类。</div>';
      return;
    }
    let html = '';
    list.forEach(function (ent, index) {
      html += enterpriseCardHtml(ent);
      if (index === 1 || (list.length === 1 && index === 0)) {
        html += adFeedHtml();
      }
    });
    listEl.innerHTML = html;
  }

  // ---------- 网点详情 ----------
  function renderOutlet(id) {
    const outlet = getOutlet(id);
    const el = document.getElementById('outletDetail');
    if (!outlet || !el) return;
    const ent = getEnterprise(outlet.enterpriseId);
    el.innerHTML =
      '<div class="detail-hero">' +
        '<div class="detail-hero__cat">' + outlet.cats.map(function (cat) {
          return '<span class="tag tag--green">' + cat + '</span>';
        }).join('') + '</div>' +
        '<h2>' + outlet.name + '</h2>' +
        '<p>' + outlet.address + '</p>' +
        '<div class="detail-hero__meta">' +
          '<span class="trust"><svg class="icon icon--xs"><use href="#i-shield"/></svg>已备案企业网点（示意）</span>' +
          '<span class="distance">距你约 ' + outlet.distance + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="section">' +
        '<div class="card info-card">' +
          infoRow('i-clock', '营业时间', outlet.hours) +
          infoRow('i-pin', '详细地址', outlet.address) +
          infoRow('i-building', '所属企业', ent ? ent.name : '') +
          infoRow('i-phone', '联系电话', ent ? ent.contact : '') +
        '</div>' +
      '</div>' +
      '<div class="section">' +
        '<div class="section-title">服务说明（示意）</div>' +
        '<div class="card"><p class="card-text">' + outlet.note + '</p></div>' +
      '</div>' +
      '<div class="section">' +
        '<div class="action-row">' +
          '<button type="button" class="btn btn--ghost" data-toast="原型演示：将唤起地图导航（实际由地图服务商提供）"><svg class="icon icon--sm"><use href="#i-nav"/></svg>导航前往</button>' +
          '<button type="button" class="btn btn--primary" data-enterprise="' + outlet.enterpriseId + '"><svg class="icon icon--sm"><use href="#i-building"/></svg>查看企业</button>' +
        '</div>' +
      '</div>' +
      '<div class="section">' +
        '<div class="card ad-slot">' +
          '<div class="ad-slot__body">' +
            '<strong>这里是一个广告推荐位 <span class="ad-tag">广告</span></strong>' +
            '<span>网点详情底部 · 示例广告位</span>' +
          '</div>' +
          '<button type="button" class="btn btn--ghost btn--sm" data-toast="原型演示：广告位展示，不投放真实广告">了解</button>' +
        '</div>' +
      '</div>' +
      '<p class="demo-note">原型演示：不产生真实导航、预约或交易；回收服务由具备资质的回收企业提供。</p>';
  }

  function infoRow(iconId, label, value) {
    return '<div class="info-row">' +
      '<span class="info-ico"><svg class="icon"><use href="#' + iconId + '"/></svg></span>' +
      '<div><label>' + label + '</label><span>' + value + '</span></div>' +
    '</div>';
  }

  // ---------- 企业详情 ----------
  function renderEnterprise(id) {
    const ent = getEnterprise(id);
    const el = document.getElementById('enterpriseDetail');
    if (!ent || !el) return;
    const outlets = OUTLETS.filter(function (outlet) {
      return outlet.enterpriseId === id;
    });

    el.innerHTML =
      '<div class="ent-hero">' +
        '<div class="ent-logo ent-logo--lg" style="background:' + ent.color + '">' + ent.short + '</div>' +
        '<h2>' + ent.name + '</h2>' +
        '<p>' + ent.region + ' · ' + ent.years + '</p>' +
        '<div class="tag-row">' + ent.cats.map(function (cat) { return '<span class="tag">' + cat + '</span>'; }).join('') + '</div>' +
        '<div class="ent-hero__meta">' +
          '<span class="trust"><svg class="icon icon--xs"><use href="#i-shield"/></svg>已备案（示意）</span>' +
          '<span class="trust"><svg class="icon icon--xs"><use href="#i-star"/></svg>' + ent.rating + ' 分（示意）</span>' +
        '</div>' +
      '</div>' +
      '<div class="section"><div class="card"><p class="card-text">' + ent.intro + '</p></div></div>' +
      '<div class="section">' +
        '<div class="section-title">资质信息（示意）</div>' +
        '<div class="card">' +
          infoRow('i-shield', '营业执照', ent.license) +
          infoRow('i-check', '经营备案', ent.filing) +
          '<p class="hint">正式上线时需展示真实、有效的资质信息，并由平台核验。</p>' +
        '</div>' +
      '</div>' +
      '<div class="section">' +
        '<div class="section-title">旗下网点 <span class="count">' + outlets.length + ' 个</span></div>' +
        '<div class="list">' +
          outlets.map(function (outlet) {
            return '<button type="button" class="outlet-row" data-outlet-detail="' + outlet.id + '">' +
              '<span class="outlet-row__dot"></span>' +
              '<span class="outlet-row__body"><strong>' + outlet.name + '</strong><small>' + outlet.address + '</small></span>' +
              '<svg class="icon icon--sm"><use href="#i-chevron"/></svg>' +
            '</button>';
          }).join('') +
        '</div>' +
        '<div style="margin-top:10px">' +
          '<button type="button" class="btn btn--ghost btn--block" data-map-enterprise="' + ent.id + '">在地图上查看</button>' +
        '</div>' +
      '</div>' +
      '<div class="section">' +
        '<div class="card ad-slot">' +
          '<div class="ad-slot__body">' +
            '<strong>校园环保行动招募中 <span class="ad-tag">广告</span></strong>' +
            '<span>企业详情底部 · 示例广告位</span>' +
          '</div>' +
          '<button type="button" class="btn btn--ghost btn--sm" data-toast="原型演示：广告位展示，不投放真实广告">了解</button>' +
        '</div>' +
      '</div>' +
      '<p class="demo-note">企业信息、资质与评分为原型示意，不构成真实认证或评价。</p>';
  }

  // ---------- 企业工作台 ----------
  function renderDashboard() {
    const outletsEl = document.getElementById('dashOutlets');
    const leadsEl = document.getElementById('dashLeads');
    if (!outletsEl || !leadsEl) return;

    const outlets = OUTLETS.filter(function (outlet) {
      return outlet.enterpriseId === 'e1';
    });

    outletsEl.innerHTML = outlets.map(function (outlet) {
      return '<div class="dash-row">' +
        '<span class="dash-dot"></span>' +
        '<div><strong>' + outlet.name + '</strong><small>' + outlet.hours + ' · ' + outlet.cats.join(' / ') + '</small></div>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-toast="原型演示：网点管理">管理</button>' +
      '</div>';
    }).join('');

    leadsEl.innerHTML = LEADS.map(function (lead) {
      return '<div class="dash-row">' +
        '<div><strong>' + lead.user + ' · ' + lead.cat + '</strong><small>' + lead.area + ' · ' + lead.time + ' · ' + lead.note + '</small></div>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-toast="原型演示：线索详情与联系">查看</button>' +
      '</div>';
    }).join('');
  }

  // ---------- 广告投放管理 ----------
  function renderCampaigns() {
    const el = document.getElementById('campaignList');
    if (!el) return;
    if (!campaigns.length) {
      el.innerHTML = '<div class="empty">还没有投放计划。</div>';
      return;
    }
    el.innerHTML = campaigns.map(function (campaign) {
      const slot = AD_SLOTS.find(function (item) { return item.id === campaign.slot; }) || AD_SLOTS[0];
      return '<article class="card campaign">' +
        '<div class="campaign__head">' +
          '<strong>' + escapeHtml(campaign.name) + '</strong>' +
          '<span class="status status--' + campaign.status + '">' + campaign.statusText + '</span>' +
        '</div>' +
        '<p class="campaign__meta">' + slot.name + ' · ' + campaign.date + '</p>' +
        '<div class="campaign__stats">' +
          '<div><span>曝光</span><strong>' + campaign.exposure + '</strong></div>' +
          '<div><span>点击</span><strong>' + campaign.clicks + '</strong></div>' +
          '<div><span>消耗</span><strong>' + campaign.spend + '</strong></div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function renderSlots() {
    const el = document.getElementById('slotList');
    if (!el) return;
    el.innerHTML = AD_SLOTS.map(function (slot) {
      return '<label class="slot-option">' +
        '<input type="radio" name="slot" value="' + slot.id + '"' + (slot.id === state.selectedSlot ? ' checked' : '') + '>' +
        '<span class="slot-option__check"></span>' +
        '<span class="slot-option__body">' +
          '<span class="slot-option__top"><strong>' + slot.name + '</strong><em>' + slot.price + '</em></span>' +
          '<span class="slot-option__desc">' + slot.desc + ' · ' + slot.estimate + '</span>' +
        '</span>' +
      '</label>';
    }).join('');
  }

  function updateAdPreview() {
    const el = document.getElementById('adPreview');
    if (!el) return;
    const titleInput = document.getElementById('adTitle');
    const copyInput = document.getElementById('adCopy');
    const title = (titleInput && titleInput.value.trim()) || '你的广告标题';
    const copy = (copyInput && copyInput.value.trim()) || '这里展示广告文案，投放后会标注“广告”标识。';
    const slot = AD_SLOTS.find(function (item) { return item.id === state.selectedSlot; }) || AD_SLOTS[0];
    const artLabel = slot.id === 'home' ? '横幅' : slot.id === 'feed' ? '信息流' : '推荐位';
    el.innerHTML =
      '<div class="ad-preview__inner">' +
        '<div class="ad-preview__art">' + artLabel + '<br>广告位</div>' +
        '<div class="ad-preview__text">' +
          '<strong>' + escapeHtml(title) + ' <span class="ad-tag">广告</span></strong>' +
          '<span>' + escapeHtml(copy) + '</span>' +
        '</div>' +
        '<svg class="icon icon--sm"><use href="#i-chevron"/></svg>' +
      '</div>';
  }

  // ---------- 投放数据 ----------
  function renderChart() {
    const el = document.getElementById('adChart');
    if (!el) return;
    const max = Math.max.apply(null, AD_TREND.map(function (item) { return item.value; }));
    el.innerHTML = AD_TREND.map(function (item) {
      const height = Math.round((item.value / max) * 100);
      return '<div class="chart__col">' +
        '<span class="chart__val">' + item.value.toFixed(1) + 'k</span>' +
        '<div class="chart__bar-wrap"><div class="chart__bar" style="height:' + height + '%"></div></div>' +
        '<span class="chart__day">' + item.day + '</span>' +
      '</div>';
    }).join('');
  }

  // ---------- 事件绑定 ----------
  document.addEventListener('click', function (event) {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const tabEl = target.closest('.tab');
    if (tabEl) {
      go(tabEl.dataset.tab, {}, true);
      return;
    }

    const markerEl = target.closest('[data-marker]');
    if (markerEl) {
      selectOutlet(markerEl.dataset.marker);
      return;
    }

    const outletDetailEl = target.closest('[data-outlet-detail]');
    if (outletDetailEl) {
      go('outlet', { id: outletDetailEl.dataset.outletDetail });
      return;
    }

    const mapEntEl = target.closest('[data-map-enterprise]');
    if (mapEntEl) {
      const entId = mapEntEl.dataset.mapEnterprise;
      state.activeCat = '全部';
      state.mapSearch = '';
      const input = document.getElementById('mapSearch');
      if (input) input.value = '';
      const first = OUTLETS.find(function (outlet) { return outlet.enterpriseId === entId; });
      state.selectedOutlet = first ? first.id : null;
      renderChips('mapChips', state.activeCat, 'map');
      refreshMap();
      go('map', {}, true);
      return;
    }

    const chipEl = target.closest('[data-chip]');
    if (chipEl) {
      const type = chipEl.dataset.chip;
      const cat = chipEl.dataset.cat;
      if (type === 'map') {
        state.activeCat = cat;
        renderChips('mapChips', cat, 'map');
        refreshMap();
      } else {
        state.entCat = cat;
        renderChips('entChips', cat, 'ent');
        renderEnterprises();
      }
      return;
    }

    const enterpriseEl = target.closest('[data-enterprise]');
    if (enterpriseEl) {
      go('enterprise', { id: enterpriseEl.dataset.enterprise });
      return;
    }

    const toastEl = target.closest('[data-toast]');
    if (toastEl) {
      toast(toastEl.dataset.toast);
      return;
    }

    const backEl = target.closest('[data-back]');
    if (backEl) {
      back();
      return;
    }

    const goEl = target.closest('[data-go]');
    if (goEl) {
      const dest = goEl.dataset.go;
      if (ROOT_SCREENS.indexOf(dest) !== -1) {
        go(dest, {}, true);
      } else {
        go(dest);
      }
      return;
    }

    const resetEl = target.closest('.js-reset');
    if (resetEl) {
      window.location.reload();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const active = document.activeElement;
    if (!active) return;
    if (active.matches && active.matches('.ent-card')) {
      event.preventDefault();
      active.click();
    }
  });

  // ---------- 页面事件与初始化 ----------
  function bindById(id, type, handler) {
    const el = document.getElementById(id);
    if (el) el.addEventListener(type, handler);
  }

  const page = document.body.dataset.page || 'user';

  if (page === 'user') {
    bindById('mapSearch', 'input', function (event) {
      state.mapSearch = event.target.value;
      refreshMap();
    });
    bindById('entSearch', 'input', function (event) {
      state.entSearch = event.target.value;
      renderEnterprises();
    });
  }

  if (page === 'enterprise') {
    bindById('onboardingForm', 'submit', function (event) {
      event.preventDefault();
      const form = event.currentTarget;
      const name = form.elements.name.value.trim();
      const credit = form.elements.credit.value.trim();
      const contact = form.elements.contact.value.trim();
      const phone = form.elements.phone.value.trim();
      const promised = form.elements.promise.checked;
      if (!name || !credit || !contact || !phone) {
        toast('请完整填写必填信息');
        return;
      }
      if (!promised) {
        toast('请勾选真实性承诺');
        return;
      }
      go('enterprise-onboarding-success');
    });
  }

  if (page === 'advertiser') {
    bindById('adTitle', 'input', updateAdPreview);
    bindById('adCopy', 'input', updateAdPreview);
    bindById('slotList', 'change', function (event) {
      if (event.target && event.target.name === 'slot') {
        state.selectedSlot = event.target.value;
        updateAdPreview();
      }
    });
    bindById('adForm', 'submit', function (event) {
      event.preventDefault();
      const form = event.currentTarget;
      const title = form.elements.title.value.trim();
      const promised = document.getElementById('adPromise').checked;
      if (!title) {
        toast('请填写广告标题');
        return;
      }
      if (!promised) {
        toast('请勾选广告合规承诺');
        return;
      }
      const slot = AD_SLOTS.find(function (item) { return item.id === state.selectedSlot; }) || AD_SLOTS[0];
      campaigns.unshift({
        name: title,
        slot: slot.id,
        status: 'review',
        statusText: '审核中',
        date: '12/16–12/31',
        exposure: '—',
        clicks: '—',
        spend: '¥0'
      });
      renderCampaigns();
      go('ad-create-success');
    });
    bindById('newCampaign', 'click', function () {
      go('ad-create');
    });
  }

  // ---------- 初始化 ----------
  function init() {
    if (page === 'user') {
      renderChips('mapChips', state.activeCat, 'map');
      renderChips('entChips', state.entCat, 'ent');
      refreshMap();
      renderEnterprises();
    } else if (page === 'enterprise') {
      renderDashboard();
    } else if (page === 'advertiser') {
      renderCampaigns();
      renderSlots();
      updateAdPreview();
      renderChart();
    }

    const defaultScreen = page === 'enterprise' ? 'enterprise-home' : page === 'advertiser' ? 'advertiser-home' : 'map';
    const hashScreen = (window.location.hash || '').replace(/^#/, '');
    const hashMap = {
      enterprises: 'enterprises',
      'enterprise-onboarding': 'enterprise-onboarding',
      'enterprise-dashboard': 'enterprise-dashboard',
      'ad-campaigns': 'ad-campaigns',
      'ad-dashboard': 'ad-dashboard'
    };
    const initial = (hashScreen && hashMap[hashScreen] && screens[hashMap[hashScreen]]) ? hashMap[hashScreen] : defaultScreen;
    go(initial, {}, true);
  }

  init();
})();
