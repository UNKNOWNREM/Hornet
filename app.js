/* ══════════════════════════════════════════════════════════════
   SPECIES DATA
══════════════════════════════════════════════════════════════ */

const SPECIES = [
  {
    id: 'bicolor',
    name: '黑腹虎頭蜂',
    latin: 'Vespa bicolor',
    badgeChar: '黑',
    badgeBg: '#252525',
    badgeColor: '#FFFFFF',
    danger: 3,
    dangerLabel: '危急',
    dangerType: 'red',
    size: '2.5–3.0 cm',
    colorDesc: '黑頭黃腹',
    habitat: '低海拔山區',
    season: '5–10 月',
    img: '../images/generated-1774188976034.png',
    morphology: '黑腹虎頭蜂體型全黑，胸部黑色帶黃素質，後部有明顯黃澤棲條紋，末端數節金黃。蜂巢多建於地下或坑洞，溼暖氣候下活躍性高。攻擊蜂巢巢域範圍極大，為台灣每年螫傷案列較多之物種，攻擊性極大，分布遍及全台。',
    rules: [
      '保持冷靜，不要揮舞手臂',
      '緩慢後退，勿奔跑逃離',
      '若遭群攻立即撥打 119',
    ],
  },
  {
    id: 'mandarinia',
    name: '中華大虎頭蜂',
    latin: 'Vespa mandarinia',
    badgeChar: '中',
    badgeBg: '#C47D10',
    badgeColor: '#FFFFFF',
    danger: 2,
    dangerLabel: '侵犯行為',
    dangerType: 'orange',
    size: '3.0–3.5 cm',
    colorDesc: '黃頭黑腹',
    habitat: '低中海拔',
    season: '4–10 月',
    img: '../images/generated-1774187740948.png',
    morphology: '台灣體型最大的虎頭蜂，頭部明顯橘黃色，胸部黑色帶深棕，腹部黑色帶黃橙斑紋。蜂后多建於地下或樹洞，攻擊性為台灣蜂種中較強者，受刺激時十分兇猛，每年造成數起螫傷甚至死亡事件。',
    rules: [
      '保持冷靜，不要揮舞手臂',
      '請勿靠近蜂巢 10 公尺內',
      '遭受攻擊立即撥打 119',
    ],
  },
  {
    id: 'affinis',
    name: '黃腰虎頭蜂',
    latin: 'Vespa affinis',
    badgeChar: '腰',
    badgeBg: '#C47D10',
    badgeColor: '#FFFFFF',
    danger: 3,
    dangerLabel: '危急',
    dangerType: 'red',
    size: '2.0–2.5 cm',
    colorDesc: '黑身黃腰',
    habitat: '平地低海拔',
    season: '全年',
    img: '../images/generated-1774188998324.png',
    morphology: '腰部第 2 腹節明顯黃色，其餘部位黑色。常見於都市及郊外，在建築物陰涼處或灌叢築巢，通常為下垂式蜂巢，攻擊性極強，為台灣最常見的城市蜂種之一，全年均可見到活動。',
    rules: [
      '保持冷靜，不要揮舞手臂',
      '緩慢後退，切勿奔跑',
      '若遭群攻立即撥打 119',
    ],
  },
  {
    id: 'velutina',
    name: '黃跗虎頭蜂',
    latin: 'Vespa velutina',
    badgeChar: '跗',
    badgeBg: '#B87010',
    badgeColor: '#FFFFFF',
    danger: 2,
    dangerLabel: '危急',
    dangerType: 'red',
    size: '1.8–2.5 cm',
    colorDesc: '暗橙黃足',
    habitat: '平地至山區',
    season: '3–11 月',
    img: '../images/generated-1774189025696.png',
    morphology: '體色暗褐近黑色，足部末端黃色為識別特徵，腹部各節有橙黃色細帶，為台灣分布最廣的虎頭蜂之一。築巢常見於屋簷、樹叢或地下，攻擊性強，近年入侵歐洲造成生態問題。',
    rules: [
      '保持冷靜，不要揮舞手臂',
      '勿穿鮮豔花色衣物進入山區',
      '若遭群攻立即撥打 119',
    ],
  },
  {
    id: 'tropica',
    name: '擬大虎頭蜂',
    latin: 'Vespa tropica',
    badgeChar: '擬',
    badgeBg: '#3A6B45',
    badgeColor: '#FFFFFF',
    danger: 2,
    dangerLabel: '注意',
    dangerType: 'orange',
    size: '2.2–3.0 cm',
    colorDesc: '黑腹黃環',
    habitat: '低海拔山區',
    season: '4–10 月',
    img: '../images/generated-1774189050096.png',
    morphology: '外觀類似中華大虎頭蜂，腹部黑色帶黃橙色環節，體型稍小。喜於地下或朽木中築巢，攻擊性中等，遇刺激時反應激烈，被螫後毒素量較大。',
    rules: [
      '保持冷靜，不要揮舞手臂',
      '保持適當距離，勿靠近觀察',
      '若被螫傷應盡速就醫',
    ],
  },
  {
    id: 'polistes',
    name: '棕長腳蜂',
    latin: 'Polistes rothneyi',
    badgeChar: '棕',
    badgeBg: '#7B3F1A',
    badgeColor: '#FFFFFF',
    danger: 1,
    dangerLabel: '低危',
    dangerType: 'green',
    size: '1.5–2.0 cm',
    colorDesc: '棕紅細腰',
    habitat: '平地市區',
    season: '全年',
    img: '../images/generated-1774189106083.png',
    morphology: '體型修長，棕紅色或深褐色，腰部極細為其特徵。常見於屋簷、窗框及植物葉片背面築巢，為開放式小型蜂巢。攻擊性相對低，但受干擾時仍會螫人，對過敏體質者仍須注意。',
    rules: [
      '保持冷靜，勿驚擾蜂巢',
      '若蜂巢在活動範圍內，請聯絡消防局',
      '被螫後以清水清洗傷口，如有不適就醫',
    ],
  },
  {
    id: 'ducalis',
    name: '姬虎頭蜂',
    latin: 'Vespa ducalis',
    badgeChar: '姬',
    badgeBg: '#4A3580',
    badgeColor: '#FFFFFF',
    danger: 2,
    dangerLabel: '注意',
    dangerType: 'orange',
    size: '2.0–2.8 cm',
    colorDesc: '黑腹橙紋',
    habitat: '中高海拔山區',
    season: '5–10 月',
    img: '../images/generated-1774189128219.png',
    morphology: '姬虎頭蜂腹部黑色帶橙黃色條紋，外型與黑腹虎頭蜂相似但體型略小。主要分布於中高海拔山區，攻擊性中等，因棲地較偏僻，與人類接觸機會相對較少，但登山健行者需特別留意。',
    rules: [
      '登山時穿著長袖長褲減少裸露皮膚',
      '遇到蜂群時原地靜止，勿揮舞驅趕',
      '若被螫傷立即離開現場並就醫',
    ],
  },
];

/* ══════════════════════════════════════════════════════════════
   STATE
══════════════════════════════════════════════════════════════ */

let currentScreen = 'splash';
let prevScreen    = 'home';

const checkStates = { 1: true, 2: true, 3: false, 4: false };

/* ══════════════════════════════════════════════════════════════
   TAB DEFINITIONS & ICONS
══════════════════════════════════════════════════════════════ */

const TABS = [
  { id: 'home',      label: '首頁', icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 9l9-7 9 7v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>` },
  { id: 'learn',     label: '學習', icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>` },
  { id: 'emergency', label: '發生', sos: true },
  { id: 'prevent',   label: '預防', icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="9 12 11 14 15 10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>` },
  { id: 'profile',   label: '個人', icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="1.8"/></svg>` },
];

const SOS_ICON = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14H12L11 22L20 10H12L13 2Z" fill="currentColor"/></svg>`;

/* ══════════════════════════════════════════════════════════════
   RENDER TAB BARS
══════════════════════════════════════════════════════════════ */

function renderTabBars() {
  document.querySelectorAll('.tab-bar').forEach(nav => {
    const active = nav.dataset.active;
    nav.innerHTML = '';

    TABS.forEach(tab => {
      if (tab.sos) {
        const btn = document.createElement('button');
        btn.className = 'tab-sos' + (active === 'emergency' ? ' active' : '');
        btn.onclick = () => goTo('emergency');
        btn.innerHTML = `<div class="tab-sos-ring">${SOS_ICON}</div><span class="tab-label">${tab.label}</span>`;
        nav.appendChild(btn);
      } else {
        const btn = document.createElement('button');
        btn.className = 'tab-item' + (active === tab.id ? ' active' : '');
        btn.onclick = () => goTo(tab.id);
        btn.innerHTML = `${tab.icon}<span class="tab-label">${tab.label}</span>`;
        nav.appendChild(btn);
      }
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   CARD STACK
══════════════════════════════════════════════════════════════ */

// Circular deck — top card is index 0
let deck = [...SPECIES];
let hintDismissed = false;

// Behind-card transforms: index 0 = top, 1 = 2nd, 2 = 3rd
// tx 讓後面的卡片向側邊偏移，露出邊緣提示用戶
const STACK_TRANSFORMS = [
  { rotate:  0,  scale: 1,    tx:   0, ty:  0, opacity: 1    },
  { rotate:  5,  scale: 0.94, tx:  14, ty: 12, opacity: 0.88 },
  { rotate: -6,  scale: 0.88, tx: -16, ty: 20, opacity: 0.78 },
];

function makeTransform({ rotate, scale, tx, ty }) {
  return `translate(${tx}px, ${ty}px) rotate(${rotate}deg) scale(${scale})`;
}

function cardHTML(s) {
  const tris = [1,2,3].map(i =>
    `<span class="${i <= s.danger ? 'tri-full' : 'tri-empty'}">▲</span>`
  ).join('');
  return `
    <img class="cc-img" src="${s.img}" alt="${s.name}" loading="eager">
    <div class="cc-gradient"></div>
    <div class="cc-badge" style="background:${s.badgeBg};color:${s.badgeColor}">${s.badgeChar}</div>
    <div class="cc-danger-badge ${s.dangerType}"><span class="db-label">⚠ ${s.dangerLabel}</span></div>
    <div class="cc-info">
      <div class="cc-triangles">${tris}</div>
      <div class="cc-name">${s.name}</div>
      <div class="cc-latin">${s.latin}</div>
    </div>
    <div class="swipe-label swipe-label-left">← 上一張</div>
    <div class="swipe-label swipe-label-right">下一張 →</div>`;
}

function renderStack() {
  const stackEl  = document.getElementById('card-stack');
  const counterEl = document.getElementById('stack-counter');
  if (!stackEl) return;

  // Render 3 cards (back to front so top card is last child)
  const count = Math.min(3, deck.length);
  const html = [];
  for (let i = count - 1; i >= 0; i--) {
    const t = STACK_TRANSFORMS[i];
    html.push(`
      <div class="stack-card" data-idx="${i}" data-id="${deck[i].id}"
           style="z-index:${10 - i};transform:${makeTransform(t)};opacity:${t.opacity}">
        ${cardHTML(deck[i])}
      </div>`);
  }
  stackEl.innerHTML = html.join('');

  // Counter
  const pos = SPECIES.findIndex(s => s.id === deck[0].id) + 1;
  if (counterEl) counterEl.textContent = `${pos} / ${SPECIES.length}`;

  // Attach drag to top card
  const topCard = stackEl.querySelector('[data-idx="0"]');
  if (topCard) attachDrag(topCard);

  // Wiggle hint on first render
  if (!hintDismissed) {
    setTimeout(() => {
      const c = stackEl.querySelector('[data-idx="0"]');
      if (c) {
        c.classList.add('wiggle');
        c.addEventListener('animationend', () => c.classList.remove('wiggle'), { once: true });
      }
    }, 1200);
  }
}

/* ── Drag / Throw ────────────────────────────────────── */

function attachDrag(card) {
  let startX = 0, startY = 0, dragging = false, moved = false;

  card.addEventListener('pointerdown', e => {
    dragging = true;
    moved    = false;
    startX   = e.clientX;
    startY   = e.clientY;
    card.setPointerCapture(e.pointerId);
    card.classList.add('no-transition');
  });

  card.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 4) moved = true;

    const rot = dx * 0.07;
    card.style.transform = `translateX(${dx}px) translateY(${Math.abs(dx) * 0.04}px) rotate(${rot}deg)`;

    // Fade in directional label
    const ratio = Math.min(Math.abs(dx) / 80, 1);
    card.querySelector('.swipe-label-left').style.opacity  = dx < 0 ? ratio : 0;
    card.querySelector('.swipe-label-right').style.opacity = dx > 0 ? ratio : 0;
  });

  card.addEventListener('pointerup', e => {
    if (!dragging) return;
    dragging = false;
    card.classList.remove('no-transition');

    const dx = e.clientX - startX;

    if (Math.abs(dx) > 75) {
      throwCard(card, dx > 0);
    } else {
      // Spring back
      card.style.transform = makeTransform(STACK_TRANSFORMS[0]);
      card.querySelectorAll('.swipe-label').forEach(l => l.style.opacity = 0);
      if (!moved) openSpecies(card.dataset.id); // tap = open detail
    }
  });

  card.addEventListener('pointercancel', () => {
    dragging = false;
    card.classList.remove('no-transition');
    card.style.transform = makeTransform(STACK_TRANSFORMS[0]);
  });
}

function throwCard(card, toRight) {
  // Dismiss hint after first swipe
  if (!hintDismissed) {
    hintDismissed = true;
    document.getElementById('stack-hint')?.classList.add('hidden');
  }

  card.classList.add('throwing');
  card.style.transform = `translateX(${toRight ? 120 : -120}%) rotate(${toRight ? 28 : -28}deg)`;
  card.style.opacity   = '0';

  setTimeout(() => {
    // Cycle deck: move top card to back
    deck.push(deck.shift());
    renderStack();
  }, 460);
}

/* ══════════════════════════════════════════════════════════════
   NAVIGATION
══════════════════════════════════════════════════════════════ */

function goTo(screenId) {
  if (screenId === currentScreen) return;
  const oldEl = document.getElementById('screen-' + currentScreen);
  const newEl = document.getElementById('screen-' + screenId);
  if (!newEl) return;

  oldEl?.classList.remove('active');
  newEl.classList.add('active');
  prevScreen    = currentScreen;
  currentScreen = screenId;
}

function startApp() { goTo('home'); }

function goBack()   { goTo(prevScreen); }

/* ══════════════════════════════════════════════════════════════
   SPECIES DETAIL
══════════════════════════════════════════════════════════════ */

function openSpecies(id) {
  const s = SPECIES.find(x => x.id === id);
  if (!s) return;

  const content = document.getElementById('species-detail-content');
  content.scrollTop = 0;

  content.innerHTML = `
    <div class="detail-hero">
      <img src="${s.img}" alt="${s.name}" loading="lazy">
    </div>
    <div class="detail-body">
      <div class="detail-name-row">
        <div class="detail-cn-name">${s.name}</div>
        <div class="danger-badge ${s.dangerType}">
          <span class="db-icon">⚠</span>
          <span class="db-label">${s.dangerLabel}</span>
        </div>
      </div>
      <div class="detail-latin">${s.latin}</div>

      <div class="section-label"><span class="section-label-text">基本資訊 BASIC INFO</span></div>
      <div class="info-grid">
        <div class="info-cell">
          <div class="info-cell-key">體長</div>
          <div class="info-cell-val">${s.size}</div>
        </div>
        <div class="info-cell">
          <div class="info-cell-key">顏色特徵</div>
          <div class="info-cell-val">${s.colorDesc}</div>
        </div>
        <div class="info-cell">
          <div class="info-cell-key">棲息地</div>
          <div class="info-cell-val">${s.habitat}</div>
        </div>
        <div class="info-cell">
          <div class="info-cell-key">活動月份</div>
          <div class="info-cell-val">${s.season}</div>
        </div>
      </div>

      <div class="section-label"><span class="section-label-text">形態特徵 MORPHOLOGY</span></div>
      <p class="morphology-text">${s.morphology}</p>

      <div class="section-label"><span class="section-label-text">遭遇守則 SAFETY RULES</span></div>
      <div class="rules-list">
        ${s.rules.map((r, i) => `
          <div class="rule-item">
            <div class="rule-num">${i + 1}</div>
            <div class="rule-text">${r}</div>
          </div>`).join('')}
      </div>
    </div>`;

  prevScreen = currentScreen;
  goTo('species');
}

/* ══════════════════════════════════════════════════════════════
   CHECKLIST
══════════════════════════════════════════════════════════════ */

function updateProgress() {
  const keys  = Object.keys(checkStates);
  const done  = keys.filter(k => checkStates[k]).length;
  const total = keys.length;
  const pct   = (done / total) * 100;

  const fill  = document.getElementById('progress-fill');
  const label = document.getElementById('progress-label');
  if (fill)  fill.style.width = pct + '%';
  if (label) label.textContent = `${done} / ${total}`;
}

function toggleCheck(id) {
  checkStates[id] = !checkStates[id];
  const box  = document.getElementById('chk-' + id);
  const item = document.querySelector(`.check-item[data-id="${id}"]`);

  if (checkStates[id]) {
    box?.classList.add('checked');
    item?.classList.add('done');
  } else {
    box?.classList.remove('checked');
    item?.classList.remove('done');
  }
  updateProgress();
}

function completeAll() {
  Object.keys(checkStates).forEach(id => {
    checkStates[id] = true;
    document.getElementById('chk-' + id)?.classList.add('checked');
    document.querySelector(`.check-item[data-id="${id}"]`)?.classList.add('done');
  });
  updateProgress();
}

/* ══════════════════════════════════════════════════════════════
   EMERGENCY
══════════════════════════════════════════════════════════════ */

function call119() {
  if (confirm('確定撥打 119 緊急救援？')) {
    window.location.href = 'tel:119';
  }
}

function expandScenario(card) {
  card.style.transition = 'opacity 0.12s';
  card.style.opacity = '0.6';
  setTimeout(() => { card.style.opacity = ''; }, 200);
}

/* ══════════════════════════════════════════════════════════════
   INIT
══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  renderStack();
  renderTabBars();
  updateProgress();
});
