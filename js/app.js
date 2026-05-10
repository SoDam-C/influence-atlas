// ===== CONFIG =====
const RELATION_TYPES = {
  blood:     { label: '血缘', labelEn: 'Blood',      color: '#e74c3c', lineStyle: 'solid' },
  power:     { label: '权力', labelEn: 'Power',      color: '#e67e22', lineStyle: 'solid' },
  capital:   { label: '资本', labelEn: 'Capital',    color: '#2ecc71', lineStyle: 'dashed' },
  social:    { label: '社会', labelEn: 'Social',     color: '#3498db', lineStyle: 'dotted' },
  ideology:  { label: '意识形态', labelEn: 'Ideology', color: '#9b59b6', lineStyle: 'dashed' },
  media:     { label: '媒体', labelEn: 'Media',      color: '#f39c12', lineStyle: 'solid' }
};

const SUBTYPE_LABELS = {
  family: '家族', marriage: '婚姻', alliance: '同盟', subordinate: '从属',
  appointment: '任命', former_ally: '前盟友', patron_client: '庇护-依附',
  co_founder: '联合创始', co_investment: '共同投资', investment: '投资',
  donor: '金主', peer: '同侪', competition: '竞争', regulatory: '监管',
  institutional: '机构传承', opposition: '对立', political_ally: '政治盟友',
  mentor: '导师', thinktank_network: '智库网络', paypal_mafia: 'PayPal帮',
  stanford: '斯坦福网络', propaganda: '舆论塑造'
};

const GROUP_TYPE_LABELS = {
  political: '政治', family: '家族', corporate: '企业', network: '网络',
  academic: '学术', finance: '金融', energy: '能源', thinktank: '智库',
  media: '媒体', crypto: '加密货币'
};

const GROUP_TYPE_ICONS = {
  political: '\u{1F3DB}\uFE0F',  // 🏛️
  family: '\u{1F46A}',            // 👪
  corporate: '\u{1F3E2}',         // 🏢
  network: '\u{1F517}',           // 🔗
  academic: '\u{1F393}',          // 🎓
  finance: '\u{1F4B0}',           // 💰
  energy: '\u{26FD}',             // ⛽
  thinktank: '\u{1F4DA}',         // 📚
  media: '\u{1F4FA}',             // 📺
  crypto: '\u{20BF}'              // ₿
};

// ===== EVIDENCE & CONFIDENCE =====
const CONFIDENCE_LABELS = {
  high: { label: '高可信度', color: '#2ecc71' },
  medium: { label: '中可信度', color: '#f39c12' },
  low: { label: '低可信度', color: '#e74c3c' }
};

// ===== SECTOR LABELS (Revolving Door) =====
const SECTOR_LABELS = {
  government: '政府', finance: '金融', tech: '科技', energy: '能源',
  media: '媒体', thinktank: '智库', military: '军事', law: '法律',
  academic: '学术', other: '其他'
};
const SECTOR_COLORS = {
  government: '#e74c3c', finance: '#2ecc71', tech: '#3498db', energy: '#e67e22',
  media: '#f39c12', thinktank: '#9b59b6', military: '#95a5a6', law: '#1abc9c',
  academic: '#2980b9', other: '#6a6a80'
};

// ===== GEOGRAPHIC ZONES =====
const ZONES = {
  silicon_valley: { name: '硅谷', nameEn: 'Silicon Valley', cx: 180, cy: 210, r: 120, color: '#3498db', desc: '科技权力中心' },
  new_york:       { name: '纽约', nameEn: 'New York City',   cx: 780, cy: 170, r: 120, color: '#f39c12', desc: '金融·媒体权力中心' },
  washington:     { name: '华盛顿', nameEn: 'Washington DC',  cx: 740, cy: 285, r: 100, color: '#e74c3c', desc: '政治权力中心' },
  texas:          { name: '德州', nameEn: 'Texas',           cx: 420, cy: 415, r: 90,  color: '#27ae60', desc: '能源权力中心' },
  los_angeles:    { name: '洛杉矶', nameEn: 'Los Angeles',    cx: 130, cy: 355, r: 70,  color: '#e67e22', desc: '娱乐·媒体' },
  chicago:        { name: '芝加哥', nameEn: 'Chicago',        cx: 520, cy: 175, r: 60,  color: '#9b59b6', desc: '中西部' },
  international:  { name: '国际', nameEn: 'International',    cx: 920, cy: 435, r: 65,  color: '#1abc9c', desc: '跨国势力' }
};

const PERSON_ZONES = {
  p_trump: 'washington',
  p_musk: 'silicon_valley',
  p_thiel: 'silicon_valley',
  p_vance: 'washington',
  p_kushner: 'new_york',
  p_ivanka: 'new_york',
  p_rfj: 'washington',
  p_sacks: 'silicon_valley',
  p_andreessen: 'silicon_valley',
  p_altman: 'silicon_valley',
  p_hoffman: 'silicon_valley',
  p_luckey: 'silicon_valley',
  p_dimon: 'new_york',
  p_fink: 'new_york',
  p_schwarzman: 'new_york',
  p_hamm: 'texas',
  p_rockefeller_d: 'new_york',
  p_rice: 'washington',
  p_koch_d: 'texas',
  p_murdoch: 'new_york',
  p_zuckerberg: 'silicon_valley',
  p_bannon: 'washington',
  p_soros: 'new_york',
  p_gabbard: 'washington',
  p_ramaswamy: 'silicon_valley',
  p_grove: 'silicon_valley',
  p_kissinger: 'new_york',
  p_schmidt: 'silicon_valley',
  p_bezos: 'silicon_valley',
  p_karp: 'silicon_valley',
  p_singer: 'new_york',
  p_biden: 'washington',
  p_obama: 'washington',
  p_powell: 'washington',
  p_yellen: 'washington',
  p_gates: 'silicon_valley',
  p_ellison: 'silicon_valley',
  p_cook: 'silicon_valley',
  p_pichai: 'silicon_valley',
  p_huang: 'silicon_valley',
  p_dorsey: 'silicon_valley',
  p_pompeo: 'washington',
  p_mcconnell: 'washington',
  p_pelosi: 'washington',
  p_parker: 'silicon_valley',
  p_page: 'silicon_valley',
  p_benioff: 'silicon_valley',
  p_dalio: 'new_york',
  p_murdoch_sr: 'new_york',
  p_ackman: 'new_york',
};

// Seeded random for consistent positions
function seededRandom(seed) {
  let x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function calculateGeoPositions() {
  const positions = {};
  const zoneMembers = {};
  for (const [pid, zoneId] of Object.entries(PERSON_ZONES)) {
    if (!zoneMembers[zoneId]) zoneMembers[zoneId] = [];
    zoneMembers[zoneId].push(pid);
  }

  for (const [zoneId, members] of Object.entries(zoneMembers)) {
    const zone = ZONES[zoneId];
    const count = members.length;
    const spread = Math.min(zone.r * 0.65, 28 + count * 6);

    members.forEach((pid, i) => {
      const seed = pid.charCodeAt(3) * 100 + pid.charCodeAt(4);
      const angle = (i / count) * Math.PI * 2 - Math.PI / 2 + seededRandom(seed) * 0.4;
      const r = count === 1 ? 0 : spread * (0.55 + seededRandom(seed + 1) * 0.45);
      positions[pid] = {
        x: zone.cx + Math.cos(angle) * r,
        y: zone.cy + Math.sin(angle) * r
      };
    });
  }
  return positions;
}

function calculateGroupLayout() {
  const positions = {};
  const topGroups = allData.groups.filter(g => !g.parentId);
  const cx = 500, cy = 320, spread = 340;

  topGroups.forEach((g, i) => {
    const angle = (i / topGroups.length) * Math.PI * 2 - Math.PI / 2;
    const gcx = cx + Math.cos(angle) * spread;
    const gcy = cy + Math.sin(angle) * spread;

    const subIds = [g.id];
    allData.groups.forEach(sg => { if (sg.parentId === g.id) subIds.push(sg.id); });
    const members = allData.people.filter(p => (p.groupIds || []).some(gid => subIds.includes(gid)));
    const r = Math.max(70, Math.min(130, 30 + members.length * 10));

    members.forEach((m, j) => {
      const ma = (j / members.length) * Math.PI * 2 - Math.PI / 2 + seededRandom(m.name.charCodeAt(0)) * 0.5;
      const mr = members.length === 1 ? 0 : r * (0.5 + seededRandom(m.name.charCodeAt(1)) * 0.5);
      positions[m.id] = { x: gcx + Math.cos(ma) * mr, y: gcy + Math.sin(ma) * mr };
    });
  });
  return positions;
}

function calculateClusterLayout(viewId) {
  // Group people by their active connections in this view
  const view = VIEWS.find(v => v.id === viewId);
  if (!view || !view.activeTypes) return calculateGroupLayout();

  const types = new Set(view.activeTypes);
  const activeRelations = allData.relations.filter(r => types.has(r.type));

  // Find connected components
  const adj = {};
  allData.people.forEach(p => adj[p.id] = new Set());
  activeRelations.forEach(r => {
    if (adj[r.source]) adj[r.source].add(r.target);
    if (adj[r.target]) adj[r.target].add(r.source);
  });

  const visited = new Set();
  const clusters = [];
  allData.people.forEach(p => {
    if (visited.has(p.id)) return;
    const cluster = [];
    const queue = [p.id];
    visited.add(p.id);
    while (queue.length) {
      const cur = queue.shift();
      cluster.push(cur);
      adj[cur].forEach(nb => {
        if (!visited.has(nb)) { visited.add(nb); queue.push(nb); }
      });
    }
    clusters.push(cluster);
  });

  const positions = {};
  const cx = 500, cy = 300, clusterSpread = 250;

  clusters.forEach((cluster, ci) => {
    const angle = (ci / clusters.length) * Math.PI * 2 - Math.PI / 2;
    const ccx = cx + Math.cos(angle) * clusterSpread;
    const ccy = cy + Math.sin(angle) * clusterSpread;
    const r = Math.max(40, Math.min(80, 15 + cluster.length * 6));

    cluster.forEach((pid, pi) => {
      const pa = (pi / cluster.length) * Math.PI * 2 - Math.PI / 2 + seededRandom(pid.charCodeAt(3)) * 0.5;
      const pr = cluster.length === 1 ? 0 : r * (0.5 + seededRandom(pid.charCodeAt(4)) * 0.5);
      positions[pid] = { x: ccx + Math.cos(pa) * pr, y: ccy + Math.sin(pa) * pr };
    });
  });
  return positions;
}

function calculateHierarchyLayout() {
  // Trump at center, power relations define hierarchy
  const positions = {};
  const cx = 500, cy = 300;

  // Ring 0: Trump
  positions['p_trump'] = { x: cx, y: cy };

  // Ring 1: Direct appointments/allies
  const ring1 = ['p_vance', 'p_rfj', 'p_gabbard', 'p_sacks', 'p_ramaswamy', 'p_musk'];
  const ring1r = 180;
  ring1.forEach((pid, i) => {
    const a = (i / ring1.length) * Math.PI * 2 - Math.PI / 2;
    positions[pid] = { x: cx + Math.cos(a) * ring1r, y: cy + Math.sin(a) * ring1r };
  });

  // Ring 2: Key allies and donors
  const ring2 = ['p_thiel', 'p_schwarzman', 'p_hamm', 'p_singer', 'p_bannon', 'p_kushner', 'p_ivanka'];
  const ring2r = 350;
  ring2.forEach((pid, i) => {
    const a = (i / ring2.length) * Math.PI * 2 - Math.PI / 4;
    positions[pid] = { x: cx + Math.cos(a) * ring2r, y: cy + Math.sin(a) * ring2r };
  });

  // Ring 3: Everyone else
  const ring3 = allData.people
    .map(p => p.id)
    .filter(id => !positions[id]);
  const ring3r = 520;
  ring3.forEach((pid, i) => {
    const a = (i / ring3.length) * Math.PI * 2;
    positions[pid] = { x: cx + Math.cos(a) * ring3r, y: cy + Math.sin(a) * ring3r };
  });

  return positions;
}

function calculateRadialLayout() {
  // Radial by connection count (most connected at center)
  const positions = {};
  const cx = 500, cy = 300;

  const counts = {};
  allData.people.forEach(p => { counts[p.id] = getConnectionCount(p.id); });

  const sorted = allData.people.map(p => ({ id: p.id, count: counts[p.id] }))
    .sort((a, b) => b.count - a.count);

  const rings = [
    { maxCount: 10, r: 0 },
    { maxCount: 7,  r: 100 },
    { maxCount: 4,  r: 200 },
    { maxCount: 2,  r: 300 },
    { maxCount: 0,  r: 390 },
  ];

  let ringIdx = 0;
  let ringStart = 0;

  sorted.forEach((person, i) => {
    if (ringIdx < rings.length - 1 && person.count <= rings[ringIdx + 1].maxCount) {
      ringIdx++;
      ringStart = i;
    }
  });

  // Re-calculate rings properly
  const ringGroups = {};
  sorted.forEach(person => {
    let rIdx;
    if (person.count >= 7) rIdx = 0;
    else if (person.count >= 4) rIdx = 1;
    else if (person.count >= 2) rIdx = 2;
    else rIdx = 3;
    if (!ringGroups[rIdx]) ringGroups[rIdx] = [];
    ringGroups[rIdx].push(person);
  });

  const ringRadii = [0, 170, 330, 480];
  Object.entries(ringGroups).forEach(([rIdx, members]) => {
    const r = ringRadii[parseInt(rIdx)];
    if (r === 0) {
      positions[members[0].id] = { x: cx, y: cy };
    } else {
      members.forEach((m, i) => {
        const a = (i / members.length) * Math.PI * 2 - Math.PI / 2;
        positions[m.id] = { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
      });
    }
  });

  return positions;
}

function calculateSpectrumLayout() {
  // Political spectrum: left-right by leaning, vertical by influence
  const positions = {};
  const cx = 500, cy = 300;
  const hSpread = 420, vSpread = 220;

  const leaningOrder = { '自由派': -3, '中间偏左': -2, '中间派': -1, '中间偏右': 1, '保守派': 2, '民粹派': 3 };
  const partyOrder = { '民主党': -2, '独立/无党派': 0, '共和党': 2, '无': 0 };

  allData.people.forEach((p, i) => {
    const lean = leaningOrder[p.leaning] || 0;
    const party = partyOrder[p.party] || 0;
    const score = (lean * 0.7 + party * 0.3);

    const x = cx + score * (hSpread / 3.5);
    const count = getConnectionCount(p.id);
    const influence = KEY_FIGURES.has(p.id) ? 1 : Math.min(count / 8, 1);
    const y = cy - influence * vSpread * 0.7 + seededRandom(i * 7) * 60 - 30;
    positions[p.id] = { x, y };
  });

  return positions;
}

function calculateIndustryLayout() {
  // Group by domain/industry sector
  const positions = {};
  const cx = 500, cy = 300, spread = 320;

  const domainGroups = {};
  allData.people.forEach(p => {
    const domain = PERSON_DOMAINS[p.id];
    if (!domainGroups[domain]) domainGroups[domain] = [];
    domainGroups[domain].push(p.id);
  });

  const domainKeys = Object.keys(DOMAINS);
  const domainAngles = {};
  domainKeys.forEach((key, i) => {
    domainAngles[key] = (i / domainKeys.length) * Math.PI * 2 - Math.PI / 2;
  });

  domainKeys.forEach(key => {
    const members = domainGroups[key] || [];
    if (!members.length) return;
    const angle = domainAngles[key];
    const gcx = cx + Math.cos(angle) * spread;
    const gcy = cy + Math.sin(angle) * spread;
    const r = Math.max(55, Math.min(140, 25 + members.length * 9));

    members.forEach((pid, j) => {
      const ma = (j / members.length) * Math.PI * 2 - Math.PI / 2 + seededRandom(pid.charCodeAt(3)) * 0.5;
      const mr = members.length === 1 ? 0 : r * (0.4 + seededRandom(pid.charCodeAt(4)) * 0.6);
      positions[pid] = { x: gcx + Math.cos(ma) * mr, y: gcy + Math.sin(ma) * mr };
    });
  });

  return positions;
}

function calculateWealthLayout() {
  // Radial by net worth ranking
  const positions = {};
  const cx = 500, cy = 300;

  function parseWorth(p) {
    const w = p.netWorth || '';
    let val = 0;
    if (w.includes('万亿') || w.includes('trillion')) val = 1000000;
    else if (w.includes('千亿')) val = w.match(/[\d.]+/) ? parseFloat(w.match(/[\d.]+/)[0]) * 10000 : 0;
    else if (w.includes('亿')) val = w.match(/[\d.]+/) ? parseFloat(w.match(/[\d.]+/)[0]) * 100 : 0;
    else if (w.includes('million') || w.includes('百万')) val = w.match(/[\d.]+/) ? parseFloat(w.match(/[\d.]+/)[0]) : 0;
    else if (w.includes('billion') || w.includes('十亿')) val = w.match(/[\d.]+/) ? parseFloat(w.match(/[\d.]+/)[0]) * 100 : 0;
    else { const m = w.match(/[\d.]+/); if (m) val = parseFloat(m[0]); }
    return val;
  }

  const sorted = allData.people.map(p => ({ id: p.id, worth: parseWorth(p) }))
    .sort((a, b) => b.worth - a.worth);

  const ringRadii = [0, 140, 260, 380, 490];
  const ringThresholds = [Infinity, 50000, 5000, 500, 0];
  const ringGroups = {};
  sorted.forEach(p => {
    let rIdx = ringThresholds.length - 1;
    for (let i = 0; i < ringThresholds.length; i++) {
      if (p.worth >= ringThresholds[i]) { rIdx = i; break; }
    }
    if (!ringGroups[rIdx]) ringGroups[rIdx] = [];
    ringGroups[rIdx].push(p);
  });

  Object.entries(ringGroups).forEach(([rIdx, members]) => {
    const r = ringRadii[parseInt(rIdx)] || 0;
    if (r === 0 && members.length > 0) {
      members.slice(0, 3).forEach((m, i) => {
        const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
        positions[m.id] = { x: cx + Math.cos(a) * 30, y: cy + Math.sin(a) * 30 };
      });
      members.slice(3).forEach((m, i) => {
        const a = (i / (members.length - 3)) * Math.PI * 2;
        positions[m.id] = { x: cx + Math.cos(a) * 70, y: cy + Math.sin(a) * 70 };
      });
    } else {
      members.forEach((m, i) => {
        const a = (i / members.length) * Math.PI * 2 - Math.PI / 2;
        positions[m.id] = { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
      });
    }
  });

  return positions;
}

function calculateGenerationLayout() {
  // Horizontal layers by birth decade, older at top
  const positions = {};
  const cx = 500;

  const decadeGroups = {};
  allData.people.forEach(p => {
    const d = (Math.floor((p.birthYear || 1970) / 10)) * 10;
    if (!decadeGroups[d]) decadeGroups[d] = [];
    decadeGroups[d].push(p.id);
  });

  const decades = Object.keys(decadeGroups).map(Number).sort((a, b) => a - b);
  const bandH = 600 / Math.max(decades.length, 1);
  const margin = 80;

  decades.forEach((decade, di) => {
    const members = decadeGroups[decade];
    const y = margin + di * bandH;
    const spread = Math.min(380, 40 + members.length * 30);

    members.forEach((pid, j) => {
      const x = cx - spread / 2 + (spread / (members.length - 1 || 1)) * j + seededRandom(pid.charCodeAt(3)) * 15 - 7;
      positions[pid] = { x, y };
    });
  });

  return positions;
}

function calculateInstitutionLayout() {
  // Group by primary institution (from orgs), cluster institutions
  const positions = {};
  const cx = 500, cy = 300, spread = 300;

  const instGroups = {};
  allData.people.forEach(p => {
    const orgs = p.orgs || [];
    const primary = orgs.find(o => o.type === 'government') ||
                    orgs.find(o => o.type === 'corporate') ||
                    orgs[0];
    const key = primary ? primary.name : '独立';
    if (!instGroups[key]) instGroups[key] = [];
    instGroups[key].push(p.id);
  });

  // Only keep institutions with 2+ members, group singles together
  const multi = {};
  const singles = [];
  Object.entries(instGroups).forEach(([name, ids]) => {
    if (ids.length >= 2) multi[name] = ids;
    else singles.push(...ids);
  });
  if (singles.length) multi['其他'] = singles;

  const keys = Object.keys(multi);
  keys.forEach((name, i) => {
    const members = multi[name];
    const angle = (i / keys.length) * Math.PI * 2 - Math.PI / 2;
    const gcx = cx + Math.cos(angle) * spread;
    const gcy = cy + Math.sin(angle) * spread;
    const r = Math.max(50, Math.min(130, 25 + members.length * 10));

    members.forEach((pid, j) => {
      const ma = (j / members.length) * Math.PI * 2 - Math.PI / 2 + seededRandom(pid.charCodeAt(3)) * 0.5;
      const mr = members.length === 1 ? 0 : r * (0.4 + seededRandom(pid.charCodeAt(4)) * 0.6);
      positions[pid] = { x: gcx + Math.cos(ma) * mr, y: gcy + Math.sin(ma) * mr };
    });
  });

  return positions;
}

// ===== DOMAINS =====
const DOMAINS = {
  politics:  { label: '政治', color: '#e74c3c', bg: 'rgba(231,76,60,0.12)' },
  tech:      { label: '科技', color: '#3498db', bg: 'rgba(52,152,219,0.12)' },
  finance:   { label: '金融', color: '#f39c12', bg: 'rgba(243,156,18,0.12)' },
  energy:    { label: '能源', color: '#27ae60', bg: 'rgba(39,174,96,0.12)' },
  media:     { label: '媒体', color: '#e67e22', bg: 'rgba(230,126,34,0.12)' },
  ideology:  { label: '意识形态', color: '#9b59b6', bg: 'rgba(155,89,182,0.12)' },
  military:  { label: '军工', color: '#1abc9c', bg: 'rgba(26,188,156,0.12)' },
};

const PERSON_DOMAINS = {
  p_trump: 'politics', p_musk: 'tech', p_thiel: 'tech', p_vance: 'politics',
  p_kushner: 'finance', p_ivanka: 'finance', p_rfj: 'politics', p_sacks: 'tech',
  p_andreessen: 'tech', p_altman: 'tech', p_hoffman: 'tech', p_luckey: 'military',
  p_dimon: 'finance', p_fink: 'finance', p_schwarzman: 'finance', p_hamm: 'energy',
  p_rockefeller_d: 'finance', p_rice: 'politics', p_koch_d: 'energy', p_murdoch: 'media',
  p_zuckerberg: 'tech', p_bannon: 'ideology', p_soros: 'finance', p_gabbard: 'politics',
  p_ramaswamy: 'tech', p_grove: 'tech', p_kissinger: 'politics', p_schmidt: 'tech',
  p_bezos: 'tech', p_karp: 'military', p_singer: 'finance',
  p_biden: 'politics', p_obama: 'politics', p_powell: 'finance', p_yellen: 'finance',
  p_gates: 'tech', p_ellison: 'tech', p_cook: 'tech', p_pichai: 'tech',
  p_huang: 'tech', p_dorsey: 'tech', p_pompeo: 'politics', p_mcconnell: 'politics',
  p_pelosi: 'politics', p_parker: 'tech', p_page: 'tech', p_benioff: 'tech',
  p_dalio: 'finance', p_murdoch_sr: 'media', p_ackman: 'finance',
};

// Key figures get extra size
const KEY_FIGURES = new Set([
  'p_trump', 'p_musk', 'p_thiel', 'p_sacks', 'p_vance',
  'p_schwarzman', 'p_dimon', 'p_fink', 'p_koch_d', 'p_bannon'
]);

// ===== VIEW SYSTEM =====
const VIEW_CATEGORIES = [
  { id: 'network', label: '网络结构' },
  { id: 'organization', label: '组织归属' },
  { id: 'relation', label: '关系维度' },
  { id: 'analysis', label: '分析视角' },
  { id: 'attribute', label: '属性视角' }
];

const VIEWS = [
  { id: 'force',       label: '全关系图',   icon: '🔗', cat: 'network',     activeTypes: null, layout: 'force', bg: 'grid' },
  { id: 'map',         label: '权力版图',   icon: '🗺️', cat: 'network',     activeTypes: null, layout: 'map',   bg: 'map' },
  { id: 'group',       label: '利益集团',   icon: '🏢', cat: 'organization', activeTypes: null, layout: 'group', bg: 'none' },
  { id: 'blood',       label: '血缘家族',   icon: '👨‍👩‍👧', cat: 'relation',    activeTypes: ['blood'],   layout: 'cluster', bg: 'none' },
  { id: 'capital',     label: '资本流向',   icon: '💰', cat: 'relation',    activeTypes: ['capital'], layout: 'force',   bg: 'none' },
  { id: 'power',       label: '权力通道',   icon: '🏛️', cat: 'relation',    activeTypes: ['power'],   layout: 'hierarchy', bg: 'none' },
  { id: 'social',      label: '社会关系',   icon: '🤝', cat: 'relation',    activeTypes: ['social'], layout: 'cluster', bg: 'none' },
  { id: 'ideology',    label: '意识形态',   icon: '👁️', cat: 'relation',    activeTypes: ['ideology'], layout: 'cluster', bg: 'none' },
  { id: 'media_view',  label: '媒体矩阵',   icon: '📺', cat: 'relation',    activeTypes: ['media'], layout: 'cluster', bg: 'none' },
  { id: 'centrality',  label: '核心与边缘', icon: '🎯', cat: 'analysis',    activeTypes: null, layout: 'radial', bg: 'none' },
  { id: 'spectrum',    label: '政治光谱',   icon: '⚖️', cat: 'attribute',   activeTypes: null, layout: 'spectrum', bg: 'none' },
  { id: 'industry',    label: '行业生态',   icon: '🏭', cat: 'attribute',   activeTypes: null, layout: 'industry', bg: 'none' },
  { id: 'wealth',      label: '财富版图',   icon: '💎', cat: 'attribute',   activeTypes: null, layout: 'wealth', bg: 'none' },
  { id: 'generation',  label: '代际传承',   icon: '🔄', cat: 'analysis',    activeTypes: null, layout: 'generation', bg: 'none' },
  { id: 'institution', label: '制度权力',   icon: '🏛️', cat: 'analysis',    activeTypes: null, layout: 'institution', bg: 'none' },
];

const VIEW_DESCRIPTIONS = {
  force: '显示所有人物和关系的力导向网络图',
  map: '按地理位置分布的权力版图',
  group: '按利益集团归属分组排列',
  blood: '仅显示血缘与婚姻关系网络',
  capital: '仅显示资本投资与金融关系',
  power: '仅显示权力任命与从属关系',
  social: '仅显示社会关系（师徒、同侪、机构传承）',
  ideology: '仅显示意识形态关系（对立、政治盟友、智库网络）',
  media_view: '仅显示媒体关系（舆论塑造、媒体控制）',
  centrality: '按连接数排列的核心-边缘结构',
  spectrum: '按政治倾向从左到右排列（纵轴为影响力）',
  industry: '按行业领域（政治/科技/金融/能源/媒体/军工）分组',
  wealth: '按净资产排列的财富同心圆',
  generation: '按出生年代分层，纵轴为代际，展示权力传承',
  institution: '按所属机构分组，区分制度权力与个人权力',
};

// ===== STATE =====
let cy = null;
let allData = { people: [], groups: [], relations: [], photos: {}, lessons: [], profiles: {}, quizzes: [], history: null };
let activeRelationFilters = new Set(Object.keys(RELATION_TYPES));
let activeGroupFilter = null;
let activeConfidenceFilter = null;
let cachedPowerMetrics = null;
let selectedNode = null;
let currentView = 'force';
let historyMode = false;
let currentEra = null;

// ===== INIT =====
async function init() {
  try {
    const [peopleRes, groupsRes, relationsRes, photosRes, lessonsRes, quizzesRes, historyRes, topicsRes] = await Promise.all([
      fetch('data/people.json'),
      fetch('data/groups.json'),
      fetch('data/relations.json'),
      fetch('data/photos.json'),
      fetch('data/lessons.json'),
      fetch('data/quizzes.json'),
      fetch('data/history.json'),
      fetch('data/topics.json')
    ]);
    allData.people = await peopleRes.json();
    allData.groups = await groupsRes.json();
    allData.relations = await relationsRes.json();
    allData.photos = await photosRes.json();
    const lessonsData = await lessonsRes.json();
    allData.lessons = lessonsData.lessons || [];
    allData.profiles = lessonsData.profiles || {};
    const quizzesData = await quizzesRes.json();
    allData.quizzes = quizzesData.questions || [];
    const historyData = await historyRes.json();
    allData.history = historyData;
    const topicsData = await topicsRes.json();
    allData.topics = topicsData;
  } catch (e) {
    console.error('Failed to load data:', e);
    return;
  }

  renderSidebar();
  renderGraph();
  bindEvents();
  setupTimeline();
  updateStats();
}

// ===== AVATAR GENERATION =====
function generateInitials(name) {
  if (!name) return '?';
  const parts = name.split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function generateAvatarDataURL(name, color, size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Gradient background
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, color);
  grad.addColorStop(1, adjustColor(color, 0.6));
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();

  // Initials
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${size * 0.4}px -apple-system, BlinkMacSystemFont, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(generateInitials(name), size / 2, size / 2 + 1);

  return canvas.toDataURL();
}

// ===== CONNECTION COUNT =====
function getConnectionCount(personId) {
  return allData.relations.filter(r => r.source === personId || r.target === personId).length;
}

function getNodeSize(personId) {
  const count = getConnectionCount(personId);
  if (KEY_FIGURES.has(personId)) return Math.max(52, count * 5 + 10);
  if (count >= 6) return 44;
  if (count >= 4) return 40;
  return 34;
}

// ===== SIDEBAR RENDERING =====
function renderSidebar() {
  renderViewSelector();
  renderRelationFilters();
  renderConfidenceFilters();
  renderGroupFilters();
  renderHistoryEraList();
  loadTopics();
  renderTutorialList();
  renderLegend();
}

function renderViewSelector() {
  const container = document.getElementById('view-selector');
  if (!container) return;

  container.innerHTML = VIEW_CATEGORIES.map(cat => {
    const views = VIEWS.filter(v => v.cat === cat.id);
    const items = views.map(v => `
      <div class="view-btn ${v.id === currentView ? 'active' : ''}" data-view="${v.id}" title="${VIEW_DESCRIPTIONS[v.id] || ''}">
        <span class="view-icon">${v.icon}</span>
        <span class="view-label">${v.label}</span>
      </div>
    `).join('');
    return `
      <div class="view-cat-label">${cat.label}</div>
      <div class="view-cat-items">${items}</div>
    `;
  }).join('');

  container.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchView(btn.dataset.view);
    });
  });
}

function renderRelationFilters() {
  const container = document.getElementById('relation-filters');
  const counts = {};
  allData.relations.forEach(r => { counts[r.type] = (counts[r.type] || 0) + 1; });

  container.innerHTML = Object.entries(RELATION_TYPES).map(([key, cfg]) => `
    <div class="filter-item active" data-type="${key}">
      <span class="filter-dot" style="background:${cfg.color}"></span>
      <span class="filter-label">${cfg.label} / ${cfg.labelEn}</span>
      <span class="filter-count">${counts[key] || 0}</span>
    </div>
  `).join('');

  container.querySelectorAll('.filter-item').forEach(item => {
    item.addEventListener('click', () => {
      const type = item.dataset.type;
      if (activeRelationFilters.has(type)) {
        activeRelationFilters.delete(type);
        item.classList.remove('active');
      } else {
        activeRelationFilters.add(type);
        item.classList.add('active');
      }
      applyFilters();
    });
  });
}

function renderGroupFilters() {
  const container = document.getElementById('group-filters');
  const topGroups = allData.groups.filter(g => !g.parentId);

  container.innerHTML = `
    <div class="group-filter-item active" data-group="all">
      <span class="group-color-bar" style="background:#7c5cfc"></span>
      <span>全部集团</span>
    </div>
  ` + topGroups.map(g => {
    const count = allData.people.filter(p => p.groupIds.includes(g.id)).length;
    const icon = GROUP_TYPE_ICONS[g.type] || '';
    return `
      <div class="group-filter-item" data-group="${g.id}">
        <span class="group-color-bar" style="background:${g.color}"></span>
        <span>${icon} ${g.nameZh || g.name} (${count})</span>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.group-filter-item').forEach(item => {
    item.addEventListener('click', () => {
      const group = item.dataset.group;
      container.querySelectorAll('.group-filter-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      activeGroupFilter = group === 'all' ? null : group;
      applyFilters();
    });
  });
}

function renderLegend() {
  const container = document.getElementById('legend-list');
  container.innerHTML = Object.entries(RELATION_TYPES).map(([key, cfg]) => {
    const styleClass = cfg.lineStyle === 'solid' ? 'solid' :
                       cfg.lineStyle === 'dashed' ? 'dashed' : 'dotted';
    const lineLabel = cfg.lineStyle === 'solid' ? '实线' :
                      cfg.lineStyle === 'dashed' ? '虚线' : '点线';
    return `
      <div class="legend-item">
        <span class="legend-line ${styleClass}" style="color:${cfg.color};border-color:${cfg.color}"></span>
        <span>${cfg.label} ${cfg.labelEn} — ${lineLabel}</span>
      </div>
    `;
  }).join('');
}

// ===== GRAPH =====
function buildElements() {
  const elements = [];

  // Group nodes (compound)
  allData.groups.forEach(g => {
    const icon = GROUP_TYPE_ICONS[g.type] || '';
    elements.push({
      data: {
        id: g.id,
        label: `${icon} ${g.nameZh || g.name}`,
        labelEn: g.name,
        type: 'group',
        groupType: g.type,
        color: g.color,
        icon: icon,
        description: g.description
      }
    });
  });

  // Person nodes
  allData.people.forEach(p => {
    const primaryGroup = p.groupIds[0];
    const group = allData.groups.find(g => g.id === primaryGroup);
    const isKey = KEY_FIGURES.has(p.id);
    const domainId = PERSON_DOMAINS[p.id] || 'politics';
    const domain = DOMAINS[domainId];
    const photoUrl = allData.photos[p.id];
    const avatarFallback = generateAvatarDataURL(p.name, domain ? domain.color : '#7c5cfc', 200);
    const cardW = isKey ? 150 : 110;
    const cardH = isKey ? 58 : 44;

    elements.push({
      data: {
        id: p.id,
        label: `${p.nameZh || p.name}\n${p.role}`,
        labelEn: p.name,
        type: 'person',
        role: p.role,
        nationality: p.nationality,
        birthYear: p.birthYear,
        description: p.description,
        groupIds: p.groupIds,
        parent: primaryGroup || undefined,
        photoUrl: photoUrl || '',
        avatarFallback: avatarFallback,
        cardW: cardW,
        cardH: cardH,
        isKey: isKey,
        domainId: domainId,
        domainLabel: domain ? domain.label : '',
        domainColor: domain ? domain.color : '#7c5cfc',
        domainBg: domain ? domain.bg : 'rgba(124,92,252,0.12)',
        groupColor: group ? group.color : '#7c5cfc'
      },
      classes: isKey ? 'person-node key-figure' : 'person-node'
    });
  });

  // Edges
  allData.relations.forEach(r => {
    const cfg = RELATION_TYPES[r.type] || RELATION_TYPES.power;
    const width = cfg.lineStyle === 'dotted' ? 1.5 : (1 + (r.strength || 1) * 0.4);
    elements.push({
      data: {
        id: r.id,
        source: r.source,
        target: r.target,
        type: r.type,
        subtype: r.subtype,
        strength: r.strength,
        year: r.year,
        description: r.description,
        evidence: r.evidence,
        edgeType: r.type,
        lineColor: cfg.color,
        lineStyle: cfg.lineStyle,
        label: SUBTYPE_LABELS[r.subtype] || r.subtype || ''
      },
      classes: `relation-${r.type}`
    });
  });

  return elements;
}

function getStylesheet() {
  const edgeTypeStyles = Object.entries(RELATION_TYPES).map(([key, cfg]) => {
    const width = cfg.lineStyle === 'dotted' ? 2 : 2.5;
    return {
      selector: `edge.relation-${key}`,
      style: {
        'line-color': cfg.color,
        'width': width,
        'opacity': 0.6,
        'line-style': cfg.lineStyle,
        'curve-style': 'bezier',
        'target-arrow-shape': 'triangle',
        'target-arrow-color': cfg.color,
        'arrow-scale': 0.7,
        'label': 'data(label)',
        'font-size': 11,
        'font-weight': 500,
        'color': cfg.color,
        'text-rotation': 'autorotate',
        'text-background-color': '#08080d',
        'text-background-opacity': 0.9,
        'text-background-padding': '3px',
        'text-outline-width': 0,
      }
    };
  });

  return [
    // Group (compound) nodes
    {
      selector: 'node[type="group"]',
      style: {
        'label': 'data(label)',
        'text-valign': 'top',
        'text-halign': 'center',
        'text-margin-y': '10px',
        'font-size': '15px',
        'font-weight': 700,
        'color': '#e8e8f0',
        'text-outline-color': '#08080d',
        'text-outline-width': '3px',
        'background-opacity': 0.06,
        'border-width': 2,
        'border-opacity': 0.2,
        'border-style': 'dashed',
        'shape': 'round-rectangle',
        'padding': 50,
        'min-width': 120,
        'min-height': 80,
        'background-color': 'data(color)',
        'border-color': 'data(color)',
      }
    },
    {
      selector: 'node[type="group"][parent]',
      style: {
        'font-size': '13px',
        'padding': 40,
        'min-width': 100,
        'min-height': 65,
        'background-opacity': 0.04,
      }
    },
    // Person nodes — card style
    {
      selector: 'node[type="person"]',
      style: {
        'label': 'data(label)',
        'text-valign': 'center',
        'text-halign': 'center',
        'text-wrap': 'wrap',
        'text-max-width': '100px',
        'font-size': '11px',
        'color': '#e8e8f0',
        'text-outline-color': '#08080d',
        'text-outline-width': '2.5px',
        'width': 'data(cardW)',
        'height': 'data(cardH)',
        'shape': 'round-rectangle',
        'background-color': 'data(domainBg)',
        'border-width': 2,
        'border-color': 'data(domainColor)',
        'corner-radius': 8,
      }
    },
    // Key figures — bigger, bolder
    {
      selector: 'node.key-figure',
      style: {
        'width': 150,
        'height': 58,
        'font-size': '13px',
        'font-weight': 700,
        'color': '#ffffff',
        'text-outline-width': '3px',
        'border-width': 3,
        'corner-radius': 10,
        'text-max-width': '130px',
      }
    },
    // Selected
    {
      selector: 'node.selected',
      style: {
        'border-width': 3,
        'border-color': '#ffffff',
        'opacity': 1,
        'z-index': 999,
        'shadow-blur': 20,
        'shadow-color': 'data(domainColor)',
        'shadow-opacity': 0.6,
        'shadow-offset-x': 0,
        'shadow-offset-y': 0,
      }
    },
    // Highlighted
    {
      selector: 'node.highlighted',
      style: {
        'border-color': '#ffffff',
        'border-width': 3,
        'opacity': 1,
        'shadow-blur': 12,
        'shadow-color': 'data(domainColor)',
        'shadow-opacity': 0.4,
        'shadow-offset-x': 0,
        'shadow-offset-y': 0,
      }
    },
    {
      selector: 'edge.highlighted',
      style: {
        'opacity': 1,
        'width': 4,
        'z-index': 998,
        'font-size': 12,
        'font-weight': 700,
      }
    },
    // Dimmed
    {
      selector: 'node.dimmed',
      style: { 'opacity': 0.1 }
    },
    {
      selector: 'edge.dimmed',
      style: { 'opacity': 0.03 }
    },
    // Hidden
    {
      selector: '.hidden',
      style: { 'display': 'none' }
    },
    // Timeline hidden
    {
      selector: '.timeline-hidden',
      style: { 'display': 'none' }
    },
    // Path highlight
    {
      selector: 'node.path-highlight',
      style: {
        'border-width': 4,
        'border-color': '#ffffff',
        'opacity': 1,
        'z-index': 999,
        'shadow-blur': 16,
        'shadow-color': '#7c5cfc',
        'shadow-opacity': 0.7,
      }
    },
    {
      selector: 'edge.path-highlight',
      style: {
        'opacity': 1,
        'width': 4,
        'z-index': 998,
        'line-color': '#7c5cfc',
        'font-size': 12,
        'font-weight': 700,
      }
    },
    // Path dimmed
    {
      selector: 'node.path-dimmed',
      style: { 'opacity': 0.12 }
    },
    {
      selector: 'edge.path-dimmed',
      style: { 'opacity': 0.04 }
    },
    // Second degree hub nodes
    {
      selector: 'node[type="nd-hub"]',
      style: {
        'label': 'data(label)',
        'text-valign': 'center',
        'text-halign': 'center',
        'width': 40,
        'height': 40,
        'shape': 'diamond',
        'background-color': 'rgba(124,92,252,0.15)',
        'border-width': 2,
        'border-color': '#7c5cfc',
        'border-style': 'dashed',
        'color': '#7c5cfc',
        'font-size': 9,
        'font-weight': 600,
        'text-outline-color': '#08080d',
        'text-outline-width': 2,
      }
    },
    // Second degree end nodes
    {
      selector: 'node[type="nd-end"]',
      style: {
        'label': 'data(label)',
        'width': 6,
        'height': 6,
        'shape': 'circle',
        'background-color': '#7c5cfc',
        'border-width': 0,
      }
    },
    // Second degree edges
    {
      selector: 'edge[type="nd"]',
      style: {
        'line-color': '#7c5cfc',
        'width': 1,
        'opacity': 0.3,
        'line-style': 'dotted',
        'curve-style': 'bezier',
        'target-arrow-shape': 'none',
        'label': 'data(label)',
        'font-size': 9,
        'color': '#7c5cfc',
        'text-opacity': 0.6,
        'text-rotation': 'autorotate',
        'text-background-color': '#08080d',
        'text-background-opacity': 0.8,
        'text-background-padding': '2px',
      }
    },
    // Lesson highlight nodes
    {
      selector: '.lesson-highlight-node',
      style: {
        'border-color': '#f39c12',
        'border-width': 3,
        'opacity': 1,
        'z-index': 999,
        'shadow-blur': 16,
        'shadow-color': '#f39c12',
        'shadow-opacity': 0.6,
      }
    },
    // Lesson highlight edges
    {
      selector: '.lesson-highlight-edge',
      style: {
        'opacity': 1,
        'width': 4,
        'line-color': '#f39c12',
        'z-index': 998,
      }
    },
    // Lesson dimmed
    {
      selector: '.lesson-dimmed',
      style: { 'opacity': 0.08 }
    },
    // Analysis dimmed
    {
      selector: '.analysis-dim',
      style: { 'opacity': 0.15 }
    },
    // Analysis bottleneck (dependency)
    {
      selector: '.analysis-bottleneck',
      style: {
        'border-width': 3,
        'border-color': '#e74c3c',
        'z-index-compare': 'manual',
        'z-index': 10,
      }
    },
    // Analysis bridge (betweenness)
    {
      selector: '.analysis-bridge',
      style: {
        'border-width': 3,
        'border-color': '#3498db',
        'z-index-compare': 'manual',
        'z-index': 10,
      }
    },
    // Analysis hidden circle
    {
      selector: '.analysis-circle',
      style: {
        'border-width': 2,
        'border-color': '#7c5cfc',
        'z-index-compare': 'manual',
        'z-index': 10,
      }
    },
    // Heatmap colors
    {
      selector: '.analysis-heatmap-0',
      style: { 'background-color': '#7c5cfc', 'opacity': 1 }
    },
    {
      selector: '.analysis-heatmap-1',
      style: { 'background-color': '#2980b9', 'opacity': 0.9 }
    },
    {
      selector: '.analysis-heatmap-2',
      style: { 'background-color': '#27ae60', 'opacity': 0.8 }
    },
    {
      selector: '.analysis-heatmap-3',
      style: { 'background-color': '#f39c12', 'opacity': 0.7 }
    },
    {
      selector: '.analysis-heatmap-4',
      style: { 'background-color': '#c0392b', 'opacity': 0.5 }
    },
    // Analysis highlighted edge
    {
      selector: '.analysis-highlight',
      style: { 'line-color': '#7c5cfc', 'line-opacity': 0.8, 'width': 3 }
    },
    // Timeline evolution colors
    {
      selector: '.timeline-new',
      style: { 'line-color': '#7c5cfc', 'line-opacity': 0.9 }
    },
    {
      selector: '.timeline-mid',
      style: { 'line-color': '#95a5a6', 'line-opacity': 0.5 }
    },
    {
      selector: '.timeline-old',
      style: { 'line-color': '#34495e', 'line-opacity': 0.25 }
    },
    // Lesson focus (bring to top)
    {
      selector: '.lesson-focus',
      style: {
        'z-index': 1000,
        'border-width': 4,
        'border-color': '#ffffff',
        'shadow-blur': 20,
        'shadow-color': '#ffffff',
        'shadow-opacity': 0.5,
      }
    },
    // Confidence dimmed
    {
      selector: '.confidence-dimmed',
      style: { 'opacity': 0.08 }
    },
    ...edgeTypeStyles
  ];
}

function getForceLayout() {
  return {
    name: 'cose',
    padding: 80,
    nodeRepulsion: node => {
      if (node.data('type') === 'group') return 5000;
      if (node.data('isKey')) return 2500;
      return 1500;
    },
    idealEdgeLength: edge => {
      const srcData = edge.source().data();
      const tgtData = edge.target().data();
      if (srcData.isKey || tgtData.isKey) return 260;
      return 200;
    },
    nodeSeparation: 100,
    gravity: 0.2,
    animate: true,
    animationDuration: 1200,
    randomize: true,
    componentSpacing: 160,
    nestingFactor: 2.5,
    stop: () => loadPhotos()
  };
}

function getMapLayout() {
  const geoPositions = calculateGeoPositions();

  // Build positions object for preset layout
  const positions = {};
  cy.nodes('[type="person"]').forEach(node => {
    const pos = geoPositions[node.id()];
    if (pos) {
      positions[node.id()] = pos;
    }
  });

  // Hide group nodes in map view (they overlap with zones)
  cy.nodes('[type="group"]').forEach(node => {
    node.addClass('map-hidden');
  });

  return {
    name: 'preset',
    positions: positions,
    animate: true,
    animationDuration: 800,
    fit: true,
    padding: 40,
    stop: () => loadPhotos()
  };
}

function renderGraph() {
  const elements = buildElements();

  cy = cytoscape({
    container: document.getElementById('graph-container'),
    elements: elements,
    style: getStylesheet(),
    layout: getForceLayout(),
    minZoom: 0.15,
    maxZoom: 3,
    wheelSensitivity: 0.3,
    boxSelectionEnabled: true,
    autoungrabify: false,
  });
}

function switchView(viewId) {
  if (!cy || viewId === currentView) return;
  currentView = viewId;
  clearSelection();
  clearPathHighlight();
  clearSecondDegree();
  clearAnalysis();

  const view = VIEWS.find(v => v.id === viewId);
  if (!view) return;

  const container = document.getElementById('graph-container');

  // Reset edge visibility
  cy.edges().removeClass('dimmed view-dimmed');

  // Apply relation type filtering for this view
  if (view.activeTypes) {
    const activeSet = new Set(view.activeTypes);
    cy.edges().forEach(e => {
      if (activeSet.has(e.data('type'))) {
        e.removeClass('hidden view-dimmed');
      } else {
        e.addClass('view-dimmed');
      }
    });
    activeRelationFilters = new Set(view.activeTypes);
    document.querySelectorAll('.filter-item').forEach(item => {
      item.classList.toggle('active', activeSet.has(item.dataset.type));
    });
  } else {
    activeRelationFilters = new Set(Object.keys(RELATION_TYPES));
    document.querySelectorAll('.filter-item').forEach(item => item.classList.add('active'));
  }

  // Handle group nodes
  const showGroups = (viewId === 'force' || viewId === 'group');
  cy.nodes('[type="group"]').forEach(n => {
    if (showGroups) n.removeClass('map-hidden hidden');
    else n.addClass('map-hidden');
  });

  // Background
  if (view.bg === 'map') {
    container.style.backgroundImage = "url('img/map.svg')";
    container.style.backgroundSize = 'cover';
    container.style.backgroundPosition = 'center';
  } else {
    container.style.backgroundImage = '';
    container.style.backgroundSize = '';
    container.style.backgroundPosition = '';
  }

  // View-specific overlays
  removeViewOverlays();
  if (viewId === 'spectrum') addSpectrumOverlay(container);
  else if (viewId === 'industry') addIndustryOverlay(container);
  else if (viewId === 'wealth') addWealthOverlay(container);
  else if (viewId === 'generation') addGenerationOverlay(container);
  else if (viewId === 'institution') addInstitutionOverlay(container);

  // Layout
  let layoutOpts;
  switch (view.layout) {
    case 'force':
      layoutOpts = getForceLayout();
      break;
    case 'map':
      layoutOpts = getMapLayout();
      break;
    case 'group':
      layoutOpts = { name: 'preset', positions: calculateGroupLayout(), animate: true, animationDuration: 800, fit: true, padding: 50, stop: () => loadPhotos() };
      break;
    case 'cluster':
      layoutOpts = { name: 'preset', positions: calculateClusterLayout(viewId), animate: true, animationDuration: 800, fit: true, padding: 50, stop: () => loadPhotos() };
      break;
    case 'hierarchy':
      layoutOpts = { name: 'preset', positions: calculateHierarchyLayout(), animate: true, animationDuration: 800, fit: true, padding: 50, stop: () => loadPhotos() };
      break;
    case 'radial':
      layoutOpts = { name: 'preset', positions: calculateRadialLayout(), animate: true, animationDuration: 800, fit: true, padding: 50, stop: () => loadPhotos() };
      break;
    case 'spectrum':
      layoutOpts = { name: 'preset', positions: calculateSpectrumLayout(), animate: true, animationDuration: 800, fit: true, padding: 50, stop: () => loadPhotos() };
      break;
    case 'industry':
      layoutOpts = { name: 'preset', positions: calculateIndustryLayout(), animate: true, animationDuration: 800, fit: true, padding: 50, stop: () => loadPhotos() };
      break;
    case 'wealth':
      layoutOpts = { name: 'preset', positions: calculateWealthLayout(), animate: true, animationDuration: 800, fit: true, padding: 50, stop: () => loadPhotos() };
      break;
    case 'generation':
      layoutOpts = { name: 'preset', positions: calculateGenerationLayout(), animate: true, animationDuration: 800, fit: true, padding: 50, stop: () => loadPhotos() };
      break;
    case 'institution':
      layoutOpts = { name: 'preset', positions: calculateInstitutionLayout(), animate: true, animationDuration: 800, fit: true, padding: 50, stop: () => loadPhotos() };
      break;
    default:
      layoutOpts = getForceLayout();
  }

  cy.layout(layoutOpts).run();

  // Update UI
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewId);
  });
  updateStats();

  // Show view description toast
  showViewToast(view.label, VIEW_DESCRIPTIONS[viewId] || '');
}


// Load Wikipedia photos asynchronously
function loadPhotos() {
  cy.nodes('[type="person"]').forEach(node => {
    const url = node.data('photoUrl');
    if (!url) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      // Only update if the node still exists
      if (cy.getElementById(node.id()).length) {
        node.style({
          'background-image': url,
          'background-fit': 'cover',
        });
      }
    };
    img.onerror = () => {
      // Keep the generated initials avatar as fallback
    };
    img.src = url;
  });
}

function adjustColor(hex, opacity) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${opacity})`;
}

// ===== FILTERS =====
function applyFilters() {
  if (!cy) return;
  cy.elements().removeClass('hidden');

  cy.edges().forEach(edge => {
    if (!activeRelationFilters.has(edge.data('type'))) {
      edge.addClass('hidden');
    }
  });

  if (activeGroupFilter) {
    const groupAndChildren = [activeGroupFilter];
    allData.groups.forEach(g => {
      if (g.parentId === activeGroupFilter) groupAndChildren.push(g.id);
    });

    cy.nodes('[type="person"]').forEach(node => {
      const gids = node.data('groupIds') || [];
      if (!gids.some(g => groupAndChildren.includes(g))) {
        node.addClass('hidden');
        node.connectedEdges().addClass('hidden');
      }
    });

    cy.nodes('[type="group"]').forEach(node => {
      if (!groupAndChildren.includes(node.id())) {
        node.addClass('hidden');
      }
    });
  }

  clearSelection();
  updateStats();
}

// ===== SELECTION =====
function selectNode(node) {
  clearSelection();
  selectedNode = node;
  node.addClass('selected');

  const connected = node.connectedEdges().filter(e => !e.hasClass('hidden'));
  const connectedNodes = connected.connectedNodes();

  connectedNodes.forEach(n => n.addClass('highlighted'));
  connected.forEach(e => e.addClass('highlighted'));

  cy.nodes().not(connectedNodes).not(node).addClass('dimmed');
  cy.edges().not(connected).addClass('dimmed');

  showDetailPanel(node);
}

function clearSelection() {
  if (cy) cy.elements().removeClass('selected highlighted dimmed');
  selectedNode = null;
  document.getElementById('detail-panel').classList.remove('open');
}

// ===== ENRICHED INFO RENDERER =====
function renderEnrichedInfo(person) {
  const parts = [];

  // Basic info row (always shown)
  const isKey = KEY_FIGURES.has(person.id);
  const connCount = getConnectionCount(person.id);

  // Party tag
  const partyClass = person.party === '共和党' ? 'republican' : person.party === '民主党' ? 'democrat' : person.party === '独立' ? 'independent' : 'none';
  const partyTag = person.party ? `<span class="party-tag ${partyClass}">${person.party}</span>` : '';
  const leaningTag = person.leaning ? `<span class="leaning-tag">${person.leaning}</span>` : '';

  // Education
  if (person.education) {
    parts.push(`
      <div class="info-education">
        <span class="info-education-icon">🎓</span>
        <span>${person.education}</span>
      </div>
    `);
  }

  // Net worth
  if (person.netWorth) {
    parts.push(`
      <div class="info-wealth">
        <span class="info-wealth-value">${person.netWorth}</span>
        <span class="info-wealth-label">净资产估算</span>
      </div>
    `);
  }

  // Party + leaning
  if (partyTag || leaningTag) {
    parts.push(`<div style="margin:6px 0">${partyTag}${leaningTag}</div>`);
  }

  // Policy positions
  if (person.policies && person.policies.length) {
    const policyHtml = person.policies.map(p => {
      const stanceClass = p.stance === '支持' ? 'support' : p.stance === '反对' ? 'oppose' : 'neutral';
      return `<span class="policy-tag ${stanceClass}">${p.issue}</span>`;
    }).join('');
    parts.push(`
      <div style="margin-top:8px">
        <div style="font-size:10px;color:var(--text-muted);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.8px">政策立场</div>
        <div class="policy-tags">${policyHtml}</div>
      </div>
    `);
  }

  // Organizations
  if (person.orgs && person.orgs.length) {
    const orgHtml = person.orgs.map(o => `
      <div class="org-item">
        <span class="org-type-dot ${o.type || 'corporate'}"></span>
        <span class="org-name">${o.name}</span>
        <span class="org-role">${o.role}</span>
      </div>
    `).join('');
    parts.push(`
      <div style="margin-top:8px">
        <div style="font-size:10px;color:var(--text-muted);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.8px">组织任职</div>
        <div class="org-list">${orgHtml}</div>
      </div>
    `);
  }

  // Social media
  if (person.socialMedia) {
    const sm = person.socialMedia;
    const smHtml = [];
    if (sm.x) smHtml.push(`<div class="social-stat"><span class="social-stat-icon">𝕏</span><span class="social-stat-handle">${sm.x}</span>${sm.followers ? `<span class="social-stat-followers">${sm.followers}</span>` : ''}</div>`);
    if (smHtml.length) {
      parts.push(`
        <div style="margin-top:8px">
          <div style="font-size:10px;color:var(--text-muted);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.8px">社交媒体</div>
          <div class="social-stats">${smHtml.join('')}</div>
        </div>
      `);
    }
  }

  // Locations
  if (person.locations && person.locations.length) {
    const locHtml = person.locations.map(l => `
      <span class="location-tag ${l.type === 'primary' ? 'primary' : ''}">${l.city}</span>
    `).join('');
    parts.push(`
      <div style="margin-top:8px">
        <div style="font-size:10px;color:var(--text-muted);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.8px">全球足迹</div>
        <div class="location-tags">${locHtml}</div>
      </div>
    `);
  }

  // Controversies
  if (person.controversies && person.controversies.length) {
    const contHtml = person.controversies.map(c => `
      <div class="controversy-item ${c.severity || 'low'}">
        <span class="controversy-year">${c.year}</span>
        <span class="controversy-text">${c.text}</span>
      </div>
    `).join('');
    parts.push(`
      <div style="margin-top:8px">
        <div style="font-size:10px;color:var(--text-muted);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.8px">争议事件</div>
        <div class="controversy-list">${contHtml}</div>
      </div>
    `);
  }

  return parts.join('');
}

// ===== DETAIL PANEL =====
function showDetailPanel(node) {
  const panel = document.getElementById('detail-panel');
  const data = node.data();

  if (data.type === 'person') {
    showPersonDetail(panel, data);
  } else {
    showGroupDetail(panel, data);
  }

  panel.classList.add('open');
}

function renderStrategicInfo(person) {
  if (!person.goals && !person.interests && !person.strategy) return '';

  const goalTags = (person.goals || []).map(g => `<span class="strat-tag goal">${g}</span>`).join('');
  const interestTags = (person.interests || []).map(i => `<span class="strat-tag interest">${i}</span>`).join('');
  const threatTags = (person.threats || []).map(t => `<span class="strat-tag threat">${t}</span>`).join('');
  const resourceTags = (person.resources || []).map(r => `<span class="strat-tag resource">${r}</span>`).join('');

  return `
    <div class="detail-section">
      <h4>战略画像</h4>
      ${person.strategy ? `<div class="strat-strategy"><span class="strat-strategy-label">策略风格</span><span class="strat-strategy-text">${person.strategy}</span></div>` : ''}
      ${goalTags ? `<div class="strat-row"><span class="strat-row-label">核心诉求</span><div class="strat-tags">${goalTags}</div></div>` : ''}
      ${interestTags ? `<div class="strat-row"><span class="strat-row-label">核心利益</span><div class="strat-tags">${interestTags}</div></div>` : ''}
      ${threatTags ? `<div class="strat-row"><span class="strat-row-label">主要威胁</span><div class="strat-tags">${threatTags}</div></div>` : ''}
      ${resourceTags ? `<div class="strat-row"><span class="strat-row-label">核心资源</span><div class="strat-tags">${resourceTags}</div></div>` : ''}
    </div>
  `;
}

function renderGroupStrategicInfo(group) {
  if (!group.coreInterest && !group.goals) return '';

  const goalTags = (group.goals || []).map(g => `<span class="strat-tag goal">${g}</span>`).join('');
  const threatTags = (group.threats || []).map(t => `<span class="strat-tag threat">${t}</span>`).join('');
  const methodTags = (group.methods || []).map(m => `<span class="strat-tag method">${m}</span>`).join('');

  // Handle both string[] and structured tensions
  let tensionsHtml = '';
  if (group.internalTensions && group.internalTensions.length > 0) {
    if (typeof group.internalTensions[0] === 'object' && group.internalTensions[0].sideA) {
      // Structured tensions
      tensionsHtml = group.internalTensions.map(t => {
        const personMap = {};
        allData.people.forEach(p => personMap[p.id] = p);
        const sideANames = (t.sideA.members || []).map(m => personMap[m]?.nameZh || m).join('、');
        const sideBNames = (t.sideB.members || []).map(m => personMap[m]?.nameZh || m).join('、');
        return '<div class="strat-tension-card" style="margin:4px 0;padding:6px 8px;background:var(--bg-tertiary);border-radius:6px;font-size:11px">' +
          '<div style="font-weight:600;color:var(--text-primary);margin-bottom:3px">' + t.issue + '</div>' +
          (t.description ? '<div style="color:var(--text-muted);font-size:10px;margin-bottom:4px">' + t.description + '</div>' : '') +
          '<div style="display:flex;gap:8px">' +
            '<div><span style="color:#e74c3c;font-weight:600">' + (t.sideA.label || '') + ':</span> ' + sideANames + '</div>' +
            '<div><span style="color:#3498db;font-weight:600">' + (t.sideB.label || '') + ':</span> ' + sideBNames + '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    } else {
      // String tensions (backward compat)
      const tensionTags = group.internalTensions.map(t => `<span class="strat-tag tension">${t}</span>`).join('');
      tensionsHtml = tensionTags ? `<div class="strat-row"><span class="strat-row-label">内部矛盾</span><div class="strat-tags">${tensionTags}</div></div>` : '';
    }
  }

  return `
    <div class="detail-section">
      <h4>集团战略</h4>
      ${group.coreInterest ? `<div class="strat-strategy"><span class="strat-strategy-label">核心利益</span><span class="strat-strategy-text">${group.coreInterest}</span></div>` : ''}
      ${goalTags ? `<div class="strat-row"><span class="strat-row-label">集体目标</span><div class="strat-tags">${goalTags}</div></div>` : ''}
      ${threatTags ? `<div class="strat-row"><span class="strat-row-label">外部威胁</span><div class="strat-tags">${threatTags}</div></div>` : ''}
      ${tensionsHtml ? '<div class="strat-row"><span class="strat-row-label">内部矛盾</span><div style="flex:1">' + tensionsHtml + '</div></div>' : ''}
      ${methodTags ? `<div class="strat-row"><span class="strat-row-label">运作方式</span><div class="strat-tags">${methodTags}</div></div>` : ''}
    </div>
  `;
}

function renderLineageInfo(personId) {
  if (!allData.history || !allData.history.lineages) return '';

  const lineages = allData.history.lineages;
  const personLinks = [];

  lineages.forEach(lineage => {
    (lineage.links || []).forEach(link => {
      if (link.to.figure === personId) {
        personLinks.push({
          lineageId: lineage.id,
          lineageName: lineage.name,
          lineageColor: lineage.color,
          lineageIcon: lineage.icon,
          from: link.from,
          type: link.type,
          desc: link.desc,
          lesson: link.lesson,
        });
      }
    });
  });

  if (!personLinks.length) return '';

  const typeLabels = {
    evolution: '演变', descent: '后裔', inheritance: '继承',
    institutional: '制度传承', intellectual: '思想传承'
  };

  const linkItems = personLinks.map(l => `
    <div class="lineage-link-item" style="border-left:3px solid ${l.lineageColor}">
      <div class="lineage-link-header">
        <span class="lineage-link-icon">${l.lineageIcon}</span>
        <span class="lineage-link-chain" style="color:${l.lineageColor}">${l.lineageName}</span>
        <span class="lineage-link-type">${typeLabels[l.type] || l.type}</span>
      </div>
      <div class="lineage-link-from">
        <span class="lineage-link-arrow">←</span>
        <strong>${l.from.name}</strong>
        <span class="lineage-link-era">${l.from.era.replace(/_/g, ' ')}</span>
      </div>
      <div class="lineage-link-desc">${l.desc}</div>
      <div class="lineage-link-lesson">${l.lesson}</div>
    </div>
  `).join('');

  return `
    <div class="detail-section">
      <h4>历史脉络</h4>
      <p style="font-size:11px;color:var(--text-muted);margin-bottom:8px">此人物在历史权力网络中的传承来源</p>
      <div class="lineage-links">${linkItems}</div>
    </div>
  `;
}

function showPersonDetail(panel, data) {
  let person = allData.people.find(p => p.id === data.id);

  // Historical figure
  const eraData = data._eraData;
  if (eraData) {
    const faction = currentEra && allData.history
      ? allData.history.eras.find(e => e.id === currentEra)?.factions.find(f => f.id === eraData.faction)
      : null;

    const eraName = currentEra && allData.history
      ? allData.history.eras.find(e => e.id === currentEra)?.name || ''
      : '';

    panel.querySelector('.detail-content').innerHTML = `
      <div class="detail-header">
        <div style="display:flex;gap:14px;align-items:flex-start">
          <div class="detail-avatar" style="background:${faction ? faction.color : '#7c5cfc'};border-color:${faction ? faction.color : '#7c5cfc'}">
            <span class="detail-avatar-fallback" style="display:flex">${eraData.name[0]}</span>
          </div>
          <div style="flex:1;min-width:0">
            <div class="detail-name">${eraData.name}</div>
            <div class="detail-name-zh">${eraData.nameEn || ''}</div>
            <div class="detail-role">${eraData.role}</div>
            <div style="margin-top:4px"><span class="conn-badge" style="background:rgba(124,92,252,0.15);color:var(--accent)">${eraName}</span></div>
          </div>
        </div>
        <button class="close-btn" onclick="clearSelection()">&times;</button>
      </div>
      <div class="detail-body">
        <div class="detail-section">
          <h4>简介</h4>
          <p>${eraData.description}</p>
        </div>
        <div class="detail-section">
          <h4>战略画像</h4>
          ${eraData.strategy ? `<div class="strat-strategy"><span class="strat-strategy-label">策略风格</span><span class="strat-strategy-text">${eraData.strategy}</span></div>` : ''}
          ${eraData.fate ? `<div class="strat-row"><span class="strat-row-label">结局</span><div class="strat-tags"><span class="strat-tag threat">${eraData.fate}</span></div></div>` : ''}
        </div>
        ${faction ? `
        <div class="detail-section">
          <h4>所属派系</h4>
          <div style="padding:8px 10px;background:var(--bg-primary);border-radius:6px;border:1px solid ${faction.color}30">
            <div style="font-weight:600;color:${faction.color};margin-bottom:4px">${faction.name}</div>
            <div style="font-size:11px;color:var(--text-secondary)">${faction.coreInterest}</div>
          </div>
        </div>` : ''}
      </div>
    `;
    bindDetailNavigation(panel);
    return;
  }

  if (!person) return;

  const relations = allData.relations
    .filter(r => r.source === data.id || r.target === data.id)
    .filter(r => activeRelationFilters.has(r.type));

  const personMap = {};
  allData.people.forEach(p => personMap[p.id] = p);

  const groupTags = (person.groupIds || []).map(gid => {
    const g = allData.groups.find(x => x.id === gid);
    const icon = g ? (GROUP_TYPE_ICONS[g.type] || '') : '';
    return g ? `<span class="detail-group-tag" style="color:${g.color};border-color:${g.color}">${icon} ${g.nameZh || g.name}</span>` : '';
  }).join('');

  const connCount = getConnectionCount(person.id);
  const isKey = KEY_FIGURES.has(person.id);

  const relationList = relations.map(r => {
    const otherId = r.source === data.id ? r.target : r.source;
    const other = personMap[otherId];
    const cfg = RELATION_TYPES[r.type] || {};
    const strengthDots = Array.from({ length: 5 }, (_, i) =>
      `<span class="strength-dot ${i < r.strength ? 'filled' : ''}"></span>`
    ).join('');
    const typeLabel = cfg.label || r.type;
    const subtypeLabel = SUBTYPE_LABELS[r.subtype] || '';

    const confHtml = r.confidence ? renderConfidenceBadge(r.confidence) : '';
    const srcCount = r.sources ? r.sources.length : 0;
    const srcInfoHtml = (confHtml || srcCount > 0) ?
      '<div style="margin-top:2px;display:flex;align-items:center;gap:4px">' + confHtml +
      (srcCount > 0 ? '<span style="font-size:9px;color:var(--text-muted)">' + srcCount + '个来源</span>' : '') + '</div>' : '';

    return `
      <div class="relation-item" data-node-id="${otherId}">
        <span class="relation-type-dot" style="background:${cfg.color}"></span>
        <div class="relation-info">
          <div class="relation-person">${other ? (other.nameZh || other.name) : otherId}</div>
          <div class="relation-desc">${r.description}</div>
          <div class="strength-bar">${strengthDots}</div>
          ${srcInfoHtml}
        </div>
        <div style="text-align:right;flex-shrink:0">
          <div class="relation-type-tag" style="color:${cfg.color}">${typeLabel} ${subtypeLabel}</div>
          <span class="relation-year">${r.year}</span>
        </div>
      </div>
    `;
  }).join('');

  const roleBadge = isKey ? '<span class="key-badge">核心节点</span>' : '';

  panel.querySelector('.detail-content').innerHTML = `
    <div class="detail-header">
      <div style="display:flex;gap:14px;align-items:flex-start">
        <div class="detail-avatar" style="border-color:${data.groupColor}">
          <img src="${data.photoUrl}" alt=""
               onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
          <span class="detail-avatar-fallback" style="display:none;background:${data.groupColor}">
            ${generateInitials(person.name)}
          </span>
        </div>
        <div style="flex:1;min-width:0">
          <div class="detail-name">${person.nameZh || person.name}</div>
          <div class="detail-name-zh">${person.name}</div>
          <div class="detail-role">${person.role}</div>
          <div style="margin-top:6px">${roleBadge}<span class="conn-badge">${connCount} 条关系</span></div>
        </div>
      </div>
      <button class="close-btn" onclick="clearSelection()">&times;</button>
    </div>
    <div class="detail-body">
      <div class="detail-section">
        <h4>简介</h4>
        <p>${person.description}</p>
      </div>
      <div class="detail-section">
        <h4>基本信息</h4>
        ${renderEnrichedInfo(person)}
      </div>
      <div class="detail-section">
        <h4>所属集团</h4>
        <div class="detail-group-tags">${groupTags}</div>
      </div>
      ${renderStrategicInfo(person)}
      ${renderLineageInfo(person.id)}
      ${renderCareerTimeline(person)}
      ${renderMiniRadar(data.id)}
      <div class="detail-section">
        <h4>关系网络 (${relations.length})</h4>
        <div>${relationList || '<p style="color:var(--text-muted)">无关系数据</p>'}</div>
      </div>
    </div>
  `;

  bindDetailNavigation(panel);
}

function showGroupDetail(panel, data) {
  const group = allData.groups.find(g => g.id === data.id);
  if (!group) return;

  const members = allData.people.filter(p => (p.groupIds || []).includes(data.id));
  const subGroups = allData.groups.filter(g => g.parentId === data.id);
  const icon = GROUP_TYPE_ICONS[group.type] || '';

  const memberList = members.map(m => {
    const isKey = KEY_FIGURES.has(m.id);
    const connCount = getConnectionCount(m.id);
    const group0 = allData.groups.find(g => g.id === m.groupIds[0]);
    const color = group0 ? group0.color : '#7c5cfc';
    return `
      <div class="relation-item" data-node-id="${m.id}">
        <div class="member-avatar" style="background:${color}">${generateInitials(m.name)}</div>
        <div class="relation-info">
          <div class="relation-person">${m.nameZh || m.name} ${isKey ? '<span class="key-badge-sm">核心</span>' : ''}</div>
          <div class="relation-desc">${m.role} · ${connCount}条关系</div>
        </div>
      </div>
    `;
  }).join('');

  const subGroupList = subGroups.map(sg => {
    const sgIcon = GROUP_TYPE_ICONS[sg.type] || '';
    const sgMembers = allData.people.filter(p => p.groupIds.includes(sg.id));
    return `
      <div class="relation-item" data-node-id="${sg.id}">
        <span class="relation-type-dot" style="background:${sg.color}"></span>
        <div class="relation-info">
          <div class="relation-person">${sgIcon} ${sg.nameZh || sg.name}</div>
          <div class="relation-desc">${sg.description} (${sgMembers.length}人)</div>
        </div>
      </div>
    `;
  }).join('');

  panel.querySelector('.detail-content').innerHTML = `
    <div class="detail-header">
      <div>
        <div class="detail-name">${icon} ${group.nameZh || group.name}</div>
        <div class="detail-name-zh">${group.name}</div>
        <div class="detail-role">${GROUP_TYPE_LABELS[group.type] || group.type} · ${members.length} 位成员</div>
      </div>
      <button class="close-btn" onclick="clearSelection()">&times;</button>
    </div>
    <div class="detail-body">
      <div class="detail-section">
        <h4>简介</h4>
        <p>${group.description}</p>
      </div>
      ${renderGroupStrategicInfo(group)}
      ${subGroups.length ? `
      <div class="detail-section">
        <h4>子集团 (${subGroups.length})</h4>
        <div>${subGroupList}</div>
      </div>` : ''}
      <div class="detail-section">
        <h4>成员 (${members.length})</h4>
        <div>${memberList || '<p style="color:var(--text-muted)">无成员</p>'}</div>
      </div>
    </div>
  `;

  bindDetailNavigation(panel);
}

function bindDetailNavigation(panel) {
  panel.querySelectorAll('.relation-item[data-node-id]').forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
      const nodeId = item.dataset.nodeId;
      const targetNode = cy.getElementById(nodeId);
      if (targetNode.length) {
        selectNode(targetNode);
        cy.center(targetNode, { zoom: 1.0 });
      }
    });
  });
}

// ===== EVENTS =====
function bindEvents() {
  if (!cy) return;

  cy.on('tap', 'node', (e) => {
    if (exerciseActive) { handleExerciseGraphTap(e.target); return; }
    selectNode(e.target);
  });
  cy.on('tap', (e) => { if (e.target === cy) clearSelection(); });

  const tooltip = document.getElementById('tooltip');

  cy.on('mouseover', 'node[type="person"]', (e) => {
    const d = e.target.data();
    const person = allData.people.find(p => p.id === d.id);
    const isKey = d.isKey ? ' | 核心节点' : '';
    const connCount = getConnectionCount(d.id);
    const domainDot = d.domainColor ? `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${d.domainColor};margin-right:4px;vertical-align:middle"></span>${d.domainLabel}` : '';

    // Extra info from enriched data
    let extraLine = '';
    if (person) {
      const extras = [];
      if (person.party) extras.push(person.party);
      if (person.netWorth) extras.push(person.netWorth);
      if (person.education) extras.push(person.education.split('(')[0].trim());
      if (extras.length) {
        extraLine = `<div style="color:var(--text-muted);font-size:9px;margin-top:2px">${extras.join(' · ')}</div>`;
      }
    }

    tooltip.innerHTML = `
      <div class="tip-name">${d.label.split('\n')[0]}</div>
      <div class="tip-role">${d.role}${isKey}</div>
      <div style="color:var(--text-muted);font-size:10px;margin-top:3px">${domainDot} · ${connCount} 条关系</div>
      ${extraLine}
    `;
    tooltip.style.display = 'block';
  });

  cy.on('mouseover', 'node[type="group"]', (e) => {
    const d = e.target.data();
    const members = allData.people.filter(p => (p.groupIds || []).includes(d.id));
    tooltip.innerHTML = `
      <div class="tip-name">${d.label}</div>
      <div class="tip-role">${d.description || ''}</div>
      <div style="color:var(--text-muted);font-size:10px;margin-top:2px">${members.length} 位成员</div>
    `;
    tooltip.style.display = 'block';
  });

  cy.on('mousemove', (e) => {
    if (tooltip.style.display === 'block') {
      tooltip.style.left = (e.originalEvent.clientX + 14) + 'px';
      tooltip.style.top = (e.originalEvent.clientY + 14) + 'px';
    }
  });

  cy.on('mouseout', 'node', () => { tooltip.style.display = 'none'; });

  cy.on('mouseover', 'edge', (e) => {
    const d = e.target.data();
    const personMap = {};
    allData.people.forEach(p => personMap[p.id] = p);
    const src = personMap[d.source];
    const tgt = personMap[d.target];
    const cfg = RELATION_TYPES[d.type] || {};
    const relData = allData.relations.find(r => r.id === d.id);

    let aspectsHtml = '';
    if (relData && relData.aspects && relData.aspects.length > 1) {
      aspectsHtml = '<div style="margin-top:4px;border-top:1px solid var(--border-color);padding-top:3px">' +
        relData.aspects.map(a => {
          const ac = (RELATION_TYPES[a.type] || {}).color || '#7c5cfc';
          return '<div style="font-size:9px;color:' + ac + '">' + (RELATION_TYPES[a.type]?.label || '') + ' \u00B7 ' + (SUBTYPE_LABELS[a.subtype] || '') + '</div>';
        }).join('') +
      '</div>';
    }

    tooltip.innerHTML = `
      <div class="tip-name" style="color:${cfg.color}">${SUBTYPE_LABELS[d.subtype] || d.subtype}${relData?.aspects?.length > 1 ? ' (+' + (relData.aspects.length - 1) + '\u7EF4)' : ''}</div>
      <div class="tip-role">${(src?.nameZh || src?.name)} → ${tgt?.nameZh || tgt?.name}</div>
      <div style="margin-top:4px;font-size:11px;color:var(--text-secondary)">${d.description || ''}</div>
      ${aspectsHtml}
      ${relData?.confidence ? '<div style="margin-top:4px;font-size:9px;color:var(--text-muted)">' + renderConfidenceBadge(relData.confidence) + (relData.sources?.length ? ' ' + relData.sources.length + ' 个来源' : '') + (relData.lastVerified ? ' · 更新于 ' + relData.lastVerified : '') + '</div>' : ''}
    `;
    tooltip.style.display = 'block';
  });

  cy.on('mouseout', 'edge', () => { tooltip.style.display = 'none'; });

  // Search
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) { searchResults.innerHTML = ''; return; }

    const matches = allData.people.filter(p =>
      p.name.toLowerCase().includes(query) ||
      (p.nameZh && p.nameZh.includes(query)) ||
      p.role.toLowerCase().includes(query)
    ).slice(0, 8);

    searchResults.innerHTML = matches.map(p => {
      const isKey = KEY_FIGURES.has(p.id);
      const group0 = allData.groups.find(g => g.id === p.groupIds[0]);
      const color = group0 ? group0.color : '#7c5cfc';
      return `
        <div class="search-result-item" data-id="${p.id}">
          <div style="display:flex;align-items:center;gap:8px">
            <span class="search-avatar" style="background:${color}">${generateInitials(p.name)}</span>
            <div>
              <span>${p.nameZh || p.name}</span>
              ${isKey ? '<span style="color:#f39c12;font-size:10px;margin-left:4px">核心</span>' : ''}
              <div class="name-zh" style="font-size:10px;color:var(--text-muted)">${p.name}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    searchResults.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', () => {
        const node = cy.getElementById(item.dataset.id);
        if (node.length) {
          clearSelection();
          selectNode(node);
          cy.center(node, { zoom: 1.2 });
          searchInput.value = '';
          searchResults.innerHTML = '';
        }
      });
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') clearSelection();
    if ((e.key === 'f' || e.key === 'F') && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      searchInput.focus();
    }
  });
}

// ===== STATS =====
function updateStats() {
  const visiblePeople = cy ? cy.nodes('[type="person"]:visible').length : allData.people.length;
  const visibleGroups = cy ? cy.nodes('[type="group"]:visible').length : allData.groups.length;
  const visibleEdges = cy ? cy.edges(':visible').length : allData.relations.length;
  document.getElementById('stats-text').textContent =
    `${visiblePeople} 人物 · ${visibleGroups} 集团 · ${visibleEdges} 关系`;
}

// ===== VIEW OVERLAYS =====
function removeViewOverlays() {
  document.querySelectorAll('.view-overlay-label').forEach(el => el.remove());
}

function addSpectrumOverlay(container) {
  const labels = [
    { text: '← 自由派', x: '8%', y: '92%', color: '#3498db' },
    { text: '中间派', x: '46%', y: '92%', color: '#95a5a6' },
    { text: '民粹派/保守派 →', x: '62%', y: '92%', color: '#e74c3c' },
    { text: '↑ 影响力', x: '2%', y: '10%', color: 'var(--text-muted)' },
  ];
  labels.forEach(l => {
    const el = document.createElement('div');
    el.className = 'view-overlay-label spectrum-label';
    el.textContent = l.text;
    el.style.cssText = `left:${l.x};top:${l.y};color:${l.color};`;
    container.appendChild(el);
  });
}

function addIndustryOverlay(container) {
  const domainKeys = Object.keys(DOMAINS);
  const spread = 320;
  domainKeys.forEach((key, i) => {
    const angle = (i / domainKeys.length) * Math.PI * 2 - Math.PI / 2;
    // Convert graph coords (center 500,300) to percentage
    const px = ((500 + Math.cos(angle) * spread) / 1000 * 100).toFixed(1);
    const py = ((300 + Math.sin(angle) * spread) / 600 * 100).toFixed(1);
    const el = document.createElement('div');
    el.className = 'view-overlay-label industry-label';
    el.textContent = DOMAINS[key].label;
    el.style.cssText = `left:${px}%;top:${py}%;color:${DOMAINS[key].color};transform:translate(-50%,-50%)`;
    container.appendChild(el);
  });
}

function addWealthOverlay(container) {
  const rings = [
    { label: '$1000亿+', r: 140 },
    { label: '$100亿+', r: 260 },
    { label: '$10亿+', r: 380 },
    { label: '其他', r: 490 },
  ];
  rings.forEach(ring => {
    const el = document.createElement('div');
    el.className = 'view-overlay-label wealth-ring-label';
    el.textContent = ring.label;
    el.style.cssText = `left:calc(50% + ${ring.r}px);top:calc(50% - 12px);transform:translateX(8px)`;
    container.appendChild(el);
  });
}

function addGenerationOverlay(container) {
  const decadeGroups = {};
  allData.people.forEach(p => {
    const d = (Math.floor((p.birthYear || 1970) / 10)) * 10;
    if (!decadeGroups[d]) decadeGroups[d] = 0;
    decadeGroups[d]++;
  });
  const decades = Object.keys(decadeGroups).map(Number).sort((a, b) => a - b);
  const bandH = 600 / Math.max(decades.length, 1);
  const margin = 80;
  decades.forEach((decade, di) => {
    const y = margin + di * bandH;
    const el = document.createElement('div');
    el.className = 'view-overlay-label gen-band-label';
    el.textContent = `${decade}s`;
    el.style.cssText = `left:12px;top:${y - 8}px`;
    container.appendChild(el);
  });
}

function addInstitutionOverlay(container) {
  const instGroups = {};
  allData.people.forEach(p => {
    const orgs = p.orgs || [];
    const primary = orgs.find(o => o.type === 'government') ||
                    orgs.find(o => o.type === 'corporate') ||
                    orgs[0];
    const key = primary ? primary.name : '独立';
    const type = primary ? primary.type : 'none';
    if (!instGroups[key]) instGroups[key] = { count: 0, type };
    instGroups[key].count++;
  });
  const cx = 500, cy = 300, spread = 300;
  const multi = {};
  Object.entries(instGroups).forEach(([name, data]) => {
    if (data.count >= 2) multi[name] = data;
  });
  const keys = Object.keys(multi);
  keys.forEach((name, i) => {
    const angle = (i / keys.length) * Math.PI * 2 - Math.PI / 2;
    const px = ((cx + Math.cos(angle) * spread) / 1000 * 100).toFixed(1);
    const py = ((cy + Math.sin(angle) * spread) / 600 * 100).toFixed(1);
    const el = document.createElement('div');
    el.className = 'view-overlay-label inst-label';
    el.textContent = name;
    el.style.cssText = `left:${px}%;top:${py}%;transform:translate(-50%,-50%)`;
    container.appendChild(el);
  });
}

// ===== VIEW TOAST =====
let viewToastTimer = null;
function showViewToast(title, desc) {
  let toast = document.getElementById('view-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'view-toast';
    toast.className = 'view-toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<div class="view-toast-title">${title}</div>${desc ? `<div class="view-toast-desc">${desc}</div>` : ''}`;
  toast.classList.add('show');
  clearTimeout(viewToastTimer);
  viewToastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== HISTORICAL ATLAS =====
function renderHistoryEraList() {
  const container = document.getElementById('history-era-list');
  if (!container || !allData.history) return;

  const eras = allData.history.eras || [];
  container.innerHTML = eras.map(era => `
    <div class="era-card ${historyMode && currentEra === era.id ? 'active' : ''}" data-era="${era.id}" onclick="enterHistoricalEra('${era.id}')">
      <div class="era-card-header">
        <span class="era-card-dot" style="background:${era.color}"></span>
        <span class="era-card-name">${era.name}</span>
        <span class="era-card-period">${era.period}</span>
      </div>
      <div class="era-card-desc">${era.description.slice(0, 40)}...</div>
      <div class="era-card-meta">${era.figures.length}人 · ${era.factions.length}派 · ${era.events.length}事件</div>
    </div>
  `).join('');

  // Pattern analysis button
  const patterns = allData.history.patterns || [];
  if (patterns.length) {
    container.innerHTML += `
      <button class="pattern-btn" onclick="showHistoricalPatterns()">
        <span>🔄</span> 跨时代规律分析
      </button>
    `;
  }

  // Lineage cards
  const lineages = allData.history.lineages || [];
  if (lineages.length) {
    container.innerHTML += `<div style="margin-top:10px;font-size:11px;color:var(--text-muted);font-weight:600">权力传承脉络</div>`;
    lineages.forEach(lineage => {
      const linkCount = (lineage.links || []).filter(l => l.to.figure.startsWith('p_')).length;
      container.innerHTML += `
        <div class="lineage-sidebar-card" onclick="showLineageDetail('${lineage.id}')" style="border-left:3px solid ${lineage.color}">
          <div class="lineage-sidebar-header">
            <span class="lineage-sidebar-icon">${lineage.icon}</span>
            <span class="lineage-sidebar-name">${lineage.name}</span>
          </div>
          <div class="lineage-sidebar-desc">${lineage.description.slice(0, 30)}...</div>
          <div class="lineage-sidebar-meta">${lineage.links.length}个传承环节 · 连接${linkCount}位现代人物</div>
        </div>
      `;
    });
  }
}

function enterHistoricalEra(eraId) {
  if (!cy || !allData.history) return;
  const era = allData.history.eras.find(e => e.id === eraId);
  if (!era) return;

  historyMode = true;
  currentEra = eraId;
  clearAnalysis();
  clearPathHighlight();
  clearSecondDegree();

  // Build historical graph data
  const historicalElements = [];

  // Add faction group nodes
  era.factions.forEach(f => {
    historicalElements.push({
      group: 'nodes', data: {
        id: `hg_${f.id}`, type: 'group', label: f.name,
        nameZh: f.name, name: f.nameEn,
        color: f.color,
      }
    });
  });

  // Add person nodes
  era.figures.forEach(f => {
    const faction = era.factions.find(fc => fc.id === f.faction);
    const color = faction ? faction.color : '#7c5cfc';
    historicalElements.push({
      group: 'nodes', data: {
        id: f.id, type: 'person',
        label: f.name, nameZh: f.name, name: f.nameEn,
        role: f.role, nationality: '', birthYear: 0,
        description: f.description,
        groupIds: faction ? [f.id] : [],
        groupColor: color,
        photoUrl: null,
        domain: f.domain,
        importance: f.importance,
        _eraData: f,
      }
    });
  });

  // Add edges
  era.relations.forEach((r, i) => {
    const typeCfg = RELATION_TYPES[r.type] || {};
    historicalElements.push({
      group: 'edges', data: {
        id: `hr_${i}`, source: r.source, target: r.target,
        type: r.type, label: typeCfg.label || '',
        description: r.description,
        strength: r.strength || 3,
        year: r.year,
      }
    });
  });

  // Clear and rebuild graph
  cy.elements().remove();
  cy.add(historicalElements);
  cy.style(getStylesheet());

  // Layout: group by faction
  const positions = {};
  const cx = 500, cy = 300, spread = 280;
  era.factions.forEach((f, fi) => {
    const members = era.figures.filter(p => p.faction === f.id);
    const angle = (fi / era.factions.length) * Math.PI * 2 - Math.PI / 2;
    const gcx = cx + Math.cos(angle) * spread;
    const gcy = cy + Math.sin(angle) * spread;
    const r = Math.max(60, Math.min(140, 30 + members.length * 15));

    // Position group node
    positions[`hg_${f.id}`] = { x: gcx, y: gcy };

    members.forEach((m, j) => {
      const ma = (j / members.length) * Math.PI * 2 - Math.PI / 2 + seededRandom(m.name.charCodeAt(0)) * 0.5;
      const mr = members.length === 1 ? 0 : r * (0.5 + seededRandom(m.name.charCodeAt(1)) * 0.5);
      positions[m.id] = { x: gcx + Math.cos(ma) * mr, y: gcy + Math.sin(ma) * mr };
    });
  });

  cy.layout({
    name: 'preset', positions,
    animate: true, animationDuration: 800, fit: true, padding: 50
  }).run();

  // Show group nodes
  cy.nodes('[type="group"]').removeClass('map-hidden hidden');

  // Update UI
  document.querySelectorAll('.era-card').forEach(c => c.classList.toggle('active', c.dataset.era === eraId));
  document.getElementById('btn-return-modern').style.display = 'flex';

  // Background
  const container = document.getElementById('graph-container');
  container.style.backgroundImage = '';
  container.style.backgroundSize = '';
  container.style.backgroundPosition = '';

  // Show era info in detail panel
  showEraDetail(era);

  showViewToast(era.name, era.description);
}

function returnToModern() {
  if (!cy) return;
  historyMode = false;
  currentEra = null;
  document.getElementById('btn-return-modern').style.display = 'none';
  document.querySelectorAll('.era-card').forEach(c => c.classList.remove('active'));

  // Close detail panel
  const panel = document.getElementById('detail-panel');
  panel.classList.remove('open');

  // Rebuild modern graph
  renderGraph();
  switchView('force');
}

function showEraDetail(era) {
  const panel = document.getElementById('detail-panel');

  const figureList = era.figures.map(f => {
    const faction = era.factions.find(fc => fc.id === f.faction);
    const color = faction ? faction.color : '#7c5cfc';
    return `
      <div class="relation-item" data-node-id="${f.id}">
        <div class="member-avatar" style="background:${color}">${f.name[0]}</div>
        <div class="relation-info">
          <div class="relation-person">${f.name} ${f.nameEn ? `<span style="color:var(--text-muted);font-size:10px">${f.nameEn}</span>` : ''}</div>
          <div class="relation-desc">${f.role}</div>
          <div class="relation-desc" style="color:var(--text-muted);font-size:10px">${f.description}</div>
        </div>
      </div>`;
  }).join('');

  const factionList = era.factions.map(f => `
    <div class="era-faction-item">
      <span class="era-faction-dot" style="background:${f.color}"></span>
      <div>
        <div class="era-faction-name">${f.name}</div>
        <div class="era-faction-interest">${f.coreInterest}</div>
      </div>
    </div>
  `).join('');

  const eventList = era.events.map(e => `
    <div class="knowledge-event">
      <span class="knowledge-year">${e.year < 0 ? '前' + Math.abs(e.year) : e.year}</span>
      <span class="knowledge-text">${e.text}</span>
    </div>
  `).join('');

  panel.querySelector('.detail-content').innerHTML = `
    <div class="detail-header">
      <div>
        <div class="detail-name">${era.name}</div>
        <div class="detail-name-zh">${era.nameEn}</div>
        <div class="detail-role">${era.period} · ${era.figures.length}人 · ${era.factions.length}派</div>
      </div>
      <button class="close-btn" onclick="document.getElementById('detail-panel').classList.remove('open')">&times;</button>
    </div>
    <div class="detail-body">
      <div class="detail-section">
        <h4>概述</h4>
        <p>${era.description}</p>
      </div>
      <div class="detail-section">
        <h4>历史教训</h4>
        <div class="strat-strategy">
          <span class="strat-strategy-label">规律</span>
          <span class="strat-strategy-text">${era.pattern}</span>
        </div>
        <p style="font-size:11px;color:var(--text-secondary);line-height:1.6;margin-top:6px">${era.lesson}</p>
      </div>
      <div class="detail-section">
        <h4>利益集团 (${era.factions.length})</h4>
        <div>${factionList}</div>
      </div>
      <div class="detail-section">
        <h4>关键人物 (${era.figures.length})</h4>
        <div>${figureList}</div>
      </div>
      <div class="detail-section">
        <h4>时间线 (${era.events.length})</h4>
        <div>${eventList}</div>
      </div>
    </div>
  `;

  panel.classList.add('open');
  bindDetailNavigation(panel);
}

function showLineageDetail(lineageId) {
  if (!allData.history || !allData.history.lineages) return;
  const lineage = allData.history.lineages.find(l => l.id === lineageId);
  if (!lineage) return;

  const typeLabels = {
    evolution: '演变', descent: '后裔', inheritance: '继承',
    institutional: '制度传承', intellectual: '思想传承'
  };

  const linkItems = (lineage.links || []).map((link, i) => {
    const eraLabel = {
      roman_triumvirate: '罗马', medici: '文艺复兴', american_founding: '美国建国',
      gilded_age: '镀金时代', cold_war_mic: '冷战', neoliberal_revolution: '新自由革命',
      modern: '现代'
    };
    const fromEra = eraLabel[link.from.era] || link.from.era;
    const toEra = eraLabel[link.to.era] || link.to.era;

    return `
      <div class="lineage-detail-link" style="border-left-color:${lineage.color}">
        <div class="lineage-detail-num">${i + 1}</div>
        <div class="lineage-detail-content">
          <div class="lineage-detail-connection">
            <span class="lineage-detail-person">${link.from.name}</span>
            <span class="lineage-detail-era-tag">${fromEra}</span>
            <span class="lineage-detail-arrow">→</span>
            <span class="lineage-detail-person">${link.to.name}</span>
            <span class="lineage-detail-era-tag">${toEra}</span>
          </div>
          <div class="lineage-detail-type-tag">${typeLabels[link.type] || link.type}</div>
          <div class="lineage-detail-desc">${link.desc}</div>
          <div class="lineage-detail-lesson">💡 ${link.lesson}</div>
        </div>
      </div>
    `;
  }).join('');

  const panel = document.getElementById('detail-panel');
  panel.classList.add('active');
  panel.querySelector('.detail-content').innerHTML = `
    <div class="detail-header">
      <div>
        <div class="detail-name">${lineage.icon} ${lineage.name}</div>
        <div class="detail-name-zh">${lineage.nameEn}</div>
        <div class="detail-role">${lineage.links.length}个传承环节</div>
      </div>
      <button class="close-btn" onclick="clearSelection()">&times;</button>
    </div>
    <div class="detail-body">
      <div class="detail-section">
        <h4>核心论点</h4>
        <p>${lineage.thesis}</p>
      </div>
      <div class="detail-section">
        <h4>传承链条</h4>
        <div class="lineage-detail-chain">${linkItems}</div>
      </div>
    </div>
  `;
}

function showHistoricalPatterns() {
  const patterns = allData.history.patterns || [];
  const container = document.getElementById('history-patterns');
  if (container.style.display === 'block') {
    container.style.display = 'none';
    return;
  }
  container.style.display = 'block';
  container.innerHTML = `
    <div class="pattern-list">
      ${patterns.map(p => `
        <div class="pattern-item">
          <div class="pattern-name">${p.name}</div>
          <div class="pattern-desc">${p.description}</div>
          <div class="pattern-eras">${p.eras.map(eid => {
            const e = allData.history.eras.find(x => x.id === eid);
            return e ? `<span style="color:${e.color}">${e.name}</span>` : '';
          }).join(' → ')}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// ===== DEEP ANALYSIS =====
let activeAnalysis = null;

function clearAnalysis() {
  if (!cy) return;
  activeAnalysis = null;
  cy.nodes().removeClass('analysis-highlight analysis-dim analysis-bottleneck analysis-bridge analysis-circle analysis-heatmap-0 analysis-heatmap-1 analysis-heatmap-2 analysis-heatmap-3 analysis-heatmap-4 analysis-removed analysis-impact analysis-inst analysis-personal topic-pump-highlight topic-short-highlight topic-insider-highlight topic-regulatory-highlight topic-analysis-dim');
  cy.edges().removeClass('analysis-dim analysis-highlight analysis-inferred confidence-dimmed');
  document.querySelectorAll('.analysis-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('analysis-hint').style.display = 'none';
  document.getElementById('analysis-result').style.display = 'none';
  removeAnalysisEdges();
}

function removeAnalysisEdges() {
  cy.edges('.analysis-edge').remove();
}

function showAnalysisHint(text) {
  const el = document.getElementById('analysis-hint');
  el.textContent = text;
  el.style.display = 'block';
}

function showAnalysisResult(html) {
  const el = document.getElementById('analysis-result');
  el.innerHTML = html;
  el.style.display = 'block';
}

function getPersonById(id) {
  return allData.people.find(p => p.id === id);
}

function getRelationById(id) {
  return allData.relations.find(r => r.id === id);
}

function renderConfidenceBadge(confidence) {
  const cfg = CONFIDENCE_LABELS[confidence];
  if (!cfg) return '';
  return '<span class="confidence-badge confidence-' + confidence + '">' + cfg.label + '</span>';
}

// --- Confidence Filter ---
function renderConfidenceFilters() {
  const container = document.getElementById('confidence-filters');
  if (!container) return;
  const counts = { high: 0, medium: 0, low: 0, none: 0 };
  allData.relations.forEach(r => {
    if (r.confidence) counts[r.confidence]++;
    else counts.none++;
  });
  let html = '';
  Object.entries(CONFIDENCE_LABELS).forEach(function([key, cfg]) {
    html += '<div class="filter-item confidence-filter" data-confidence="' + key + '" onclick="toggleConfidenceFilter(\'' + key + '\')">' +
      '<span class="filter-dot" style="background:' + cfg.color + '"></span>' +
      '<span class="filter-label">' + cfg.label + '</span>' +
      '<span class="filter-count">' + counts[key] + '</span></div>';
  });
  html += '<div class="filter-item confidence-filter" data-confidence="none" onclick="toggleConfidenceFilter(\'none\')">' +
    '<span class="filter-dot" style="background:var(--text-muted)"></span>' +
    '<span class="filter-label">未评级</span>' +
    '<span class="filter-count">' + counts.none + '</span></div>';
  container.innerHTML = html;
}

function toggleConfidenceFilter(level) {
  if (activeConfidenceFilter === level) {
    activeConfidenceFilter = null;
  } else {
    activeConfidenceFilter = level;
  }
  document.querySelectorAll('.confidence-filter').forEach(function(el) {
    el.classList.toggle('active', el.dataset.confidence === activeConfidenceFilter);
  });
  applyConfidenceFilter();
}

function applyConfidenceFilter() {
  if (!cy) return;
  cy.edges().forEach(function(e) {
    if (!activeConfidenceFilter) { e.removeClass('confidence-dimmed'); return; }
    const relData = getRelationById(e.data().id);
    const relConf = relData ? (relData.confidence || 'none') : 'none';
    if (relConf === activeConfidenceFilter) {
      e.removeClass('confidence-dimmed');
    } else {
      e.addClass('confidence-dimmed');
    }
  });
}

// --- Career Timeline Renderer ---
function renderCareerTimeline(person) {
  if (!person.careerHistory || person.careerHistory.length === 0) return '';
  const sorted = person.careerHistory.slice().sort(function(a, b) { return (a.start || 0) - (b.start || 0); });
  let items = '';
  sorted.forEach(function(h) {
    const color = SECTOR_COLORS[h.sector] || '#666';
    const label = SECTOR_LABELS[h.sector] || h.sector;
    const period = (h.start || '?') + (h.end ? ' - ' + h.end : ' - 至今');
    items += '<div class="career-timeline-item" style="border-left-color:' + color + '">' +
      '<div class="career-timeline-dot" style="background:' + color + '"></div>' +
      '<div class="career-timeline-content">' +
      '<div class="career-timeline-period">' + period + '</div>' +
      '<div class="career-timeline-role">' + h.org + ' <span style="color:var(--text-muted);font-size:11px">' + h.role + '</span></div>' +
      '<span class="career-timeline-sector" style="color:' + color + '">' + label + '</span>' +
      '</div></div>';
  });
  const badge = person.revolvingDoor ?
    '<span class="key-badge" style="background:rgba(243,156,18,0.15);color:#f39c12">旋转门人物</span>' : '';
  return '<div class="detail-section"><h4>职业轨迹</h4>' +
    (badge ? '<div style="margin-bottom:8px">' + badge + '</div>' : '') +
    '<div class="career-timeline">' + items + '</div></div>';
}

// --- Power Index Centrality ---
function computeDegreeCentrality() {
  const scores = {};
  allData.people.forEach(function(p) { scores[p.id] = 0; });
  allData.relations.forEach(function(r) {
    scores[r.source] = (scores[r.source] || 0) + 1;
    scores[r.target] = (scores[r.target] || 0) + 1;
  });
  const N = allData.people.length;
  Object.keys(scores).forEach(function(id) { scores[id] /= (N - 1); });
  return scores;
}

function computeClosenessCentrality() {
  const adj = {};
  allData.people.forEach(function(p) { adj[p.id] = new Set(); });
  allData.relations.forEach(function(r) {
    adj[r.source].add(r.target);
    adj[r.target].add(r.source);
  });
  const ids = allData.people.map(function(p) { return p.id; });
  const scores = {};
  ids.forEach(function(s) {
    const dist = {};
    ids.forEach(function(v) { dist[v] = -1; });
    dist[s] = 0;
    const queue = [s]; let qi = 0;
    while (qi < queue.length) {
      const cur = queue[qi++];
      adj[cur].forEach(function(w) {
        if (dist[w] === -1) { dist[w] = dist[cur] + 1; queue.push(w); }
      });
    }
    const reachable = ids.filter(function(id) { return dist[id] > 0; });
    if (reachable.length === 0) { scores[s] = 0; return; }
    const totalDist = reachable.reduce(function(sum, id) { return sum + dist[id]; }, 0);
    scores[s] = reachable.length / totalDist;
  });
  return scores;
}

function computeEigenvectorCentrality(iterations) {
  iterations = iterations || 20;
  const adj = {};
  allData.people.forEach(function(p) { adj[p.id] = new Set(); });
  allData.relations.forEach(function(r) {
    adj[r.source].add(r.target);
    adj[r.target].add(r.source);
  });
  const ids = allData.people.map(function(p) { return p.id; });
  let scores = {};
  ids.forEach(function(id) { scores[id] = 1; });
  for (let iter = 0; iter < iterations; iter++) {
    const newScores = {};
    ids.forEach(function(id) {
      let sum = 0;
      adj[id].forEach(function(neighbor) { sum += scores[neighbor] || 0; });
      newScores[id] = sum;
    });
    const maxVal = Math.max.apply(null, Object.values(newScores).concat([1]));
    ids.forEach(function(id) { scores[id] = newScores[id] / maxVal; });
  }
  return scores;
}

function computeBetweennessCentrality() {
  const betweenness = {};
  allData.people.forEach(function(p) { betweenness[p.id] = 0; });
  const adj = {};
  allData.people.forEach(function(p) { adj[p.id] = new Set(); });
  allData.relations.forEach(function(r) {
    adj[r.source].add(r.target);
    adj[r.target].add(r.source);
  });
  const ids = allData.people.map(function(p) { return p.id; });
  ids.forEach(function(s) {
    const dist = {}, pred = {}, sigma = {};
    ids.forEach(function(v) { dist[v] = Infinity; pred[v] = []; sigma[v] = 0; });
    dist[s] = 0; sigma[s] = 1;
    const queue = [s]; let qi = 0; const order = [];
    while (qi < queue.length) {
      const v = queue[qi++];
      order.push(v);
      adj[v].forEach(function(w) {
        if (dist[w] === Infinity) { dist[w] = dist[v] + 1; queue.push(w); }
        if (dist[w] === dist[v] + 1) { sigma[w] += sigma[v]; pred[w].push(v); }
      });
    }
    const delta = {};
    ids.forEach(function(v) { delta[v] = 0; });
    for (let i = order.length - 1; i >= 0; i--) {
      const w = order[i];
      pred[w].forEach(function(v) { delta[v] += (sigma[v] / sigma[w]) * (1 + delta[w]); });
      if (w !== s) betweenness[w] += delta[w];
    }
  });
  const N = ids.length;
  const norm = (N - 1) * (N - 2) || 1;
  ids.forEach(function(id) { betweenness[id] /= norm; });
  return betweenness;
}

function computePowerIndex() {
  const degree = computeDegreeCentrality();
  const betweenness = computeBetweennessCentrality();
  const closeness = computeClosenessCentrality();
  const eigenvector = computeEigenvectorCentrality();
  const normalize = function(scores) {
    const max = Math.max.apply(null, Object.values(scores).concat([1]));
    const result = {};
    Object.keys(scores).forEach(function(id) { result[id] = scores[id] / max; });
    return result;
  };
  const normDegree = normalize(degree);
  const normBetween = normalize(betweenness);
  const normClose = normalize(closeness);
  const normEigen = normalize(eigenvector);
  const powerIndex = {};
  allData.people.forEach(function(p) {
    powerIndex[p.id] =
      0.2 * (normDegree[p.id] || 0) +
      0.3 * (normBetween[p.id] || 0) +
      0.2 * (normClose[p.id] || 0) +
      0.3 * (normEigen[p.id] || 0);
  });
  return { degree: degree, betweenness: betweenness, closeness: closeness, eigenvector: eigenvector,
           powerIndex: powerIndex, normDegree: normDegree, normBetween: normBetween,
           normClose: normClose, normEigen: normEigen };
}

function renderRadarChart(metrics, personId, size) {
  size = size || 160;
  const labels = ['度中心性', '中介中心性', '接近中心性', '特征向量', '权力指数'];
  const keys = ['normDegree', 'normBetween', 'normClose', 'normEigen', 'powerIndex'];
  const values = keys.map(function(k) { return Math.min(1, metrics[k][personId] || 0); });
  const n = labels.length;
  const cx = size / 2, cy2 = size / 2, r = size / 2 - 24;
  const angleStep = (2 * Math.PI) / n;
  const startAngle = -Math.PI / 2;
  let gridSvg = '';
  for (let level = 1; level <= 3; level++) {
    const lr = r * level / 3;
    const points = [];
    for (let i = 0; i < n; i++) {
      const angle = startAngle + i * angleStep;
      points.push((cx + lr * Math.cos(angle)).toFixed(1) + ',' + (cy2 + lr * Math.sin(angle)).toFixed(1));
    }
    gridSvg += '<polygon points="' + points.join(' ') + '" fill="none" stroke="rgba(106,106,128,0.2)" stroke-width="1"/>';
  }
  let axisSvg = '';
  for (let i = 0; i < n; i++) {
    const angle = startAngle + i * angleStep;
    axisSvg += '<line x1="' + cx + '" y1="' + cy2 + '" x2="' + (cx + r * Math.cos(angle)).toFixed(1) + '" y2="' + (cy2 + r * Math.sin(angle)).toFixed(1) + '" stroke="rgba(106,106,128,0.15)" stroke-width="1"/>';
  }
  const dataPoints = values.map(function(v, i) {
    const angle = startAngle + i * angleStep;
    const vr = r * v;
    return (cx + vr * Math.cos(angle)).toFixed(1) + ',' + (cy2 + vr * Math.sin(angle)).toFixed(1);
  });
  const dataSvg = '<polygon points="' + dataPoints.join(' ') + '" fill="rgba(124,92,252,0.15)" stroke="#7c5cfc" stroke-width="2"/>';
  const dotsSvg = values.map(function(v, i) {
    const angle = startAngle + i * angleStep;
    const vr = r * v;
    return '<circle cx="' + (cx + vr * Math.cos(angle)).toFixed(1) + '" cy="' + (cy2 + vr * Math.sin(angle)).toFixed(1) + '" r="3" fill="#7c5cfc" stroke="#08080d" stroke-width="1.5"/>';
  }).join('');
  const labelsSvg = labels.map(function(label, i) {
    const angle = startAngle + i * angleStep;
    const lr = r + 16;
    const x = cx + lr * Math.cos(angle);
    const y = cy2 + lr * Math.sin(angle);
    const anchor = i === 0 ? 'middle' : (angle > -Math.PI / 2 && angle < Math.PI / 2) ? 'start' : 'end';
    const pct = Math.round(values[i] * 100);
    return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + anchor + '" dominant-baseline="middle" fill="#6a6a80" font-size="9">' + label + ' ' + pct + '%</text>';
  }).join('');
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" style="display:block;margin:0 auto">' + gridSvg + axisSvg + dataSvg + dotsSvg + labelsSvg + '</svg>';
}

function renderMiniRadar(personId) {
  if (!cachedPowerMetrics) return '';
  const radarHtml = renderRadarChart(cachedPowerMetrics, personId, 140);
  const score = cachedPowerMetrics.powerIndex[personId] || 0;
  const sorted = Object.entries(cachedPowerMetrics.powerIndex).sort(function(a, b) { return b[1] - a[1]; });
  const rank = sorted.findIndex(function(e) { return e[0] === personId; }) + 1;
  return '<div class="detail-section"><h4>权力指数</h4>' +
    '<div style="display:flex;align-items:center;gap:12px;margin-bottom:8px"><div>' +
    '<div class="info-wealth-value" style="color:var(--accent)">' + (score * 100).toFixed(0) + '</div>' +
    '<div class="info-wealth-label">综合得分 · 排名#' + rank + '</div></div></div>' +
    radarHtml + '</div>';
}

// --- 1. Dependency Analysis ---
function analyzeDependency() {
  if (!cy) return;
  clearAnalysis();
  activeAnalysis = 'dependency';

  document.getElementById('btn-dependency').classList.add('active');

  // Determine dependency direction: who depends on whom
  const depIn = {}; // how many depend on this person
  const depOut = {}; // how many this person depends on
  allData.people.forEach(p => { depIn[p.id] = 0; depOut[p.id] = 0; });

  allData.relations.forEach(r => {
    const dep = getDependencyTarget(r);
    if (dep === 'target') {
      depIn[r.target] = (depIn[r.target] || 0) + 1;
      depOut[r.source] = (depOut[r.source] || 0) + 1;
    } else if (dep === 'source') {
      depIn[r.source] = (depIn[r.source] || 0) + 1;
      depOut[r.target] = (depOut[r.target] || 0) + 1;
    }
  });

  // Bottleneck score = depIn - depOut (net dependency provider)
  const scores = {};
  allData.people.forEach(p => {
    scores[p.id] = (depIn[p.id] || 0) - (depOut[p.id] || 0);
  });

  const maxScore = Math.max(...Object.values(scores), 1);
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);

  // Visualize: top bottlenecks get highlighted
  const topN = new Set(sorted.slice(0, 8).map(e => e[0]));
  cy.nodes('[type="person"]').forEach(n => {
    if (topN.has(n.id())) n.addClass('analysis-bottleneck');
    else n.addClass('analysis-dim');
  });

  // Show result
  const topList = sorted.slice(0, 8).map(([id, score], i) => {
    const p = getPersonById(id);
    const bar = Math.abs(score) / maxScore * 100;
    const isBottleneck = score > 0;
    return `<div class="analysis-rank-item">
      <span class="analysis-rank-num">${i + 1}</span>
      <span class="analysis-rank-name">${p.nameZh}</span>
      <div class="analysis-rank-bar-wrap">
        <div class="analysis-rank-bar ${isBottleneck ? 'bottleneck' : 'dependent'}" style="width:${bar}%"></div>
      </div>
      <span class="analysis-rank-score">${isBottleneck ? '+' : ''}${score}</span>
    </div>`;
  }).join('');

  showAnalysisResult(`
    <div class="analysis-result-title">依赖瓶颈排名</div>
    <div class="analysis-result-desc">正值=被依赖多（权力瓶颈），负值=依赖他人多</div>
    ${topList}
    <button class="analysis-close-btn" onclick="clearAnalysis()">关闭分析</button>
  `);
}

function getDependencyTarget(rel) {
  const t = rel.type;
  const st = rel.subtype;
  if (t === 'power') {
    if (['appointment', 'subordinate', 'patron_client', 'former_ally'].includes(st)) return 'target';
  }
  if (t === 'capital') {
    if (['investment', 'donor', 'co_investment'].includes(st)) return 'target';
  }
  if (t === 'social') {
    if (['mentor', 'institutional'].includes(st)) return 'target';
  }
  return null; // mutual
}

// --- 2. Bridge / Betweenness Analysis ---
function analyzeBridges() {
  if (!cy) return;
  clearAnalysis();
  activeAnalysis = 'bridges';
  document.getElementById('btn-bridges').classList.add('active');

  // Compute betweenness centrality (simplified)
  const betweenness = {};
  allData.people.forEach(p => { betweenness[p.id] = 0; });

  const adj = {};
  allData.people.forEach(p => { adj[p.id] = new Set(); });
  allData.relations.forEach(r => {
    adj[r.source].add(r.target);
    adj[r.target].add(r.source);
  });

  // Brandes algorithm (simplified BFS)
  const ids = allData.people.map(p => p.id);
  ids.forEach(s => {
    const dist = {}; const pred = {}; const sigma = {};
    ids.forEach(v => { dist[v] = Infinity; pred[v] = []; sigma[v] = 0; });
    dist[s] = 0; sigma[s] = 1;
    const queue = [s]; let qi = 0;
    const order = [];
    while (qi < queue.length) {
      const v = queue[qi++];
      order.push(v);
      adj[v].forEach(w => {
        if (dist[w] === Infinity) { dist[w] = dist[v] + 1; queue.push(w); }
        if (dist[w] === dist[v] + 1) { sigma[w] += sigma[v]; pred[w].push(v); }
      });
    }
    const delta = {};
    ids.forEach(v => { delta[v] = 0; });
    for (let i = order.length - 1; i >= 0; i--) {
      const w = order[i];
      pred[w].forEach(v => { delta[v] += (sigma[v] / sigma[w]) * (1 + delta[w]); });
      if (w !== s) betweenness[w] += delta[w];
    }
  });

  const maxB = Math.max(...Object.values(betweenness), 1);
  const sorted = Object.entries(betweenness).sort((a, b) => b[1] - a[1]);

  const topN = new Set(sorted.slice(0, 10).map(e => e[0]));
  cy.nodes('[type="person"]').forEach(n => {
    if (topN.has(n.id())) n.addClass('analysis-bridge');
    else n.addClass('analysis-dim');
  });

  const bridgeList = sorted.slice(0, 10).map(([id, score], i) => {
    const p = getPersonById(id);
    const bar = score / maxB * 100;
    return `<div class="analysis-rank-item">
      <span class="analysis-rank-num">${i + 1}</span>
      <span class="analysis-rank-name">${p.nameZh}</span>
      <div class="analysis-rank-bar-wrap">
        <div class="analysis-rank-bar bridge" style="width:${bar}%"></div>
      </div>
      <span class="analysis-rank-score">${(score).toFixed(1)}</span>
    </div>`;
  }).join('');

  showAnalysisResult(`
    <div class="analysis-result-title">信息桥梁排名</div>
    <div class="analysis-result-desc">中介中心性越高，越能控制信息在不同群体间流动</div>
    ${bridgeList}
    <button class="analysis-close-btn" onclick="clearAnalysis()">关闭分析</button>
  `);
}

// --- 3. Hidden Interest Circles ---
function analyzeHiddenCircles() {
  if (!cy) return;
  clearAnalysis();
  activeAnalysis = 'hidden';
  document.getElementById('btn-hidden').classList.add('active');

  // Find pairs with no direct relation but high attribute similarity
  const existingPairs = new Set();
  allData.relations.forEach(r => {
    existingPairs.add(r.source < r.target ? `${r.source}|${r.target}` : `${r.target}|${r.source}`);
  });

  const inferred = [];
  const ids = allData.people.map(p => p.id);

  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      const a = getPersonById(ids[i]);
      const b = getPersonById(ids[j]);
      const pairKey = `${ids[i]}|${ids[j]}`;
      if (existingPairs.has(pairKey)) continue;

      let similarity = 0;
      // Same party
      if (a.party && b.party && a.party === b.party) similarity += 2;
      // Same leaning
      if (a.leaning && b.leaning && a.leaning === b.leaning) similarity += 2;
      // Shared group
      const sharedGroups = (a.groupIds || []).filter(g => (b.groupIds || []).includes(g));
      similarity += sharedGroups.length * 2;
      // Shared education
      if (a.education && b.education) {
        const aWords = a.education.split(/[\s,，、]+/);
        const bWords = b.education.split(/[\s,，、]+/);
        const overlap = aWords.filter(w => w.length > 2 && bWords.includes(w));
        similarity += overlap.length * 1.5;
      }
      // Shared locations
      const aLocs = new Set((a.locations || []).map(l => l.city));
      const bLocs = new Set((b.locations || []).map(l => l.city));
      aLocs.forEach(l => { if (bLocs.has(l)) similarity += 1; });
      // Policy overlap
      const aPolicies = new Set((a.policies || []).filter(p => p.stance === '支持').map(p => p.issue));
      const bPolicies = new Set((b.policies || []).filter(p => p.stance === '支持').map(p => p.issue));
      aPolicies.forEach(p => { if (bPolicies.has(p)) similarity += 0.8; });

      if (similarity >= 4) {
        inferred.push({ source: ids[i], target: ids[j], score: similarity });
      }
    }
  }

  inferred.sort((a, b) => b.score - a.score);
  const topInferred = inferred.slice(0, 15);

  // Visualize: add dashed edges
  topInferred.forEach(({ source, target, score }) => {
    const srcNode = cy.getElementById(source);
    const tgtNode = cy.getElementById(target);
    if (srcNode.length && tgtNode.length) {
      cy.add({
        group: 'edges',
        data: {
          id: `inf-${source}-${target}`,
          source, target,
          type: 'inferred',
          label: '',
        },
        classes: 'analysis-edge analysis-inferred',
        style: {
          'line-style': 'dashed',
          'line-color': '#7c5cfc',
          'line-opacity': Math.min(0.7, 0.2 + score / 15),
          'width': Math.min(4, 1 + score / 5),
          'line-dash-pattern': [6, 4],
          'target-arrow-shape': 'none',
        }
      });
    }
  });

  // Highlight connected nodes
  const connectedIds = new Set();
  topInferred.forEach(({ source, target }) => { connectedIds.add(source); connectedIds.add(target); });
  cy.nodes('[type="person"]').forEach(n => {
    if (connectedIds.has(n.id())) n.addClass('analysis-circle');
    else n.addClass('analysis-dim');
  });

  const circleList = topInferred.map(({ source, target, score }, i) => {
    const a = getPersonById(source);
    const b = getPersonById(target);
    const reasons = [];
    if (a.party && b.party && a.party === b.party) reasons.push('同党');
    if (a.leaning && b.leaning && a.leaning === b.leaning) reasons.push('同倾向');
    const sg = (a.groupIds || []).filter(g => (b.groupIds || []).includes(g));
    if (sg.length) reasons.push('同集团');
    return `<div class="analysis-pair-item">
      <span class="analysis-pair-idx">${i + 1}</span>
      <span>${a.nameZh}</span>
      <span class="analysis-pair-arrow">⟷</span>
      <span>${b.nameZh}</span>
      <span class="analysis-pair-reasons">${reasons.join(' · ')}</span>
    </div>`;
  }).join('');

  showAnalysisResult(`
    <div class="analysis-result-title">隐含利益圈</div>
    <div class="analysis-result-desc">无直接关系但属性高度相似的人物对（紫色虚线）</div>
    ${circleList}
    <button class="analysis-close-btn" onclick="clearAnalysis()">关闭分析</button>
  `);
}

// --- 4. Power Distance (BFS Heatmap) ---
function analyzePowerDistance() {
  if (!cy) return;
  clearAnalysis();
  activeAnalysis = 'distance';
  document.getElementById('btn-distance').classList.add('active');

  // Default: start from Trump
  const startId = selectedNode ? selectedNode.id() : 'p_trump';
  const startP = getPersonById(startId);
  showAnalysisHint(`正在从「${startP.nameZh}」计算权力距离...`);

  // BFS
  const adj = {};
  allData.people.forEach(p => { adj[p.id] = new Set(); });
  allData.relations.forEach(r => {
    adj[r.source].add(r.target);
    adj[r.target].add(r.source);
  });

  const dist = {};
  allData.people.forEach(p => { dist[p.id] = -1; });
  dist[startId] = 0;
  const queue = [startId]; let qi = 0;
  while (qi < queue.length) {
    const cur = queue[qi++];
    adj[cur].forEach(nb => {
      if (dist[nb] === -1) { dist[nb] = dist[cur] + 1; queue.push(nb); }
    });
  }

  const maxDist = Math.max(...Object.values(dist), 1);

  // Color nodes by distance
  cy.nodes('[type="person"]').forEach(n => {
    const d = dist[n.id()] ?? -1;
    if (d === 0) n.addClass('analysis-heatmap-0');
    else if (d === 1) n.addClass('analysis-heatmap-1');
    else if (d === 2) n.addClass('analysis-heatmap-2');
    else if (d === 3) n.addClass('analysis-heatmap-3');
    else if (d >= 4) n.addClass('analysis-heatmap-4');
    else n.addClass('analysis-dim');
  });

  // Highlight shortest paths
  Object.entries(dist).forEach(([id, d]) => {
    if (d <= 0) return;
    // Find predecessor
    allData.relations.forEach(r => {
      let pred = null;
      if (r.source === id && dist[r.target] === d - 1) pred = r.target;
      if (r.target === id && dist[r.source] === d - 1) pred = r.source;
      if (pred !== null) {
        const edge = cy.getElementById(`e-${pred}-${id}`) || cy.getElementById(`e-${id}-${pred}`);
        if (edge.length) edge.addClass('analysis-highlight');
      }
    });
  });

  // Count by distance
  const buckets = {};
  allData.people.forEach(p => {
    const d = dist[p.id];
    if (d < 0) return;
    if (!buckets[d]) buckets[d] = [];
    buckets[d].push(p.nameZh);
  });

  const distList = Object.entries(buckets).sort((a, b) => parseInt(a[0]) - parseInt(b[0])).map(([d, names]) => {
    const colors = ['#7c5cfc', '#3498db', '#2ecc71', '#f39c12', '#e74c3c'];
    return `<div class="analysis-dist-item" style="border-left:3px solid ${colors[parseInt(d)] || '#666'}">
      <span class="analysis-dist-ring">${d === '0' ? '核心' : d + '度'}</span>
      <span class="analysis-dist-count">${names.length}人</span>
      <span class="analysis-dist-names">${names.join('、')}</span>
    </div>`;
  }).join('');

  showAnalysisResult(`
    <div class="analysis-result-title">权力距离</div>
    <div class="analysis-result-desc">从「${startP.nameZh}」出发的最短关系距离</div>
    <div class="analysis-dist-legend">
      <span style="color:#7c5cfc">■ 核心</span>
      <span style="color:#3498db">■ 1度</span>
      <span style="color:#2ecc71">■ 2度</span>
      <span style="color:#f39c12">■ 3度</span>
      <span style="color:#e74c3c">■ 4度+</span>
    </div>
    ${distList}
    <button class="analysis-close-btn" onclick="clearAnalysis()">关闭分析</button>
  `);
}

// --- 5. Network Resilience ---
function analyzeResilience() {
  if (!cy) return;
  clearAnalysis();
  activeAnalysis = 'resilience';
  document.getElementById('btn-resilience').classList.add('active');

  // Calculate impact score for each node
  const impactScores = {};
  allData.people.forEach(p => { impactScores[p.id] = 0; });

  const adj = {};
  allData.people.forEach(p => { adj[p.id] = new Set(); });
  allData.relations.forEach(r => {
    adj[r.source].add(r.target);
    adj[r.target].add(r.source);
  });

  allData.people.forEach(p => {
    // Simulate removal
    const visited = new Set([p.id]);
    let remainingConnections = 0;
    allData.relations.forEach(r => {
      if (r.source !== p.id && r.target !== p.id) remainingConnections++;
    });
    const lostConnections = allData.relations.length - remainingConnections;
    // Check how many nodes become isolated
    let isolated = 0;
    allData.people.forEach(other => {
      if (other.id === p.id) return;
      const hasConn = allData.relations.some(r =>
        (r.source === other.id && r.target !== p.id) ||
        (r.target === other.id && r.source !== p.id)
      );
      if (!hasConn) isolated++;
    });
    impactScores[p.id] = lostConnections + isolated * 3;
  });

  const maxImpact = Math.max(...Object.values(impactScores), 1);
  const sorted = Object.entries(impactScores).sort((a, b) => b[1] - a[1]);

  // Color by impact
  const threshold = sorted[0][1] * 0.5;
  cy.nodes('[type="person"]').forEach(n => {
    const score = impactScores[n.id()] || 0;
    if (score >= threshold) n.addClass('analysis-bottleneck');
    else if (score >= threshold * 0.3) n.addClass('analysis-bridge');
    else n.addClass('analysis-dim');
  });

  const impactList = sorted.slice(0, 10).map(([id, score], i) => {
    const p = getPersonById(id);
    const bar = score / maxImpact * 100;
    return `<div class="analysis-rank-item">
      <span class="analysis-rank-num">${i + 1}</span>
      <span class="analysis-rank-name">${p.nameZh}</span>
      <div class="analysis-rank-bar-wrap">
        <div class="analysis-rank-bar impact" style="width:${bar}%"></div>
      </div>
      <span class="analysis-rank-score">${score}</span>
    </div>`;
  }).join('');

  showAnalysisResult(`
    <div class="analysis-result-title">网络韧性分析</div>
    <div class="analysis-result-desc">移除该人物后断裂的关系数 + 被孤立的人物数。分数越高，网络越依赖此人。</div>
    ${impactList}
    <button class="analysis-close-btn" onclick="clearAnalysis()">关闭分析</button>
  `);
}

// --- 7. Revolving Door Analysis ---
function analyzeRevolvingDoor() {
  if (!cy) return;
  clearAnalysis();
  activeAnalysis = 'revolving-door';
  document.getElementById('btn-revolving-door').classList.add('active');

  const revolvingPeople = allData.people.filter(function(p) {
    return p.revolvingDoor && p.careerHistory && p.careerHistory.length >= 2;
  });
  const revolvingIds = new Set(revolvingPeople.map(function(p) { return p.id; }));

  cy.nodes('[type="person"]').forEach(function(n) {
    if (revolvingIds.has(n.id())) {
      n.addClass('analysis-circle');
      n.style({ 'border-width': 3, 'border-color': '#f39c12', 'z-index-compare': 'manual', 'z-index': 10 });
    } else {
      n.addClass('analysis-dim');
    }
  });

  const doorList = revolvingPeople.map(function(p) {
    const sectors = [];
    p.careerHistory.forEach(function(h) { if (sectors.indexOf(h.sector) === -1) sectors.push(h.sector); });
    const transitions = sectors.length - 1;
    const sectorDots = sectors.map(function(s) {
      return '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:' + (SECTOR_COLORS[s] || '#666') + ';margin-right:2px" title="' + (SECTOR_LABELS[s] || s) + '"></span>';
    }).join('');
    const timelineHtml = p.careerHistory.map(function(h) {
      const color = SECTOR_COLORS[h.sector] || '#666';
      return '<div style="font-size:10px;color:var(--text-secondary);padding:2px 0;border-left:2px solid ' + color + ';padding-left:6px;margin-left:3px">' +
        '<span style="color:' + color + ';font-weight:600">' + (h.start || '?') + (h.end ? '-' + h.end : '-') + '</span> ' + h.org +
        ' <span style="color:var(--text-muted)">' + h.role + '</span></div>';
    }).join('');
    return '<div class="analysis-rank-item" style="flex-direction:column;align-items:flex-start;gap:4px">' +
      '<div style="display:flex;align-items:center;gap:6px">' +
      '<span class="analysis-rank-num">\uD83D\uDD04</span>' +
      '<span class="analysis-rank-name">' + (p.nameZh || p.name) + '</span>' +
      '<div>' + sectorDots + '</div>' +
      '<span class="analysis-rank-score">' + transitions + '次跨界</span></div>' +
      '<div style="padding-left:28px">' + timelineHtml + '</div></div>';
  }).join('');

  showAnalysisResult(
    '<div class="analysis-result-title">\uD83D\uDD04 旋转门追踪</div>' +
    '<div class="analysis-result-desc">在政府、企业、智库之间跨界任职的人物。共 ' + revolvingPeople.length + ' 人。</div>' +
    '<div class="analysis-result" style="max-height:400px;overflow-y:auto">' + doorList + '</div>' +
    '<button class="analysis-close-btn" onclick="clearAnalysis()">关闭分析</button>'
  );
}

// --- 8. Power Index Dashboard ---
function analyzePowerIndex() {
  if (!cy) return;
  clearAnalysis();
  activeAnalysis = 'power-index';
  document.getElementById('btn-power-index').classList.add('active');
  showAnalysisHint('正在计算权力指数...');

  setTimeout(function() {
    const metrics = computePowerIndex();
    cachedPowerMetrics = metrics;

    const sorted = Object.entries(metrics.powerIndex).sort(function(a, b) { return b[1] - a[1]; });
    const topN = 10;
    const topIds = new Set(sorted.slice(0, topN).map(function(e) { return e[0]; }));

    cy.nodes('[type="person"]').forEach(function(n) {
      if (topIds.has(n.id())) {
        var rank = sorted.findIndex(function(e) { return e[0] === n.id(); });
        var opacity = 1 - (rank / topN) * 0.4;
        n.style({ 'border-width': 3, 'border-color': '#7c5cfc', 'opacity': opacity, 'z-index-compare': 'manual', 'z-index': 10 });
      } else {
        n.addClass('analysis-dim');
      }
    });

    var topPersonId = sorted[0][0];
    var topPerson = getPersonById(topPersonId);
    var radarHtml = renderRadarChart(metrics, topPersonId, 200);

    var rankList = sorted.slice(0, topN).map(function(entry, i) {
      var id = entry[0], score = entry[1];
      var p = getPersonById(id);
      var bar = score * 100;
      return '<div class="analysis-rank-item">' +
        '<span class="analysis-rank-num">' + (i + 1) + '</span>' +
        '<span class="analysis-rank-name">' + (p.nameZh || p.name) + '</span>' +
        '<div class="analysis-rank-bar-wrap"><div class="analysis-rank-bar bridge" style="width:' + bar + '%"></div></div>' +
        '<span class="analysis-rank-score">' + (score * 100).toFixed(0) + '</span></div>';
    }).join('');

    var metricDetails = [
      { key: 'normDegree', label: '度中心性', desc: '直接关系数量' },
      { key: 'normBetween', label: '中介中心性', desc: '信息中转能力' },
      { key: 'normClose', label: '接近中心性', desc: '平均距离远近' },
      { key: 'normEigen', label: '特征向量', desc: '连接质量' }
    ].map(function(m) {
      var mSorted = Object.entries(metrics[m.key]).sort(function(a, b) { return b[1] - a[1]; }).slice(0, 5);
      var mItems = mSorted.map(function(entry) {
        var p = getPersonById(entry[0]);
        return '<span style="font-size:10px;color:var(--text-secondary)">' + (p.nameZh || p.name) + ' ' + (entry[1] * 100).toFixed(0) + '%</span>';
      }).join(' &middot; ');
      return '<div style="margin-bottom:6px"><div style="font-size:10px;color:var(--text-muted);margin-bottom:2px">' + m.label + ' (' + m.desc + ')</div><div>' + mItems + '</div></div>';
    }).join('');

    showAnalysisResult(
      '<div class="analysis-result-title">\uD83D\uDCCA 权力指数面板</div>' +
      '<div class="analysis-result-desc">综合度中心性、中介中心性、接近中心性、特征向量中心性计算的权力指数</div>' +
      '<div style="text-align:center;margin:8px 0"><div style="font-size:11px;color:var(--text-muted);margin-bottom:4px">综合权力最高: <strong style="color:var(--accent)">' + (topPerson.nameZh || topPerson.name) + '</strong></div>' + radarHtml + '</div>' +
      '<div style="margin:10px 0;padding:8px;background:var(--bg-primary);border-radius:6px">' +
      '<div style="font-size:10px;color:var(--text-muted);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.8px">各维度Top 5</div>' + metricDetails + '</div>' +
      '<div class="analysis-result-title" style="margin-top:8px">综合排名 Top ' + topN + '</div>' + rankList +
      '<button class="analysis-close-btn" onclick="clearAnalysis()">关闭分析</button>'
    );
    document.getElementById('analysis-hint').style.display = 'none';
  }, 50);
}

// --- 6. Interest Landscape (Conflict & Alliance Detection) ---
function analyzeInterestMap() {
  if (!cy) return;
  clearAnalysis();
  activeAnalysis = 'interest';
  document.getElementById('btn-interest').classList.add('active');

  const conflicts = [];
  const alliances = [];

  // Detect interest conflicts and alliances between all pairs
  for (let i = 0; i < allData.people.length; i++) {
    for (let j = i + 1; j < allData.people.length; j++) {
      const a = allData.people[i];
      const b = allData.people[j];

      // Check for conflicting interests
      const aInterests = new Set(a.interests || []);
      const bInterests = new Set(b.interests || []);
      const aThreats = new Set(a.threats || []);
      const bThreats = new Set(b.threats || []);
      const aGoals = new Set(a.goals || []);
      const bGoals = new Set(b.goals || []);

      // Conflict: A's goals/threats overlap with B's interests
      let conflictScore = 0;
      const conflictReasons = [];
      aGoals.forEach(g => {
        if (bThreats.has(g)) { conflictScore += 2; conflictReasons.push(g); }
      });
      bGoals.forEach(g => {
        if (aThreats.has(g)) { conflictScore += 2; conflictReasons.push(g); }
      });
      // Opposing parties
      if (a.party && b.party && a.party !== b.party && a.party !== '独立/无党派' && b.party !== '独立/无党派') {
        conflictScore += 1;
      }
      // Opposing leanings
      if (a.leaning && b.leaning) {
        const leftLean = ['自由派', '中间偏左'];
        const rightLean = ['保守派', '民粹派'];
        if ((leftLean.includes(a.leaning) && rightLean.includes(b.leaning)) ||
            (rightLean.includes(a.leaning) && leftLean.includes(b.leaning))) {
          conflictScore += 1;
        }
      }

      if (conflictScore >= 3) {
        conflicts.push({ a: a.id, b: b.id, score: conflictScore, reasons: [...new Set(conflictReasons)].slice(0, 2) });
      }

      // Alliance: shared interests and goals
      let allianceScore = 0;
      const allianceReasons = [];
      aInterests.forEach(i => { if (bInterests.has(i)) { allianceScore += 2; allianceReasons.push(i); } });
      aGoals.forEach(g => { if (bGoals.has(g)) { allianceScore += 1.5; allianceReasons.push(g); } });
      aThreats.forEach(t => { if (bThreats.has(t)) { allianceScore += 1; allianceReasons.push(t); } });

      if (allianceScore >= 4) {
        // Check if they already have a direct relation
        const hasRelation = allData.relations.some(r =>
          (r.source === a.id && r.target === b.id) || (r.source === b.id && r.target === a.id));
        alliances.push({ a: a.id, b: b.id, score: allianceScore, reasons: [...new Set(allianceReasons)].slice(0, 2), hasRelation });
      }
    }
  }

  conflicts.sort((a, b) => b.score - a.score);
  alliances.sort((a, b) => b.score - a.score);

  const topConflicts = conflicts.slice(0, 10);
  const topAlliances = alliances.slice(0, 10);

  // Visualize: highlight conflict nodes in red, alliance nodes in green
  const conflictIds = new Set();
  const allianceIds = new Set();
  topConflicts.forEach(c => { conflictIds.add(c.a); conflictIds.add(c.b); });
  topAlliances.forEach(a => { allianceIds.add(a.a); allianceIds.add(a.b); });

  cy.nodes('[type="person"]').forEach(n => {
    if (conflictIds.has(n.id())) n.addClass('analysis-bottleneck');
    else if (allianceIds.has(n.id())) n.addClass('analysis-bridge');
    else n.addClass('analysis-dim');
  });

  // Add conflict edges (red) and alliance edges (green, dashed)
  removeAnalysisEdges();
  topConflicts.slice(0, 5).forEach(({ a, b, score }) => {
    const src = cy.getElementById(a), tgt = cy.getElementById(b);
    if (src.length && tgt.length) {
      cy.add({
        group: 'edges', data: { id: `conflict-${a}-${b}`, source: a, target: b },
        classes: 'analysis-edge', style: {
          'line-style': 'dashed', 'line-color': '#e74c3c', 'line-opacity': Math.min(0.6, score / 15),
          'width': Math.min(3, 1 + score / 5), 'line-dash-pattern': [4, 4], 'target-arrow-shape': 'none',
        }
      });
    }
  });
  topAlliances.filter(a => !a.hasRelation).slice(0, 5).forEach(({ a, b, score }) => {
    const src = cy.getElementById(a), tgt = cy.getElementById(b);
    if (src.length && tgt.length) {
      cy.add({
        group: 'edges', data: { id: `alliance-${a}-${b}`, source: a, target: b },
        classes: 'analysis-edge', style: {
          'line-style': 'dashed', 'line-color': '#2ecc71', 'line-opacity': Math.min(0.6, score / 15),
          'width': Math.min(3, 1 + score / 5), 'line-dash-pattern': [6, 3], 'target-arrow-shape': 'none',
        }
      });
    }
  });

  const conflictList = topConflicts.slice(0, 8).map(({ a, b, reasons }, i) => {
    const pa = getPersonById(a), pb = getPersonById(b);
    return `<div class="analysis-pair-item">
      <span class="analysis-pair-idx" style="background:rgba(231,76,60,0.2);color:#e74c3c">${i + 1}</span>
      <span>${pa.nameZh}</span>
      <span class="analysis-pair-arrow" style="color:#e74c3c">⚔️</span>
      <span>${pb.nameZh}</span>
      <span class="analysis-pair-reasons">${reasons.join(' · ')}</span>
    </div>`;
  }).join('');

  const allianceList = topAlliances.slice(0, 8).map(({ a, b, reasons, hasRelation }, i) => {
    const pa = getPersonById(a), pb = getPersonById(b);
    return `<div class="analysis-pair-item">
      <span class="analysis-pair-idx">${i + 1}</span>
      <span>${pa.nameZh}</span>
      <span class="analysis-pair-arrow" style="color:#2ecc71">🤝</span>
      <span>${pb.nameZh}</span>
      <span class="analysis-pair-reasons">${reasons.join(' · ')}${hasRelation ? ' (已结盟)' : ' (潜在)'}</span>
    </div>`;
  }).join('');

  showAnalysisResult(`
    <div class="analysis-result-title">利益格局分析</div>
    <div class="analysis-result-desc">基于诉求/利益/威胁的自动冲突与同盟检测</div>
    <div style="display:flex;gap:6px;margin-bottom:8px;font-size:10px">
      <span style="color:#e74c3c">━ 冲突（红虚线）</span>
      <span style="color:#2ecc71">━ 潜在同盟（绿虚线）</span>
    </div>
    <div style="font-size:12px;font-weight:600;color:#e74c3c;margin-bottom:4px">利益冲突 TOP ${topConflicts.length > 8 ? 8 : topConflicts.length}</div>
    ${conflictList || '<p style="color:var(--text-muted);font-size:11px">未检测到明显冲突</p>'}
    <div style="font-size:12px;font-weight:600;color:#2ecc71;margin:8px 0 4px">潜在同盟 TOP ${topAlliances.length > 8 ? 8 : topAlliances.length}</div>
    ${allianceList || '<p style="color:var(--text-muted);font-size:11px">未检测到潜在同盟</p>'}
    <button class="analysis-close-btn" onclick="clearAnalysis()">关闭分析</button>
  `);
}

// ===== CONTROLS =====
function resetView() {
  if (!cy) return;
  cy.elements().removeClass('hidden selected highlighted dimmed map-hidden view-dimmed lesson-focus lesson-highlight-node lesson-highlight-edge lesson-dimmed analysis-highlight analysis-dim analysis-bottleneck analysis-bridge analysis-circle analysis-heatmap-0 analysis-heatmap-1 analysis-heatmap-2 analysis-heatmap-3 analysis-heatmap-4 analysis-removed analysis-impact');
  clearPathHighlight();
  resetTimeline();
  clearSecondDegree();
  clearAnalysis();
  if (lessonActive) exitLesson();
  if (quizActive) exitQuiz();
  activeRelationFilters = new Set(Object.keys(RELATION_TYPES));
  activeGroupFilter = null;
  document.querySelectorAll('.filter-item').forEach(i => i.classList.add('active'));
  document.querySelectorAll('.group-filter-item').forEach((i, idx) => {
    i.classList.toggle('active', idx === 0);
  });
  switchView(currentView);
  updateStats();
}

function zoomIn() { cy?.zoom(cy.zoom() * 1.3); }
function zoomOut() { cy?.zoom(cy.zoom() / 1.3); }
function fitView() { cy?.fit(undefined, 50); }

// ===== PATH FINDING =====
function findPath() {
  const fromInput = document.getElementById('path-from');
  const toInput = document.getElementById('path-to');
  const resultDiv = document.getElementById('path-result');
  const fromName = fromInput.value.trim().toLowerCase();
  const toName = toInput.value.trim().toLowerCase();

  if (!fromName || !toName) {
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = '<span style="color:#e67e22">请输入两个人物</span>';
    return;
  }

  const personMap = {};
  allData.people.forEach(p => personMap[p.id] = p);
  const findByQuery = q => allData.people.find(p =>
    p.name.toLowerCase().includes(q) || (p.nameZh && p.nameZh.includes(q))
  );

  const fromPerson = findByQuery(fromName);
  const toPerson = findByQuery(toName);

  if (!fromPerson) {
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `<span style="color:#e74c3c">未找到「${fromInput.value}」</span>`;
    return;
  }
  if (!toPerson) {
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `<span style="color:#e74c3c">未找到「${toInput.value}」</span>`;
    return;
  }

  // BFS
  const adj = {};
  allData.people.forEach(p => adj[p.id] = []);
  allData.relations.forEach(r => {
    if (adj[r.source]) adj[r.source].push({ target: r.target, relation: r });
    if (adj[r.target]) adj[r.target].push({ target: r.source, relation: r });
  });

  const visited = new Set();
  const parent = {};
  const queue = [fromPerson.id];
  visited.add(fromPerson.id);

  while (queue.length) {
    const cur = queue.shift();
    if (cur === toPerson.id) break;
    for (const edge of (adj[cur] || [])) {
      if (!visited.has(edge.target)) {
        visited.add(edge.target);
        parent[edge.target] = { from: cur, relation: edge.relation };
        queue.push(edge.target);
      }
    }
  }

  if (!visited.has(toPerson.id)) {
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = '<span style="color:#e74c3c">两人之间没有连通路径</span>';
    return;
  }

  // Build path
  const path = [];
  let cur = toPerson.id;
  while (cur !== fromPerson.id) {
    const step = parent[cur];
    path.unshift({ id: cur, from: step.from, relation: step.relation });
    cur = step.from;
  }

  // Highlight path on graph
  clearSelection();
  const pathIds = new Set(path.map(p => p.id));
  const edgeIds = new Set(path.map(p => p.relation.id));

  cy.nodes('[type="person"]').forEach(n => {
    if (pathIds.has(n.id)) {
      n.addClass('path-highlight');
    } else {
      n.addClass('path-dimmed');
    }
  });
  cy.edges().forEach(e => {
    if (edgeIds.has(e.id())) {
      e.addClass('path-highlight');
    } else {
      e.addClass('path-dimmed');
    }
  });

  // Show result
  const pathHtml = path.map((step, i) => {
    const p = personMap[step.id];
    const rel = step.relation;
    const cfg = RELATION_TYPES[rel.type] || {};
    const arrow = i < path.length - 1 ? ' →' : '';
    return `<span style="color:${cfg.color}">${p.nameZh || p.name}</span> <span style="color:var(--text-muted);font-size:10px">${SUBTYPE_LABELS[rel.subtype] || ''}</span>${arrow}`;
  }).join(' ');

  resultDiv.style.display = 'block';
  resultDiv.innerHTML = `
    <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px">${path.length} 步</div>
    <div style="font-size:12px;line-height:1.5">${pathHtml}</div>
  `;

  // Center on path
  const pathNodes = path.map(p => cy.getElementById(p.id));
  if (pathNodes.length) {
    cy.fit(pathNodes, 100);
  }
}

function clearPathHighlight() {
  cy.elements().removeClass('path-highlight path-dimmed');
}

// ===== TIMELINE FILTER =====
let timelineActive = false;

function setupTimeline() {
  const slider = document.getElementById('timeline-slider');
  const startLabel = document.getElementById('timeline-start');
  const endLabel = document.getElementById('timeline-end');
  const activeDiv = document.getElementById('timeline-active');
  const countSpan = document.getElementById('timeline-count');

  slider.addEventListener('input', () => {
    const year = parseInt(slider.value);
    startLabel.textContent = year;
    endLabel.textContent = '2025';

    if (year > 1960) {
      timelineActive = true;
      activeDiv.style.display = 'block';

      const visible = allData.relations.filter(r => {
        if (!r.year) return true;
        return r.year >= year && r.year <= 2025;
      });

      cy.edges().forEach(e => {
        const d = e.data();
        const rel = allData.relations.find(r => r.id === d.id);
        if (rel && timelineActive) {
          if (rel.year && (rel.year < year || rel.year > 2025)) {
            e.addClass('timeline-hidden');
          } else {
            e.removeClass('timeline-hidden');
            // Color-code edges by recency when timeline is active
            const age = 2025 - (rel.year || 2000);
            if (age <= 3) e.removeClass('timeline-old timeline-mid timeline-new').addClass('timeline-new');
            else if (age <= 10) e.removeClass('timeline-old timeline-mid timeline-new').addClass('timeline-mid');
            else e.removeClass('timeline-old timeline-mid timeline-new').addClass('timeline-old');
          }
        }
      });

      // Show milestone events for visible period
      showTimelineMilestones(year);

      countSpan.textContent = visible.length;
    } else {
      timelineActive = false;
      activeDiv.style.display = 'none';
      cy.edges().removeClass('timeline-hidden timeline-old timeline-mid timeline-new');
      removeViewOverlays();
    }
  });
}

function showTimelineMilestones(startYear) {
  // Remove old milestone overlays
  document.querySelectorAll('.milestone-overlay').forEach(el => el.remove());

  // Collect milestones from relations and controversies
  const milestones = [];
  allData.relations.forEach(r => {
    if (r.year && r.year >= startYear && r.year <= 2025) {
      const srcP = getPersonById(r.source);
      const tgtP = getPersonById(r.target);
      if (srcP && tgtP) {
        milestones.push({
          year: r.year,
          text: `${srcP.nameZh} → ${tgtP.nameZh}`,
          desc: (r.description || r.subtype || '').slice(0, 20),
          type: 'relation',
        });
      }
    }
  });

  // Show up to 5 most interesting milestones (newest first)
  const shown = milestones.sort((a, b) => b.year - a.year).slice(0, 5);
  const container = document.getElementById('graph-container');
  shown.forEach((m, i) => {
    const el = document.createElement('div');
    el.className = 'view-overlay-label milestone-overlay';
    el.innerHTML = `<span class="milestone-year">${m.year}</span> <span class="milestone-text">${m.text}</span>`;
    el.style.cssText = `right:12px;top:${40 + i * 22}px;`;
    container.appendChild(el);
  });
}

function resetTimeline() {
  const slider = document.getElementById('timeline-slider');
  slider.value = 1960;
  document.getElementById('timeline-start').textContent = '1960';
  document.getElementById('timeline-active').style.display = 'none';
  timelineActive = false;
  cy.edges().removeClass('timeline-hidden timeline-old timeline-mid timeline-new');
  document.querySelectorAll('.milestone-overlay').forEach(el => el.remove());
}

// ===== SECOND DEGREE =====
let secondDegreeActive = false;
let ndEdges = [];
let ndNodes = [];

function toggleSecondDegree() {
  const btn = document.getElementById('btn-2nd');
  const infoDiv = document.getElementById('nd-info');

  if (secondDegreeActive) {
    secondDegreeActive = false;
    btn.classList.remove('active');
    infoDiv.style.display = 'none';
    // Remove second degree elements
    cy.remove(ndEdges);
    cy.remove(ndNodes);
    ndEdges = [];
    ndNodes = [];
    return;
  }

  secondDegreeActive = true;
  btn.classList.add('active');

  // Find people who share a common neighbor but have no direct relation
  const personMap = {};
  allData.people.forEach(p => personMap[p.id] = p);
  const adj = {};
  allData.people.forEach(p => adj[p.id] = new Set());
  allData.relations.forEach(r => {
    adj[r.source].add(r.target);
    adj[r.target].add(r.source);
  });
  const directEdges = new Set(allData.relations.map(r => `${r.source}-${r.target}`).add(`${r.target}-${r.source}`));

  const indirectPairs = [];
  const allIds = allData.people.map(p => p.id);

  for (let i = 0; i < allIds.length; i++) {
    for (let j = i + 1; j < allIds.length; j++) {
      const a = allIds[i], b = allIds[j];
      if (adj[a].has(b)) continue; // already connected
      const common = [...adj[a]].filter(x => adj[b].has(x));
      if (common.length >= 1) {
        indirectPairs.push({ a, b, common: common.slice(0, 3) });
      }
    }
  }

  // Limit to top 30 most interesting (most common neighbors)
  indirectPairs.sort((a, b) => b.common.length - a.common.length);
  const topPairs = indirectPairs.slice(0, 30);

  // Create virtual edges for common neighbors
  ndEdges = [];
  ndNodes = [];
  const addedNodes = new Set();

  topPairs.forEach(pair => {
    pair.common.forEach(midId => {
      const mid = personMap[midId];
      if (!mid) return;
      const midLabel = (mid.nameZh || mid.name).slice(0, 3);
      const midNode = midId + '_nd';

      if (!addedNodes.has(midNode)) {
        addedNodes.add(midNode);
        ndNodes.push({
          data: {
            id: midNode,
            label: midLabel + '...',
            type: 'nd-hub',
            midPersonId: midId
          }
        });
      }

      if (!addedNodes.has(pair.a + '_nd')) {
        addedNodes.add(pair.a + '_nd');
        ndNodes.push({
          data: { id: pair.a + '_nd', label: '→', type: 'nd-end', midPersonId: pair.a }
        });
      }
      if (!addedNodes.has(pair.b + '_nd')) {
        addedNodes.add(pair.b + '_nd');
        ndNodes.push({
          data: { id: pair.b + '_nd', label: '→', type: 'nd-end', midPersonId: pair.b }
        });
      }

      ndEdges.push({
        data: {
          id: `nd_${pair.a}_${midId}_${pair.b}`,
          source: pair.a + '_nd',
          target: midNode,
          label: `via ${mid.nameZh || mid.name}`,
          type: 'nd',
        }
      });
      ndEdges.push({
        data: {
          id: `nd_${pair.b}_${midId}_${pair.a}`,
          source: pair.b + '_nd',
          target: midNode,
          type: 'nd',
        }
      });
    });
  });

  // Add to graph
  cy.add(ndNodes);
  cy.add(ndEdges);

  infoDiv.style.display = 'block';
  infoDiv.innerHTML = `发现 <strong>${topPairs.length}</strong> 对隐含关系，涉及 <strong>${new Set(topPairs.flatMap(p => [p.a, p.b])).size}</strong> 人`;
}

function clearSecondDegree() {
  secondDegreeActive = false;
  document.getElementById('btn-2nd')?.classList.remove('active');
  document.getElementById('nd-info').style.display = 'none';
  cy.remove(ndEdges);
  cy.remove(ndNodes);
  ndEdges = [];
  ndNodes = [];
}

// ===== LEARNING MODE =====

// --- State ---
let lessonActive = false;
let currentLesson = null;
let currentStepIndex = 0;
let tutorialPanelVisible = true;
let quizActive = false;
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let savedViewState = null;

// --- Exercise State ---
let exerciseActive = false;
let exerciseType = null;
let exerciseQueue = [];
let exerciseCurrentIndex = 0;
let exerciseBatchSize = 1;
let exerciseStreak = 0;
let exerciseDifficulty = 1;
let exerciseSessionScore = 0;
let exerciseSessionTotal = 0;
let exerciseAnswered = false;
let exerciseHintShown = false;
let exerciseTimelinePlaced = [];
let exerciseTacticsSelected = null;

// --- Tutorial List ---
function renderTutorialList() {
  const container = document.getElementById('tutorial-list');
  if (!container || !allData.lessons.length) return;

  container.innerHTML = allData.lessons.map(l => `
    <div class="tutorial-card" data-lesson="${l.id}" onclick="startLesson('${l.id}')">
      <div class="tutorial-card-header">
        <span class="tutorial-card-icon">${l.icon}</span>
        <span class="tutorial-card-title">${l.title}</span>
        <span class="tutorial-card-diff">${l.difficulty}</span>
      </div>
      <div class="tutorial-card-desc">${l.description}</div>
      <div class="tutorial-card-meta">
        <span>${l.steps.length} 步</span>
      </div>
    </div>
  `).join('');
}

// --- Learn Tab Switch ---
function switchLearnTab(tab) {
  document.querySelectorAll('.learn-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.getElementById('learn-tutorials').style.display = tab === 'tutorials' ? 'block' : 'none';
  document.getElementById('learn-quiz').style.display = tab === 'quiz' ? 'block' : 'none';
  document.getElementById('learn-exercise').style.display = tab === 'exercise' ? 'block' : 'none';
}

// --- Lesson Engine ---
function startLesson(lessonId) {
  const lesson = allData.lessons.find(l => l.id === lessonId);
  if (!lesson) return;

  // Save current state
  savedViewState = {
    view: currentView,
    filters: new Set(activeRelationFilters),
    groupFilter: activeGroupFilter
  };

  lessonActive = true;
  currentLesson = lesson;
  currentStepIndex = 0;
  tutorialPanelVisible = true;

  // Show tutorial bar
  document.getElementById('tutorial-bar').style.display = 'block';
  document.getElementById('tutorial-panel').style.display = 'flex';
  document.getElementById('controls').style.display = 'none';

  // Exit quiz if active
  if (quizActive) exitQuiz();

  goToStep(0);
}

function goToStep(idx) {
  if (!currentLesson || idx < 0 || idx >= currentLesson.steps.length) return;
  currentStepIndex = idx;
  const step = currentLesson.steps[idx];

  // Handle era switching (for historical tutorials)
  if (step.era) {
    // Need to switch to a historical era
    if (!historyMode || currentEra !== step.era) {
      enterHistoricalEra(step.era);
      // After era renders, highlight focus nodes
      setTimeout(() => {
        if (step.focusNodes && step.focusNodes.length) {
          cy.nodes('[type="person"]').addClass('lesson-dimmed');
          step.focusNodes.forEach(nid => {
            const n = cy.getElementById(nid);
            if (n.length) {
              n.removeClass('lesson-dimmed');
              n.addClass('lesson-focus');
            }
          });
          if (step.highlightNodes) {
            step.highlightNodes.forEach(nid => {
              const n = cy.getElementById(nid);
              if (n.length) {
                n.removeClass('lesson-dimmed');
                n.addClass('lesson-highlight-node');
              }
            });
          }
          if (step.highlightEdges) {
            cy.edges().addClass('lesson-dimmed');
            step.highlightEdges.forEach(eid => {
              const e = cy.getElementById(eid);
              if (e.length) {
                e.removeClass('lesson-dimmed');
                e.addClass('lesson-highlight-edge');
              }
            });
          }
          if (step.centerOn) {
            const cn = cy.getElementById(step.centerOn);
            if (cn.length) cy.center(cn, { zoom: step.zoom || 0.8 });
          } else {
            cy.fit(undefined, 60);
          }
        }
      }, 600);
    }
  } else if (historyMode) {
    // Need to return to modern view
    returnToModern();
    // Continue with normal modern step after rebuild
    setTimeout(() => applyModernLessonStep(step, idx), 500);
    updateTutorialUI(step, idx);
    return;
  } else {
    applyModernLessonStep(step, idx);
  }

  updateTutorialUI(step, idx);
}

function applyModernLessonStep(step, idx) {
  // Clear previous highlights
  clearSelection();
  clearPathHighlight();
  cy.elements().removeClass('lesson-focus lesson-highlight-node lesson-highlight-edge lesson-dimmed map-hidden view-dimmed hidden');

  // Reset filters for lesson
  activeRelationFilters = new Set(Object.keys(RELATION_TYPES));
  activeGroupFilter = null;

  // Switch view if needed
  const view = VIEWS.find(v => v.id === (step.view || 'force'));
  if (view && view.id !== currentView) {
    currentView = view.id;
    document.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('active', b.dataset.view === view.id));
  }

  // Apply view-specific settings
  const container = document.getElementById('graph-container');
  if (step.view === 'map') {
    container.style.backgroundImage = "url('img/map.svg')";
    container.style.backgroundSize = 'cover';
    container.style.backgroundPosition = 'center';
  } else {
    container.style.backgroundImage = '';
    container.style.backgroundSize = '';
    container.style.backgroundPosition = '';
  }

  // Run layout
  let layoutOpts;
  switch (step.view) {
    case 'map': layoutOpts = getMapLayout(); break;
    case 'group': layoutOpts = { name: 'preset', positions: calculateGroupLayout(), animate: true, animationDuration: 800, fit: true, padding: 50 }; break;
    case 'cluster': layoutOpts = { name: 'preset', positions: calculateClusterLayout(step.view), animate: true, animationDuration: 800, fit: true, padding: 50 }; break;
    case 'hierarchy': layoutOpts = { name: 'preset', positions: calculateHierarchyLayout(), animate: true, animationDuration: 800, fit: true, padding: 50 }; break;
    case 'radial': layoutOpts = { name: 'preset', positions: calculateRadialLayout(), animate: true, animationDuration: 800, fit: true, padding: 50 }; break;
    case 'spectrum': layoutOpts = { name: 'preset', positions: calculateSpectrumLayout(), animate: true, animationDuration: 800, fit: true, padding: 50 }; break;
    case 'industry': layoutOpts = { name: 'preset', positions: calculateIndustryLayout(), animate: true, animationDuration: 800, fit: true, padding: 50 }; break;
    case 'wealth': layoutOpts = { name: 'preset', positions: calculateWealthLayout(), animate: true, animationDuration: 800, fit: true, padding: 50 }; break;
    case 'generation': layoutOpts = { name: 'preset', positions: calculateGenerationLayout(), animate: true, animationDuration: 800, fit: true, padding: 50 }; break;
    case 'institution': layoutOpts = { name: 'preset', positions: calculateInstitutionLayout(), animate: true, animationDuration: 800, fit: true, padding: 50 }; break;
    default: layoutOpts = getForceLayout();
  }
  cy.layout(layoutOpts).run();

  // Hide groups except in force/group view
  const showGroups = (step.view === 'force' || step.view === 'group');
  cy.nodes('[type="group"]').forEach(n => {
    if (showGroups) n.removeClass('map-hidden hidden');
    else n.addClass('map-hidden');
  });

  // After layout, apply highlights
  setTimeout(() => {
    // Dim everything
    cy.nodes('[type="person"]').addClass('lesson-dimmed');
    cy.edges().addClass('lesson-dimmed');

    // Highlight focus nodes
    const focusIds = new Set(step.focusNodes || []);
    const hlNodeIds = new Set(step.highlightNodes || []);
    const hlEdgeIds = new Set(step.highlightEdges || []);
    const allHighlight = new Set([...focusIds, ...hlNodeIds]);

    allHighlight.forEach(nid => {
      const n = cy.getElementById(nid);
      if (n.length) {
        n.removeClass('lesson-dimmed');
        if (focusIds.has(nid)) n.addClass('lesson-focus');
        if (hlNodeIds.has(nid)) n.addClass('lesson-highlight-node');
      }
    });

    hlEdgeIds.forEach(eid => {
      const e = cy.getElementById(eid);
      if (e.length) {
        e.removeClass('lesson-dimmed');
        e.addClass('lesson-highlight-edge');
      }
    });

    // Also show edges connected to highlighted nodes
    if (step.focusNodes && step.focusNodes.length) {
      cy.edges().forEach(e => {
        if (allHighlight.has(e.data('source')) || allHighlight.has(e.data('target'))) {
          if (!hlEdgeIds.has(e.id())) {
            e.removeClass('lesson-dimmed');
          }
        }
      });
    }

    // Center on node
    if (step.centerOn) {
      const centerNode = cy.getElementById(step.centerOn);
      if (centerNode.length) {
        cy.center(centerNode, { zoom: step.zoom || 0.8 });
      }
    } else {
      cy.fit(undefined, 60);
    }

    loadPhotos();
  }, step.view === 'force' ? 1300 : 900);
}

function updateTutorialUI(step, idx) {
  document.getElementById('tutorial-step-title').textContent = step.title;
  document.getElementById('tutorial-step-counter').textContent = `${idx + 1} / ${currentLesson.steps.length}`;
  document.getElementById('tutorial-progress-fill').style.width = `${((idx + 1) / currentLesson.steps.length) * 100}%`;
  document.getElementById('btn-prev').style.opacity = idx === 0 ? '0.3' : '1';
  document.getElementById('btn-next').textContent = idx === currentLesson.steps.length - 1 ? '完成' : '';

  // Update panel
  showTutorialPanel(step);
  updateStats();
}

function showTutorialPanel(step) {
  const body = document.getElementById('tutorial-panel-body');
  const html = step.text.split('\n\n').map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  body.innerHTML = html;
  document.getElementById('tutorial-panel').style.display = tutorialPanelVisible ? 'flex' : 'none';
}

function toggleTutorialPanel() {
  tutorialPanelVisible = !tutorialPanelVisible;
  document.getElementById('tutorial-panel').style.display = tutorialPanelVisible ? 'flex' : 'none';
}

function nextStep() {
  if (!currentLesson) return;
  if (currentStepIndex < currentLesson.steps.length - 1) {
    goToStep(currentStepIndex + 1);
  } else {
    exitLesson();
  }
}

function prevStep() {
  if (currentStepIndex > 0) goToStep(currentStepIndex - 1);
}

function exitLesson() {
  if (!lessonActive) return;
  lessonActive = false;
  currentLesson = null;

  // Return from historical era if needed
  if (historyMode) {
    returnToModern();
  }

  // Clear lesson highlights
  cy.elements().removeClass('lesson-focus lesson-highlight-node lesson-highlight-edge lesson-dimmed');

  // Hide tutorial UI
  document.getElementById('tutorial-bar').style.display = 'none';
  document.getElementById('tutorial-panel').style.display = 'none';
  document.getElementById('controls').style.display = 'flex';

  // Restore state
  if (savedViewState) {
    switchView(savedViewState.view);
    activeRelationFilters = savedViewState.filters;
    activeGroupFilter = savedViewState.groupFilter;
    document.querySelectorAll('.filter-item').forEach(i => i.classList.toggle('active', activeRelationFilters.has(i.dataset.type)));
    if (activeGroupFilter) {
      document.querySelectorAll('.group-filter-item').forEach(i => i.classList.toggle('active', i.dataset.group === activeGroupFilter));
    }
    savedViewState = null;
  }

  clearSelection();
  updateStats();
}

// --- Topic Research ---
let activeTopicCategory = null;
let topicData = null;

function loadTopics() {
  if (!allData.topics) return;
  topicData = allData.topics;
  const catContainer = document.getElementById('topic-categories');
  const caseContainer = document.getElementById('topic-case-list');
  if (!catContainer || !caseContainer) return;

  // "All" button
  catContainer.innerHTML = `<button class="topic-cat-btn active" data-cat="all" onclick="filterTopicCategory('all')">全部</button>`;
  topicData.categories.forEach(cat => {
    const count = topicData.cases.filter(c => c.category === cat.id).length;
    catContainer.innerHTML += `<button class="topic-cat-btn" data-cat="${cat.id}" onclick="filterTopicCategory('${cat.id}')">${cat.icon}<span class="topic-cat-count">${cat.name} ${count}</span></button>`;
  });

  renderTopicCases(topicData.cases);
}

function renderTopicCases(cases) {
  const container = document.getElementById('topic-case-list');
  if (!container) return;
  // Sort by year descending
  const sorted = [...cases].sort((a, b) => b.year - a.year);
  container.innerHTML = sorted.map(c => {
    const cat = topicData.categories.find(ct => ct.id === c.category);
    const color = cat ? cat.color : 'var(--accent)';
    return `
      <div class="topic-case-card" style="border-left-color:${color}" onclick="showTopicDetail('${c.id}')">
        <div class="topic-case-header">
          <span class="topic-case-icon">${c.icon}</span>
          <span class="topic-case-title">${c.title}</span>
          <span class="topic-case-year">${c.year}</span>
        </div>
        <div class="topic-case-summary">${c.summary}</div>
        <div class="topic-case-severity">
          ${Array.from({length: 5}, (_, i) => `<span class="topic-case-severity-dot ${i >= c.severity ? 'dim' : ''}" style="background:${color}"></span>`).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function filterTopicCategory(catId) {
  activeTopicCategory = catId;
  document.querySelectorAll('.topic-cat-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === catId));
  if (!topicData) return;
  const cases = catId === 'all' ? topicData.cases : topicData.cases.filter(c => c.category === catId);
  renderTopicCases(cases);
}

function showTopicDetail(caseId) {
  if (!topicData) return;
  const c = topicData.cases.find(x => x.id === caseId);
  if (!c) return;
  const cat = topicData.categories.find(ct => ct.id === c.category);
  const color = cat ? cat.color : 'var(--accent)';

  const phasesHTML = c.phases.map((p, i) => `
    <div class="topic-phase-step">
      <div class="topic-phase-dot active"></div>
      <div class="topic-phase-name">${p.name}</div>
      <div class="topic-phase-period">${p.period}</div>
    </div>
  `).join('');

  const tacticsHTML = (c.tactics || []).map(t => `<span class="topic-tactic-tag">${t}</span>`).join('');
  const figuresHTML = (c.figures || []).map(f => `
    <div class="topic-detail-figure">
      <div class="topic-figure-header">
        <span class="topic-figure-name">${f.name}</span>
        <span class="topic-figure-role">${f.role}</span>
      </div>
      <div class="topic-figure-action">${f.action}</div>
    </div>
  `).join('');

  const parallelsHTML = (c.modernParallels || []).map(p => {
    const person = getPersonById(p.personId);
    const name = person ? (person.nameZh || person.name) : p.personId;
    return `
      <div class="topic-parallel-item" onclick="focusTopicPerson('${p.personId}')">
        <span class="topic-parallel-name">${name}</span>
        <span class="topic-parallel-conn">${p.connection}</span>
      </div>
    `;
  }).join('');

  const panel = document.getElementById('detail-panel');
  panel.classList.add('active');
  panel.querySelector('.detail-content').innerHTML = `
    <div class="detail-header">
      <div>
        <div class="detail-name">${c.icon} ${c.title}</div>
        <div class="detail-name-zh">${c.titleEn || ''}</div>
        <div class="detail-role">${c.period} · ${cat ? cat.name : ''}</div>
        <div style="margin-top:6px">
          <span class="conn-badge" style="background:${color}22">${cat ? cat.nameEn : ''}</span>
          <span class="conn-badge">严重度 ${'●'.repeat(c.severity)}${'○'.repeat(5 - c.severity)}</span>
        </div>
      </div>
      <button class="close-btn" onclick="clearSelection()">&times;</button>
    </div>
    <div class="detail-body">
      <div class="detail-section">
        <h4>概述</h4>
        <p>${c.description}</p>
      </div>
      <div class="detail-section">
        <h4>操作阶段</h4>
        <div class="topic-case-phases">${phasesHTML}</div>
      </div>
      ${tacticsHTML ? `
      <div class="topic-detail-tactics">
        <div class="topic-detail-tactics-title">操作手法</div>
        ${tacticsHTML}
      </div>` : ''}
      <div class="topic-detail-lesson">
        <div class="topic-detail-lesson-label">💡 教训</div>
        <div class="topic-detail-lesson-text">${c.lesson}</div>
      </div>
      <div class="topic-detail-outcome">
        <div class="topic-detail-outcome-label">结局</div>
        <div class="topic-detail-outcome-text">${c.outcome}</div>
      </div>
      <div class="topic-detail-figures">
        <h4>关键人物</h4>
        ${figuresHTML}
      </div>
      ${parallelsHTML ? `
      <div class="topic-detail-parallels">
        <div class="topic-detail-parallels-title">🔗 与当前网络的关联</div>
        ${parallelsHTML}
      </div>` : ''}
    </div>
  `;
  bindDetailNavigation(panel);
}

function focusTopicPerson(personId) {
  if (!cy || historyMode) return;
  const node = cy.getElementById(personId);
  if (!node.length) return;
  clearSelection();
  node.addClass('lesson-focus');
  cy.center(node, { zoom: 0.9 });
}

// Topic analysis tools
function analyzeTopicPump() {
  if (!cy || !topicData) return;
  clearAnalysis();
  activeAnalysis = 'topic-pump';

  const pumpPersonIds = new Set();
  topicData.cases.filter(c => c.category === 'cat_pump').forEach(c => {
    (c.modernParallels || []).forEach(p => pumpPersonIds.add(p.personId));
  });

  cy.nodes('[type="person"]').forEach(n => {
    if (pumpPersonIds.has(n.id())) n.addClass('topic-pump-highlight');
    else n.addClass('topic-analysis-dim');
  });

  const items = [...pumpPersonIds].map(id => {
    const p = getPersonById(id);
    if (!p) return '';
    const cases = topicData.cases.filter(c => c.category === 'cat_pump' && c.modernParallels.some(mp => mp.personId === id));
    const connText = cases.map(c => c.title.split(/[\s\u2014\uFF08]/)[0]).slice(0, 8).join('\u3001');
    return `<div class="analysis-rank-item"><span class="analysis-rank-num">→</span><div class="relation-info"><div class="relation-person">${p.nameZh || p.name}</div><div class="relation-desc" style="font-size:10px">${connText}</div></div></div>`;
  }).filter(Boolean).join('');

  showAnalysisResult(`<div class="analysis-result-title">🎈 抽水与出货关联分析</div><div class="analysis-result-desc">在当前网络中与历史上抽水出货事件有关联的人物。共 ${pumpPersonIds.size} 人。</div>${items}<button class="analysis-close-btn" onclick="clearAnalysis()">关闭</button>`);
}

function analyzeTopicShort() {
  if (!cy || !topicData) return;
  clearAnalysis();
  activeAnalysis = 'topic-short';

  const shortPersonIds = new Set();
  topicData.cases.filter(c => c.category === 'cat_short').forEach(c => {
    (c.modernParallels || []).forEach(p => shortPersonIds.add(p.personId));
  });

  cy.nodes('[type="person"]').forEach(n => {
    if (shortPersonIds.has(n.id())) n.addClass('topic-short-highlight');
    else n.addClass('topic-analysis-dim');
  });

  const items = [...shortPersonIds].map(id => {
    const p = getPersonById(id);
    if (!p) return '';
    const cases = topicData.cases.filter(c => c.category === 'cat_short' && c.modernParallels.some(mp => mp.personId === id));
    const connText = cases.map(c => c.title.split(/[\s\u2014\uFF08]/)[0]).slice(0, 8).join('\u3001');
    return `<div class="analysis-rank-item"><span class="analysis-rank-num">↓</span><div class="relation-info"><div class="relation-person">${p.nameZh || p.name}</div><div class="relation-desc" style="font-size:10px">${connText}</div></div></div>`;
  }).filter(Boolean).join('');

  showAnalysisResult(`<div class="analysis-result-title">📉 做空攻击关联分析</div><div class="analysis-result-desc">在当前网络中与历史上做空攻击事件有关联的人物（包括攻击者和受害者）。共 ${shortPersonIds.size} 人。</div>${items}<button class="analysis-close-btn" onclick="clearAnalysis()">关闭</button>`);
}

function analyzeTopicInsider() {
  if (!cy || !topicData) return;
  clearAnalysis();
  activeAnalysis = 'topic-insider';

  const insiderPersonIds = new Set();
  topicData.cases.filter(c => c.category === 'cat_insider').forEach(c => {
    (c.modernParallels || []).forEach(p => insiderPersonIds.add(p.personId));
  });

  cy.nodes('[type="person"]').forEach(n => {
    if (insiderPersonIds.has(n.id())) n.addClass('topic-insider-highlight');
    else n.addClass('topic-analysis-dim');
  });

  const items = [...insiderPersonIds].map(id => {
    const p = getPersonById(id);
    if (!p) return '';
    const cases = topicData.cases.filter(c => c.category === 'cat_insider' && c.modernParallels.some(mp => mp.personId === id));
    const connText = cases.map(c => c.title.split(/[\s\u2014\uFF08]/)[0]).slice(0, 8).join('\u3001');
    return `<div class="analysis-rank-item"><span class="analysis-rank-num">🔒</span><div class="relation-info"><div class="relation-person">${p.nameZh || p.name}</div><div class="relation-desc" style="font-size:10px">${connText}</div></div></div>`;
  }).filter(Boolean).join('');

  showAnalysisResult(`<div class="analysis-result-title">🤫 内幕交易关联分析</div><div class="analysis-result-desc">在当前网络中与历史上内幕交易事件有关联的人物。共 ${insiderPersonIds.size} 人。</div>${items}<button class="analysis-close-btn" onclick="clearAnalysis()">关闭</button>`);
}

function analyzeTopicRegulatory() {
  if (!cy || !topicData) return;
  clearAnalysis();
  activeAnalysis = 'topic-regulatory';

  const regPersonIds = new Set();
  topicData.cases.filter(c => c.category === 'cat_regulatory').forEach(c => {
    (c.modernParallels || []).forEach(p => regPersonIds.add(p.personId));
  });

  cy.nodes('[type="person"]').forEach(n => {
    if (regPersonIds.has(n.id())) n.addClass('topic-regulatory-highlight');
    else n.addClass('topic-analysis-dim');
  });

  const items = [...regPersonIds].map(id => {
    const p = getPersonById(id);
    if (!p) return '';
    const cases = topicData.cases.filter(c => c.category === 'cat_regulatory' && c.modernParallels.some(mp => mp.personId === id));
    const connText = cases.map(c => c.title.split(/[\s\u2014\uFF08]/)[0]).slice(0, 8).join('\u3001');
    return `<div class="analysis-rank-item"><span class="analysis-rank-num">⚖️</span><div class="relation-info"><div class="relation-person">${p.nameZh || p.name}</div><div class="relation-desc" style="font-size:10px">${connText}</div></div></div>`;
  }).filter(Boolean).join('');

  showAnalysisResult(`<div class="analysis-result-title">🔍 监管套利关联分析</div><div class="analysis-result-desc">在当前网络中与历史上监管套利事件有关联的人物。共 ${regPersonIds.size} 人。</div>${items}<button class="analysis-close-btn" onclick="clearAnalysis()">关闭</button>`);
}

// --- Knowledge Cards ---
function showKnowledgeCard(panel, personId) {
  const profile = allData.profiles[personId];
  if (!profile) return;

  const sections = [];

  // Background
  if (profile.background) {
    sections.push(`
      <div class="knowledge-section">
        <h4>深度解读</h4>
        <p>${profile.background}</p>
      </div>
    `);
  }

  // Events timeline
  if (profile.events && profile.events.length) {
    const eventsHtml = profile.events.map(e => `
      <div class="knowledge-event">
        <span class="knowledge-event-year">${e.year}</span>
        <span class="knowledge-event-text">${e.text}</span>
      </div>
    `).join('');
    sections.push(`
      <div class="knowledge-section">
        <h4>关键事件</h4>
        ${eventsHtml}
      </div>
    `);
  }

  // Analysis
  if (profile.analysis) {
    sections.push(`
      <div class="knowledge-section">
        <h4>网络分析</h4>
        <div class="knowledge-analysis">${profile.analysis}</div>
      </div>
    `);
  }

  if (sections.length) {
    const body = panel.querySelector('.detail-body');
    body.insertAdjacentHTML('beforeend', sections.join(''));
  }
}

// Patch showPersonDetail to include knowledge cards
const _origShowPersonDetail = showPersonDetail;
showPersonDetail = function(panel, data) {
  _origShowPersonDetail(panel, data);
  showKnowledgeCard(panel, data.id);
};

// --- Quiz Engine ---
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startQuiz() {
  // Pick 10 random questions
  quizQuestions = shuffleArray(allData.quizzes).slice(0, 10);
  if (quizQuestions.length === 0) return;

  quizIndex = 0;
  quizScore = 0;
  quizActive = true;
  quizAnswered = false;

  // Exit lesson if active
  if (lessonActive) exitLesson();

  document.getElementById('quiz-start-panel').style.display = 'none';
  document.getElementById('quiz-play-panel').style.display = 'block';
  document.getElementById('quiz-result-panel').style.display = 'none';

  showQuizQuestion();
}

function showQuizQuestion() {
  const q = quizQuestions[quizIndex];
  quizAnswered = false;
  const panel = document.getElementById('quiz-play-panel');

  const personMap = {};
  allData.people.forEach(p => personMap[p.id] = p);

  // Build options HTML
  const optionsHtml = q.options.map(optId => {
    const p = personMap[optId];
    const label = p ? (p.nameZh || p.name) : optId;
    return `<div class="quiz-option" data-answer="${optId}" onclick="handleQuizAnswer('${optId}')">${label}</div>`;
  }).join('');

  // For identify_relation questions, map answer subtype/type to label
  let answerDisplay = q.answer;
  const subtypeLabel = SUBTYPE_LABELS[q.answer];
  if (subtypeLabel) answerDisplay = subtypeLabel;

  panel.innerHTML = `
    <div class="quiz-score-bar">
      <span>第 ${quizIndex + 1}/${quizQuestions.length} 题</span>
      <strong>${quizScore} 分</strong>
    </div>
    <div class="quiz-question">${q.question}</div>
    <div class="quiz-options">${optionsHtml}</div>
    <div class="quiz-hint" id="quiz-hint" style="display:none">💡 ${q.hint}</div>
    <div id="quiz-feedback" style="display:none"></div>
    <button class="quiz-next-btn" id="quiz-next-btn" style="display:none" onclick="nextQuizQuestion()">
      ${quizIndex < quizQuestions.length - 1 ? '下一题' : '查看结果'}
    </button>
  `;

  // For find_connection type, highlight relevant nodes on graph
  if (q.type === 'find_connection') {
    clearSelection();
    cy.nodes('[type="person"]').forEach(n => {
      if (q.options.includes(n.id())) {
        n.addClass('highlighted');
      } else {
        n.addClass('dimmed');
      }
    });
    cy.edges().addClass('dimmed');
    cy.fit(undefined, 80);
  }
}

function handleQuizAnswer(answer) {
  if (quizAnswered) return;
  quizAnswered = true;

  const q = quizQuestions[quizIndex];
  const correct = answer === q.answer;

  if (correct) quizScore += 10;

  // Show feedback on options
  document.querySelectorAll('.quiz-option').forEach(opt => {
    const optAnswer = opt.dataset.answer;
    if (optAnswer === q.answer) {
      opt.classList.add('correct');
    } else if (optAnswer === answer && !correct) {
      opt.classList.add('wrong');
    }
    opt.classList.add('disabled');
  });

  // Show toast
  const toast = document.getElementById('quiz-toast');
  toast.className = correct ? 'correct' : 'wrong';
  toast.style.display = 'block';
  toast.textContent = correct ? '✓ 回答正确!' : '✗ 回答错误';
  setTimeout(() => { toast.style.display = 'none'; }, 1500);

  // Show hint and explanation
  document.getElementById('quiz-hint').style.display = 'block';
  const feedbackDiv = document.getElementById('quiz-feedback');
  feedbackDiv.style.display = 'block';
  feedbackDiv.innerHTML = `<div class="quiz-explanation">${q.explanation}</div>`;

  // Show next button
  document.getElementById('quiz-next-btn').style.display = 'block';

  // Clear graph highlights
  cy.elements().removeClass('highlighted dimmed');
}

function nextQuizQuestion() {
  quizIndex++;
  if (quizIndex < quizQuestions.length) {
    showQuizQuestion();
  } else {
    endQuiz();
  }
}

function endQuiz() {
  quizActive = false;
  document.getElementById('quiz-play-panel').style.display = 'none';
  document.getElementById('quiz-result-panel').style.display = 'block';

  const total = quizQuestions.length * 10;
  const pct = Math.round((quizScore / total) * 100);
  const correctCount = quizScore / 10;

  let grade = '继续加油';
  if (pct >= 90) grade = '权力网络大师';
  else if (pct >= 70) grade = '资深分析师';
  else if (pct >= 50) grade = '入门研究者';

  document.getElementById('quiz-result-panel').innerHTML = `
    <div class="quiz-result-score">${quizScore}</div>
    <div class="quiz-result-label">${grade} · 正确率 ${pct}%</div>
    <div class="quiz-result-breakdown">
      <div class="quiz-result-stat">
        <div class="quiz-result-stat-num green">${correctCount}</div>
        <div class="quiz-result-stat-label">正确</div>
      </div>
      <div class="quiz-result-stat">
        <div class="quiz-result-stat-num red">${quizQuestions.length - correctCount}</div>
        <div class="quiz-result-stat-label">错误</div>
      </div>
    </div>
    <button class="quiz-next-btn" onclick="retryQuiz()">重新测验</button>
    <button class="quiz-next-btn" style="margin-top:6px;background:transparent;border-color:var(--border-color);color:var(--text-secondary)" onclick="exitQuiz()">返回</button>
  `;

  // Clear graph
  cy.elements().removeClass('highlighted dimmed');
  updateStats();
}

function retryQuiz() {
  document.getElementById('quiz-result-panel').style.display = 'none';
  startQuiz();
}

function exitQuiz() {
  quizActive = false;
  quizQuestions = [];
  quizIndex = 0;
  quizScore = 0;

  document.getElementById('quiz-start-panel').style.display = 'block';
  document.getElementById('quiz-play-panel').style.display = 'none';
  document.getElementById('quiz-result-panel').style.display = 'none';

  cy.elements().removeClass('highlighted dimmed');
  updateStats();
}

// ===== EXERCISE ENGINE =====

const EXERCISE_COUNT = 10;
const DIFF_LABELS = { 1: '入门', 2: '中级', 3: '高级' };

function startExercise(type) {
  savedViewState = {
    view: currentView,
    filters: new Set(activeRelationFilters),
    groupFilter: activeGroupFilter
  };

  exerciseActive = true;
  exerciseType = type === 'mixed' ? ['classify', 'connect', 'timeline', 'tactics', 'multi_classify', 'anatomy', 'conflict', 'hidden'] : [type];
  exerciseCurrentIndex = 0;
  exerciseBatchSize = 1;
  exerciseStreak = 0;
  exerciseDifficulty = 1;
  exerciseSessionScore = 0;
  exerciseSessionTotal = 0;
  exerciseHintShown = false;

  if (lessonActive) exitLesson();
  if (quizActive) exitQuiz();

  // Reset filters to show everything
  activeRelationFilters = new Set(Object.keys(RELATION_TYPES));
  activeGroupFilter = null;
  applyFilters();

  document.getElementById('exercise-tray').style.display = 'block';
  document.getElementById('controls').style.display = 'none';
  document.getElementById('exercise-start-panel').style.display = 'none';
  document.getElementById('exercise-result-panel').style.display = 'none';

  exerciseQueue = generateExercises(EXERCISE_COUNT);
  if (exerciseQueue.length === 0) { exitExercise(); return; }

  renderExercise();
}

function exitExercise() {
  exerciseActive = false;
  exerciseType = null;
  exerciseTacticsSelected = null;

  if (cy) cy.elements().removeClass('lesson-highlight-node lesson-highlight-edge lesson-dimmed highlighted dimmed');

  document.getElementById('exercise-tray').style.display = 'none';
  document.getElementById('controls').style.display = 'flex';
  document.getElementById('exercise-start-panel').style.display = 'block';
  document.getElementById('exercise-result-panel').style.display = 'none';

  if (savedViewState) {
    switchView(savedViewState.view);
    activeRelationFilters = savedViewState.filters;
    activeGroupFilter = savedViewState.groupFilter;
    applyFilters();
    savedViewState = null;
  }

  clearSelection();
  updateStats();
}

// --- Generate exercises from existing data ---
function generateExercises(count) {
  const exercises = [];
  const typePool = exerciseType;

  for (let i = 0; i < count; i++) {
    const t = typePool[i % typePool.length];
    switch (t) {
      case 'classify': {
        const p = pickRandomPerson(exercises.map(e => e.data?.id));
        if (!p) continue;
        const correctGroup = allData.groups.find(g => (p.groupIds || []).includes(g.id));
        if (!correctGroup) continue;
        const distractors = shuffleArray(allData.groups.filter(g => g.id !== correctGroup.id)).slice(0, 3);
        const options = shuffleArray([correctGroup, ...distractors]);
        exercises.push({
          type: 'classify',
          data: p,
          correctId: correctGroup.id,
          options: options.map(g => ({ id: g.id, label: g.nameZh || g.name, color: g.color })),
          explanation: (p.nameZh || p.name) + ' 属于' + (correctGroup.nameZh || correctGroup.name) + '。' + (correctGroup.description || '')
        });
        break;
      }
      case 'connect': {
        const usedIds = new Set(exercises.filter(e => e.type === 'connect').map(e => e.data?.id));
        const rels = allData.relations.filter(r => !usedIds.has(r.id) && r.source && r.target);
        if (rels.length === 0) continue;
        const r = rels[Math.floor(Math.random() * rels.length)];
        const src = getPersonById(r.source);
        const tgt = getPersonById(r.target);
        if (!src || !tgt) continue;
        const correctSub = r.subtype || r.type;
        const correctLabel = SUBTYPE_LABELS[correctSub] || correctSub;
        const allSubs = Object.keys(SUBTYPE_LABELS);
        const distractors = shuffleArray(allSubs.filter(s => s !== correctSub)).slice(0, 3);
        const options = shuffleArray([correctSub, ...distractors]);
        exercises.push({
          type: 'connect',
          data: r,
          source: src,
          target: tgt,
          correctId: correctSub,
          options: options.map(s => ({ id: s, label: SUBTYPE_LABELS[s] || s, color: (RELATION_TYPES[r.type] || {}).color || '#7c5cfc' })),
          explanation: r.description || ((src.nameZh || src.name) + ' 与 ' + (tgt.nameZh || tgt.name) + ' 的关系是' + correctLabel)
        });
        break;
      }
      case 'timeline': {
        const yearRels = allData.relations.filter(r => r.year && r.description && r.source && r.target);
        if (yearRels.length < 3) continue;
        const pool = shuffleArray([...yearRels]);
        const batch = pool.slice(0, Math.min(4, pool.length));
        const shuffled = shuffleArray([...batch]);
        exercises.push({
          type: 'timeline',
          data: shuffled,
          correctOrder: batch.map(r => r.year).sort((a, b) => a - b),
          items: shuffled.map(r => ({
            year: r.year,
            text: r.description.length > 35 ? r.description.slice(0, 35) + '...' : r.description,
            sourceId: r.source,
            targetId: r.target,
            relationId: r.id
          }))
        });
        break;
      }
      case 'tactics': {
        if (!topicData || !topicData.cases || topicData.cases.length === 0) continue;
        const usedCases = new Set(exercises.filter(e => e.type === 'tactics').map(e => e.data?.id));
        const cases = shuffleArray(topicData.cases.filter(c => !usedCases.has(c.id) && c.tactics && c.tactics.length >= 3 && c.phases && c.phases.length >= 2));
        if (cases.length === 0) continue;
        const c = cases[0];
        // Assign tactics to phases evenly
        const tactics = c.tactics.map((t, idx) => {
          const phaseIdx = Math.min(Math.floor(idx * c.phases.length / c.tactics.length), c.phases.length - 1);
          return { text: t, correctPhaseIdx: phaseIdx };
        });
        exercises.push({
          type: 'tactics',
          data: c,
          tactics: tactics,
          phases: c.phases,
          modernParallels: c.modernParallels || [],
          explanation: c.lesson || ''
        });
        break;
      }
      case 'multi_classify': {
        const pool = allData.people.filter(p => p.groupIds && p.groupIds.length >= 2 && !exercises.map(e => e.data?.id).includes(p.id));
        if (pool.length === 0) continue;
        const p = pool[Math.floor(Math.random() * pool.length)];
        const correctGroups = p.groupIds.map(gid => allData.groups.find(g => g.id === gid)).filter(Boolean);
        exercises.push({
          type: 'multi_classify',
          data: p,
          correctGroupIds: p.groupIds,
          options: allData.groups.map(g => ({ id: g.id, label: g.nameZh || g.name, color: g.color })),
          explanation: (p.nameZh || p.name) + ' 同时属于: ' + correctGroups.map(g => g.nameZh || g.name).join('、')
        });
        break;
      }
      case 'anatomy': {
        const usedRels = new Set(exercises.filter(e => e.type === 'anatomy').map(e => e.data?.id));
        const aspectRels = allData.relations.filter(r => r.aspects && r.aspects.length >= 2 && !usedRels.has(r.id) && r.source && r.target);
        if (aspectRels.length === 0) continue;
        const r = aspectRels[Math.floor(Math.random() * aspectRels.length)];
        const src = getPersonById(r.source);
        const tgt = getPersonById(r.target);
        if (!src || !tgt) continue;
        exercises.push({
          type: 'anatomy',
          data: r,
          source: src,
          target: tgt,
          correctTypes: r.aspects.map(a => a.type),
          options: Object.keys(RELATION_TYPES).map(t => ({ id: t, label: RELATION_TYPES[t].label, color: RELATION_TYPES[t].color })),
          explanation: (src.nameZh || src.name) + ' 与 ' + (tgt.nameZh || tgt.name) + ' 的关系有 ' + r.aspects.length + ' 个维度'
        });
        break;
      }
      case 'conflict': {
        const usedGroups = new Set(exercises.filter(e => e.type === 'conflict').map(e => e.data?.id));
        const tensionGroups = allData.groups.filter(g => {
          if (usedGroups.has(g.id)) return false;
          const tensions = g.internalTensions;
          if (!tensions || !Array.isArray(tensions)) return false;
          return tensions.some(t => t.sideA && t.sideB && (t.sideA.members || []).length > 0 && (t.sideB.members || []).length > 0);
        });
        if (tensionGroups.length === 0) continue;
        const g = tensionGroups[Math.floor(Math.random() * tensionGroups.length)];
        const validTensions = g.internalTensions.filter(t => t.sideA && t.sideB && t.sideA.members && t.sideA.members.length > 0 && t.sideB.members && t.sideB.members.length > 0);
        if (validTensions.length === 0) continue;
        const tension = validTensions[Math.floor(Math.random() * validTensions.length)];
        const allMembers = allData.people.filter(p => (p.groupIds || []).includes(g.id));
        const participants = [...new Set([...tension.sideA.members, ...tension.sideB.members])];
        const others = allMembers.filter(p => !participants.includes(p.id));
        exercises.push({
          type: 'conflict',
          data: g,
          tension: tension,
          sideAMembers: tension.sideA.members,
          sideBMembers: tension.sideB.members,
          allMembers: allMembers,
          chips: allMembers.map(p => ({ id: p.id, name: p.nameZh || p.name })),
          sideALabel: tension.sideA.label,
          sideBLabel: tension.sideB.label,
          explanation: g.nameZh + ' 内部: ' + tension.issue
        });
        break;
      }
      case 'hidden': {
        // Find 2-3 hop paths between people who don't have a direct relation
        const usedPaths = new Set(exercises.filter(e => e.type === 'hidden').map(e => (e.data?.source || '') + '-' + (e.data?.target || '')));
        const peopleIds = allData.people.map(p => p.id);
        let found = false;
        for (let attempt = 0; attempt < 30 && !found; attempt++) {
          const startId = peopleIds[Math.floor(Math.random() * peopleIds.length)];
          const endId = peopleIds[Math.floor(Math.random() * peopleIds.length)];
          if (startId === endId) continue;
          const pathKey = [startId, endId].sort().join('-');
          const pathKeyRev = [endId, startId].sort().join('-');
          if (usedPaths.has(pathKey) || usedPaths.has(pathKeyRev)) continue;
          // Check no direct relation
          const hasDirect = allData.relations.some(r =>
            (r.source === startId && r.target === endId) || (r.source === endId && r.target === startId));
          if (hasDirect) continue;
          // BFS to find path
          const path = bfsPath(startId, endId, 3);
          if (path && path.length >= 3 && path.length <= 4) {
            const pathPeople = path.map(id => getPersonById(id)).filter(Boolean);
            if (pathPeople.length === path.length) {
              const pathRels = [];
              for (let j = 0; j < path.length - 1; j++) {
                const rel = allData.relations.find(r =>
                  (r.source === path[j] && r.target === path[j + 1]) || (r.source === path[j + 1] && r.target === path[j]));
                pathRels.push(rel || { description: '未知关系' });
              }
              exercises.push({
                type: 'hidden',
                data: { source: startId, target: endId },
                path: path,
                pathPeople: pathPeople,
                pathRels: pathRels,
                explanation: pathPeople.map(p => p.nameZh || p.name).join(' \u2192 ')
              });
              found = true;
            }
          }
        }
        if (!found) continue;
        break;
      }
    }
  }
  return exercises;
}

function bfsPath(startId, endId, maxHops) {
  const visited = new Set([startId]);
  const queue = [[startId]];
  while (queue.length > 0) {
    const path = queue.shift();
    if (path.length > maxHops + 1) continue;
    const current = path[path.length - 1];
    if (current === endId) return path;
    const neighbors = allData.relations
      .filter(r => r.source === current || r.target === current)
      .map(r => r.source === current ? r.target : r.source)
      .filter(id => !visited.has(id));
    for (const n of neighbors) {
      visited.add(n);
      queue.push([...path, n]);
    }
  }
  return null;
}

function pickRandomPerson(excludeIds) {
  const pool = allData.people.filter(p => !excludeIds.includes(p.id) && p.groupIds && p.groupIds.length > 0);
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

// --- Render dispatch ---
function renderExercise() {
  if (exerciseCurrentIndex >= exerciseQueue.length) {
    endExerciseSession();
    return;
  }

  const ex = exerciseQueue[exerciseCurrentIndex];
  exerciseAnswered = false;
  exerciseHintShown = false;
  exerciseTacticsSelected = null;
  exerciseTimelinePlaced = [];

  // Update progress
  const pct = (exerciseCurrentIndex / exerciseQueue.length * 100).toFixed(0);
  document.getElementById('exercise-progress-fill').style.width = pct + '%';
  document.getElementById('exercise-counter').textContent = '\u7B2C ' + (exerciseCurrentIndex + 1) + '/' + exerciseQueue.length + ' \u9898';

  const streakEl = document.getElementById('exercise-streak');
  if (exerciseStreak >= 2) {
    streakEl.style.display = 'inline';
    streakEl.textContent = '\u{1F525} ' + exerciseStreak + '\u8FDE\u5BF9';
  } else {
    streakEl.style.display = 'none';
  }

  document.getElementById('exercise-diff-badge').textContent = DIFF_LABELS[exerciseDifficulty] || '\u5165\u95E8';

  const cardArea = document.getElementById('exercise-card-area');
  const actionArea = document.getElementById('exercise-action-area');
  cardArea.innerHTML = '';
  actionArea.innerHTML = '';

  switch (ex.type) {
    case 'classify': renderClassifyExercise(ex); break;
    case 'connect': renderConnectExercise(ex); break;
    case 'timeline': renderTimelineExercise(ex); break;
    case 'tactics': renderTacticsExercise(ex); break;
    case 'multi_classify': renderMultiClassifyExercise(ex); break;
    case 'anatomy': renderAnatomyExercise(ex); break;
    case 'conflict': renderConflictExercise(ex); break;
    case 'hidden': renderHiddenExercise(ex); break;
  }
}

// --- Classify ---
function renderClassifyExercise(ex) {
  const p = ex.data;
  const cardArea = document.getElementById('exercise-card-area');
  const actionArea = document.getElementById('exercise-action-area');

  // Person card
  const initials = generateInitials(p.nameZh || p.name);
  let infoLine = p.role || '';
  if (exerciseDifficulty === 1 && p.party) infoLine += (infoLine ? ' \u00B7 ' : '') + p.party;

  cardArea.innerHTML = '<div class="exercise-card">' +
    '<div class="exercise-card-header">' +
      '<div class="exercise-card-icon">' + initials + '</div>' +
      '<div><div class="exercise-card-title">' + (p.nameZh || p.name) + '</div>' +
      '<div class="exercise-card-role">' + infoLine + '</div></div>' +
    '</div>' +
    '<div class="exercise-card-hint" id="ex-hint">\u63D0\u793A: ' + (p.role || '') + '</div>' +
  '</div>';

  // Group options
  actionArea.innerHTML = ex.options.map(o =>
    '<button class="exercise-opt" data-id="' + o.id + '" onclick="handleClassifyAnswer(\'' + o.id + '\')">' +
      '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:' + o.color + ';margin-right:6px"></span>' +
      o.label +
    '</button>'
  ).join('');

  // Highlight person on graph
  clearGraphHighlights();
  const node = cy.getElementById(p.id);
  if (node.length) {
    node.addClass('lesson-highlight-node');
    cy.elements().not(node).addClass('lesson-dimmed');
    cy.center(node, { zoom: 1.2 });
  }
}

function handleClassifyAnswer(groupId) {
  if (exerciseAnswered) return;
  exerciseAnswered = true;

  const ex = exerciseQueue[exerciseCurrentIndex];
  const correct = groupId === ex.correctId;

  // Mark options
  document.querySelectorAll('.exercise-opt').forEach(btn => {
    const id = btn.dataset.id;
    if (id === ex.correctId) btn.classList.add('correct');
    else if (id === groupId && !correct) btn.classList.add('wrong');
    btn.classList.add('disabled');
  });

  // Mark card
  const card = document.querySelector('.exercise-card');
  if (correct) card.classList.add('correct-card');
  else card.classList.add('wrong-card');

  // Graph feedback
  const p = ex.data;
  const pNode = cy.getElementById(p.id);
  const gNode = cy.getElementById(ex.correctId);
  if (correct && pNode.length) {
    pNode.removeClass('lesson-highlight-node').addClass('exercise-node-correct');
    setTimeout(() => pNode.removeClass('exercise-node-correct'), 1200);
  }
  if (gNode.length) {
    gNode.removeClass('lesson-dimmed');
    gNode.addClass('lesson-highlight-node');
    setTimeout(() => gNode.removeClass('lesson-highlight-node'), 1500);
  }

  showExerciseFeedback(correct, ex.explanation);
}

// --- Connect ---
function renderConnectExercise(ex) {
  const cardArea = document.getElementById('exercise-card-area');
  const actionArea = document.getElementById('exercise-action-area');

  const src = ex.source;
  const tgt = ex.target;
  const srcInit = generateInitials(src.nameZh || src.name);
  const tgtInit = generateInitials(tgt.nameZh || tgt.name);

  cardArea.innerHTML =
    '<div class="exercise-card">' +
      '<div class="exercise-card-header">' +
        '<div class="exercise-card-icon">' + srcInit + '</div>' +
        '<div class="exercise-card-title">' + (src.nameZh || src.name) + '</div>' +
      '</div>' +
      '<div class="exercise-card-role">' + (src.role || '') + '</div>' +
    '</div>' +
    '<div style="color:var(--accent);font-size:18px;padding:0 4px;flex-shrink:0">\u2194</div>' +
    '<div class="exercise-card">' +
      '<div class="exercise-card-header">' +
        '<div class="exercise-card-icon">' + tgtInit + '</div>' +
        '<div class="exercise-card-title">' + (tgt.nameZh || tgt.name) + '</div>' +
      '</div>' +
      '<div class="exercise-card-role">' + (tgt.role || '') + '</div>' +
    '</div>';

  // Hint for easy mode
  if (exerciseDifficulty === 1) {
    const typeLabel = (RELATION_TYPES[ex.data.type] || {}).label || '';
    cardArea.innerHTML += '<div style="font-size:10px;color:var(--text-muted);flex-shrink:0">\u7C7B\u522B: ' + typeLabel + '</div>';
  }

  // Relation type options
  actionArea.innerHTML = ex.options.map(o =>
    '<button class="exercise-opt" data-id="' + o.id + '" onclick="handleConnectAnswer(\'' + o.id + '\')" style="border-color:' + o.color + '33">' +
      '<span style="color:' + o.color + '">' + o.label + '</span>' +
    '</button>'
  ).join('');

  // Highlight both nodes and the edge on graph
  clearGraphHighlights();
  const srcNode = cy.getElementById(src.id);
  const tgtNode = cy.getElementById(tgt.id);
  if (srcNode.length && tgtNode.length) {
    srcNode.addClass('lesson-highlight-node');
    tgtNode.addClass('lesson-highlight-node');
    cy.elements().not(srcNode).not(tgtNode).addClass('lesson-dimmed');
    // Also dim edges initially
    cy.edges().addClass('lesson-dimmed');
    cy.center(srcNode.union(tgtNode), { zoom: 1.0 });
  }
}

function handleConnectAnswer(subtype) {
  if (exerciseAnswered) return;
  exerciseAnswered = true;

  const ex = exerciseQueue[exerciseCurrentIndex];
  const correct = subtype === ex.correctId;

  // Mark options
  document.querySelectorAll('.exercise-opt').forEach(btn => {
    const id = btn.dataset.id;
    if (id === ex.correctId) btn.classList.add('correct');
    else if (id === subtype && !correct) btn.classList.add('wrong');
    btn.classList.add('disabled');
  });

  // Graph feedback: highlight correct edge
  const edge = cy.getElementById(ex.data.id);
  if (edge.length) {
    edge.removeClass('lesson-dimmed');
    edge.addClass('lesson-highlight-edge');
  }
  // Remove dimming from the correct edge
  if (correct && edge.length) {
    setTimeout(() => edge.removeClass('lesson-highlight-edge'), 2000);
  }

  showExerciseFeedback(correct, ex.explanation);
}

// --- Timeline ---
function renderTimelineExercise(ex) {
  const cardArea = document.getElementById('exercise-card-area');
  const actionArea = document.getElementById('exercise-action-area');

  exerciseTimelinePlaced = [];

  // Timeline rail
  const slotCount = ex.items.length;
  const railSlots = ex.items.map((item, i) => {
    const pct = (i / (slotCount - 1) * 100).toFixed(1);
    return '<div class="exercise-timeline-slot" data-idx="' + i + '" style="left:' + pct + '%">' +
      '<div class="exercise-timeline-label" style="display:none"></div>' +
    '</div>';
  }).join('');

  actionArea.innerHTML =
    '<div class="exercise-timeline" style="width:100%">' +
      '<div class="exercise-timeline-track">' + railSlots + '</div>' +
    '</div>';

  // Event cards (shuffled, years hidden)
  cardArea.innerHTML = ex.items.map((item, i) =>
    '<div class="exercise-card clickable" data-idx="' + i + '" onclick="handleTimelineClick(' + i + ')">' +
      '<div class="exercise-card-title">' + item.text + '</div>' +
      '<div class="exercise-card-role" id="tl-year-' + i + '" style="display:none"></div>' +
    '</div>'
  ).join('');

  // Highlight involved nodes on graph
  clearGraphHighlights();
  const ids = ex.items.map(it => [it.sourceId, it.targetId]).flat();
  const nodes = cy.nodes().filter(n => ids.includes(n.id()));
  if (nodes.length) {
    nodes.addClass('lesson-highlight-node');
    cy.elements().not(nodes).addClass('lesson-dimmed');
    cy.edges().addClass('lesson-dimmed');
    // Show edges between involved nodes
    const edges = cy.edges().filter(e => {
      const s = ids.includes(e.data('source'));
      const t = ids.includes(e.data('target'));
      return s && t;
    });
    edges.removeClass('lesson-dimmed');
    cy.fit(nodes, 80);
  }
}

function handleTimelineClick(idx) {
  if (exerciseAnswered) return;

  const ex = exerciseQueue[exerciseCurrentIndex];
  const item = ex.items[idx];
  const nextSlot = exerciseTimelinePlaced.length;

  if (nextSlot >= ex.items.length) return;

  // Check if this item is the next in chronological order
  const sortedItems = [...ex.items].sort((a, b) => a.year - b.year);
  const correctItem = sortedItems[nextSlot];

  const card = document.querySelector('.exercise-card[data-idx="' + idx + '"]');
  if (!card || card.classList.contains('placed')) return;

  if (item.year === correctItem.year) {
    // Correct placement
    exerciseSessionTotal++;
    exerciseSessionScore++;
    exerciseStreak++;

    card.classList.add('placed', 'correct-card');
    document.getElementById('tl-year-' + idx).style.display = 'block';
    document.getElementById('tl-year-' + idx).textContent = item.year;

    // Fill timeline slot
    const slot = document.querySelector('.exercise-timeline-slot[data-idx="' + nextSlot + '"]');
    if (slot) {
      slot.classList.add('filled');
      const label = slot.querySelector('.exercise-timeline-label');
      if (label) { label.style.display = 'block'; label.textContent = item.year; }
    }

    exerciseTimelinePlaced.push(idx);

    // Check if all placed
    if (exerciseTimelinePlaced.length === ex.items.length) {
      exerciseAnswered = true;
      adaptPacing(true);
      // Show feedback
      const fb = document.createElement('div');
      fb.className = 'exercise-feedback correct';
      fb.textContent = '\u5168\u90E8\u6B63\u786E\uFF01\u65F6\u95F4\u7EBF\u5DF2\u5B8C\u6210\u3002';
      document.getElementById('exercise-action-area').appendChild(fb);
      addNextButton();
      adaptPacing(true);
    } else {
      adaptPacing(true);
      showMiniToast(true);
    }
  } else {
    // Wrong - show the year to teach
    card.classList.add('wrong-card');
    document.getElementById('tl-year-' + idx).style.display = 'block';
    document.getElementById('tl-year-' + idx).textContent = item.year + ' (\u5E94\u5728\u7B2C' + (sortedItems.indexOf(item) + 1) + '\u4F4D)';

    exerciseSessionTotal++;
    exerciseStreak = 0;

    // Still mark as placed but wrong
    card.classList.add('placed');
    exerciseTimelinePlaced.push(idx);

    // Fill slot with wrong indicator
    const slot = document.querySelector('.exercise-timeline-slot[data-idx="' + nextSlot + '"]');
    if (slot) {
      slot.classList.add('filled');
      slot.style.background = '#e74c3c';
      const label = slot.querySelector('.exercise-timeline-label');
      if (label) { label.style.display = 'block'; label.textContent = item.year; label.style.color = '#e74c3c'; }
    }

    if (exerciseTimelinePlaced.length === ex.items.length) {
      exerciseAnswered = true;
      addNextButton();
    }
    adaptPacing(false);
    showMiniToast(false);
  }
}

// --- Tactics ---
function renderTacticsExercise(ex) {
  const cardArea = document.getElementById('exercise-card-area');
  const actionArea = document.getElementById('exercise-action-area');

  exerciseTacticsSelected = null;

  // Case title card
  const c = ex.data;
  cardArea.innerHTML =
    '<div class="exercise-card" style="flex-shrink:0;max-width:200px">' +
      '<div class="exercise-card-title" style="font-size:12px">' + (c.icon || '') + ' ' + c.title + '</div>' +
      '<div class="exercise-card-role">' + (c.year || '') + ' \u00B7 ' + c.summary.slice(0, 40) + '...</div>' +
    '</div>';

  // Tactics as clickable cards
  const shuffledTactics = shuffleArray(ex.tactics.map((t, i) => ({ ...t, origIdx: i })));
  cardArea.innerHTML += shuffledTactics.map((t, i) =>
    '<div class="exercise-card clickable" data-tidx="' + t.origIdx + '" onclick="selectTactic(' + t.origIdx + ')">' +
      '<div class="exercise-card-title" style="font-size:11px">' + t.text.split('\u2014\u2014')[0] + '</div>' +
    '</div>'
  ).join('');

  // Phase zones
  actionArea.innerHTML =
    '<div style="font-size:10px;color:var(--text-muted);width:100%;margin-bottom:2px">\u70B9\u51FB\u5DE6\u4FA7\u624B\u6CD5\uFF0C\u518D\u70B9\u51FB\u5BF9\u5E94\u9636\u6BB5</div>' +
    '<div class="exercise-phase-zones">' +
      ex.phases.map((ph, i) =>
        '<div class="exercise-phase-zone" data-pidx="' + i + '" onclick="assignTacticToPhase(' + i + ')">' +
          '<div class="exercise-phase-name">' + ph.name + '</div>' +
          '<div class="exercise-phase-tactic" id="phase-tactic-' + i + '"></div>' +
        '</div>'
      ).join('') +
    '</div>';

  // Highlight modern parallels on graph (faint)
  clearGraphHighlights();
  const parallelIds = (ex.modernParallels || []).map(mp => mp.personId);
  const nodes = cy.nodes().filter(n => parallelIds.includes(n.id()));
  if (nodes.length) {
    nodes.addClass('lesson-highlight-node');
    cy.elements().not(nodes).addClass('lesson-dimmed');
    cy.fit(nodes, 80);
  }
}

function selectTactic(tidx) {
  if (exerciseAnswered) return;
  exerciseTacticsSelected = tidx;

  // Highlight selected tactic card
  document.querySelectorAll('.exercise-card[data-tidx]').forEach(c => {
    c.style.borderColor = c.dataset.tidx == tidx ? '#f39c12' : '';
  });

  // Highlight phase zones as targets
  document.querySelectorAll('.exercise-phase-zone').forEach(z => {
    if (!z.classList.contains('filled')) z.classList.add('selected');
  });
}

function assignTacticToPhase(pidx) {
  if (exerciseAnswered || exerciseTacticsSelected === null) return;

  const ex = exerciseQueue[exerciseCurrentIndex];
  const tactic = ex.tactics.find(t => t.origIdx !== undefined ? t.origIdx === exerciseTacticsSelected : t === exerciseTacticsSelected);
  // Find by index
  const tacticIdx = exerciseTacticsSelected;
  const t = ex.tactics[tacticIdx];
  if (!t) return;

  exerciseSessionTotal++;
  const correct = t.correctPhaseIdx === pidx;
  if (correct) exerciseSessionScore++;

  const zone = document.querySelector('.exercise-phase-zone[data-pidx="' + pidx + '"]');
  const tacticCard = document.querySelector('.exercise-card[data-tidx="' + tacticIdx + '"]');

  if (correct) {
    zone.classList.remove('selected');
    zone.classList.add('correct', 'filled');
    zone.querySelector('.exercise-phase-tactic').textContent = t.text.split('\u2014\u2014')[0];
    if (tacticCard) tacticCard.classList.add('placed', 'correct-card');
  } else {
    zone.classList.remove('selected');
    zone.classList.add('wrong');
    if (tacticCard) tacticCard.classList.add('wrong-card');
    // Also fill correct zone
    const correctZone = document.querySelector('.exercise-phase-zone[data-pidx="' + t.correctPhaseIdx + '"]');
    if (correctZone && !correctZone.classList.contains('filled')) {
      correctZone.classList.add('correct', 'filled');
      correctZone.querySelector('.exercise-phase-tactic').textContent = t.text.split('\u2014\u2014')[0];
    }
    setTimeout(() => zone.classList.remove('wrong'), 1000);
  }

  exerciseTacticsSelected = null;
  document.querySelectorAll('.exercise-phase-zone').forEach(z => z.classList.remove('selected'));

  // Check if all tactics placed
  const allFilled = Array.from(document.querySelectorAll('.exercise-phase-zone')).every(z => z.classList.contains('filled'));
  if (allFilled) {
    exerciseAnswered = true;
    // Show explanation
    if (ex.explanation) {
      const fb = document.createElement('div');
      fb.className = 'exercise-feedback correct';
      fb.style.marginTop = '8px';
      fb.textContent = '\u{1F4A1} ' + ex.explanation;
      document.getElementById('exercise-action-area').appendChild(fb);
    }
    addNextButton();
  }

  adaptPacing(correct);
  showMiniToast(correct);
}

// --- Shared feedback ---
function showExerciseFeedback(correct, explanation) {
  exerciseSessionTotal++;
  if (correct) exerciseSessionScore++;

  // Toast
  const toast = document.getElementById('quiz-toast');
  toast.className = correct ? 'correct' : 'wrong';
  toast.style.display = 'block';
  toast.textContent = correct ? '\u2713 \u6B63\u786E\uFF01' : '\u2717 \u9519\u8BEF';
  setTimeout(() => { toast.style.display = 'none'; }, 1200);

  // Explanation
  const cardArea = document.getElementById('exercise-card-area');
  const fb = document.createElement('div');
  fb.className = 'exercise-feedback ' + (correct ? 'correct' : 'wrong');
  fb.textContent = explanation;
  cardArea.appendChild(fb);

  adaptPacing(correct);
  addNextButton();
}

function showMiniToast(correct) {
  const toast = document.getElementById('quiz-toast');
  toast.className = correct ? 'correct' : 'wrong';
  toast.style.display = 'block';
  toast.textContent = correct ? '\u2713' : '\u2717';
  setTimeout(() => { toast.style.display = 'none'; }, 600);
}

function addNextButton() {
  const actionArea = document.getElementById('exercise-action-area');
  if (actionArea.querySelector('.exercise-next-btn')) return;

  const btn = document.createElement('button');
  btn.className = 'exercise-next-btn';
  btn.textContent = exerciseCurrentIndex < exerciseQueue.length - 1 ? '\u4E0B\u4E00\u9898 \u2192' : '\u67E5\u770B\u7ED3\u679C';
  btn.onclick = () => {
    exerciseCurrentIndex++;
    renderExercise();
  };
  actionArea.appendChild(btn);
}

function showExerciseHint() {
  if (exerciseHintShown) return;
  exerciseHintShown = true;

  const ex = exerciseQueue[exerciseCurrentIndex];
  const hintEl = document.getElementById('ex-hint');
  if (hintEl) {
    hintEl.classList.add('visible');
    return;
  }

  // Fallback: show inline hint based on type
  const actionArea = document.getElementById('exercise-action-area');
  const hint = document.createElement('div');
  hint.style.cssText = 'font-size:10px;color:var(--text-muted);font-style:italic;width:100%';

  switch (ex.type) {
    case 'classify':
      hint.textContent = '\u63D0\u793A: ' + (ex.data.role || '') + (ex.data.party ? ' \u00B7 ' + ex.data.party : '');
      break;
    case 'connect':
      const typeLabel = (RELATION_TYPES[ex.data.type] || {}).label || '';
      hint.textContent = '\u63D0\u793A: \u8FD9\u662F\u4E00\u79CD' + typeLabel + '\u5173\u7CFB';
      break;
    case 'timeline':
      hint.textContent = '\u63D0\u793A: \u6CE8\u610F\u4E8B\u4EF6\u4E4B\u95F4\u7684\u56E0\u679C\u5173\u7CFB';
      break;
    case 'tactics':
      hint.textContent = '\u63D0\u793A: \u6309\u4E8B\u4EF6\u53D1\u5C55\u7684\u65F6\u95F4\u987A\u5E8F\u601D\u8003';
      break;
  }

  actionArea.insertBefore(hint, actionArea.firstChild);
}

// --- Adaptive pacing ---
function adaptPacing(correct) {
  if (correct) {
    exerciseStreak++;
    if (exerciseStreak >= 3) {
      exerciseBatchSize = Math.min(exerciseBatchSize + 1, 4);
    }
    if (exerciseStreak >= 5) {
      exerciseDifficulty = Math.min(exerciseDifficulty + 1, 3);
    }
  } else {
    exerciseStreak = 0;
    exerciseBatchSize = Math.max(exerciseBatchSize - 1, 1);
    if (exerciseDifficulty > 1 && exerciseSessionTotal > 5) {
      const recentWrong = exerciseSessionTotal - exerciseSessionScore;
      if (recentWrong >= 3) {
        exerciseDifficulty = Math.max(exerciseDifficulty - 1, 1);
      }
    }
  }

  // Update streak display
  const streakEl = document.getElementById('exercise-streak');
  if (exerciseStreak >= 2) {
    streakEl.style.display = 'inline';
    streakEl.textContent = '\u{1F525} ' + exerciseStreak + '\u8FDE\u5BF9';
    streakEl.style.animation = 'none';
    streakEl.offsetHeight; // reflow
    streakEl.style.animation = '';
  } else {
    streakEl.style.display = 'none';
  }

  document.getElementById('exercise-diff-badge').textContent = DIFF_LABELS[exerciseDifficulty] || '\u5165\u95E8';
}

// --- End session ---
function endExerciseSession() {
  exerciseActive = false;

  // Clear graph
  if (cy) cy.elements().removeClass('lesson-highlight-node lesson-highlight-edge lesson-dimmed highlighted dimmed');

  // Hide tray
  document.getElementById('exercise-tray').style.display = 'none';
  document.getElementById('controls').style.display = 'flex';

  // Show result in sidebar
  const panel = document.getElementById('exercise-result-panel');
  const pct = exerciseSessionTotal > 0 ? Math.round(exerciseSessionScore / exerciseSessionTotal * 100) : 0;
  const grade = pct >= 90 ? '\u{1F3C6} \u7CBE\u901A' : pct >= 70 ? '\u{1F44D} \u826F\u597D' : pct >= 50 ? '\u{1F4AA} \u52A0\u6CB9' : '\u{1F4DA} \u7EE7\u7EED\u5B66\u4E60';

  panel.innerHTML =
    '<div class="exercise-result-summary">' +
      '<div style="font-size:12px;color:var(--text-secondary)">' + grade + '</div>' +
      '<div class="exercise-result-score">' + pct + '%</div>' +
      '<div class="exercise-result-stats">' +
        '<div>\u603B\u9898: <span>' + exerciseSessionTotal + '</span></div>' +
        '<div>\u6B63\u786E: <span style="color:#2ecc71">' + exerciseSessionScore + '</span></div>' +
        '<div>\u96BE\u5EA6: <span>' + DIFF_LABELS[exerciseDifficulty] + '</span></div>' +
      '</div>' +
      '<button class="path-find-btn" onclick="retryExercise()" style="width:100%">\u518D\u6765\u4E00\u6B21</button>' +
      '<button class="path-find-btn" style="width:100%;margin-top:6px;background:transparent;border:1px solid var(--border-color);color:var(--text-secondary)" onclick="backToExerciseMenu()">\u8FD4\u56DE</button>' +
    '</div>';

  panel.style.display = 'block';
  document.getElementById('exercise-start-panel').style.display = 'none';

  if (savedViewState) {
    switchView(savedViewState.view);
    activeRelationFilters = savedViewState.filters;
    activeGroupFilter = savedViewState.groupFilter;
    applyFilters();
    savedViewState = null;
  }

  clearSelection();
  updateStats();
}

function retryExercise() {
  document.getElementById('exercise-result-panel').style.display = 'none';
  const lastType = exerciseQueue.length > 0 ? exerciseQueue[0].type : 'classify';
  startExercise(lastType === 'classify' ? 'classify' : lastType === 'connect' ? 'connect' : lastType === 'timeline' ? 'timeline' : 'tactics');
}

function backToExerciseMenu() {
  document.getElementById('exercise-result-panel').style.display = 'none';
  document.getElementById('exercise-start-panel').style.display = 'block';
  exerciseType = null;
}

function clearGraphHighlights() {
  if (!cy) return;
  cy.elements().removeClass('lesson-highlight-node lesson-highlight-edge lesson-dimmed highlighted dimmed');
}

// --- Intercept graph tap during exercise ---
function handleExerciseGraphTap(node) {
  if (!exerciseActive || exerciseAnswered) return;
  if (exerciseQueue[exerciseCurrentIndex]?.type === 'hidden') {
    handleHiddenGraphTap(node.id());
  }
}

// ===== EXERCISE: MULTI-CLASSIFY =====
let multiClassifySelections = new Set();

function renderMultiClassifyExercise(ex) {
  multiClassifySelections = new Set();
  const p = ex.data;
  const cardArea = document.getElementById('exercise-card-area');
  const actionArea = document.getElementById('exercise-action-area');

  const initials = generateInitials(p.nameZh || p.name);
  let infoLine = p.role || '';
  if (p.party) infoLine += (infoLine ? ' \u00B7 ' : '') + p.party;
  const groupCount = p.groupIds.length;
  const hint = groupCount >= 3 ? '\u63D0\u793A: \u8FD9\u4E2A\u4EBA\u5C5E\u4E8E\u591A\u4E2A\u96C6\u56E2' : '\u63D0\u793A: \u8FD9\u4E2A\u4EBA\u4E0D\u6B62\u5C5E\u4E8E\u4E00\u4E2A\u96C6\u56E2';

  cardArea.innerHTML = '<div class="exercise-card">' +
    '<div class="exercise-card-header">' +
      '<div class="exercise-card-icon">' + initials + '</div>' +
      '<div><div class="exercise-card-title">' + (p.nameZh || p.name) + '</div>' +
      '<div class="exercise-card-role">' + infoLine + '</div></div>' +
    '</div>' +
    '<div class="exercise-card-hint" id="ex-hint">' + hint + '</div>' +
  '</div>';

  // Checkboxes for all groups
  actionArea.innerHTML = '<div class="exercise-check-list">' +
    ex.options.map(o =>
      '<div class="exercise-check-item" data-id="' + o.id + '" onclick="toggleMultiClassify(\'' + o.id + '\')">' +
        '<div class="exercise-check-dot"></div>' +
        '<div class="exercise-check-color" style="background:' + o.color + '"></div>' +
        '<span>' + o.label + '</span>' +
      '</div>'
    ).join('') +
  '</div>' +
  '<button class="exercise-submit-btn" id="ex-submit" onclick="submitMultiClassify()" disabled>\u786E\u8BA4</button>';

  // Graph: highlight person
  clearGraphHighlights();
  const node = cy.getElementById(p.id);
  if (node.length) {
    node.addClass('lesson-highlight-node');
    cy.elements().not(node).addClass('lesson-dimmed');
    cy.center(node, { zoom: 1.2 });
  }
}

function toggleMultiClassify(groupId) {
  if (exerciseAnswered) return;
  if (multiClassifySelections.has(groupId)) multiClassifySelections.delete(groupId);
  else multiClassifySelections.add(groupId);
  document.querySelectorAll('.exercise-check-item').forEach(el => {
    el.classList.toggle('selected', multiClassifySelections.has(el.dataset.id));
  });
  document.getElementById('ex-submit').disabled = multiClassifySelections.size === 0;
}

function submitMultiClassify() {
  if (exerciseAnswered || multiClassifySelections.size === 0) return;
  exerciseAnswered = true;
  exerciseSessionTotal++;

  const ex = exerciseQueue[exerciseCurrentIndex];
  const correct = ex.correctGroupIds;
  const selected = [...multiClassifySelections];

  const correctSet = new Set(correct);
  const selectedSet = new Set(selected);

  let score = 0;
  document.querySelectorAll('.exercise-check-item').forEach(el => {
    const id = el.dataset.id;
    el.classList.add('disabled');
    if (correctSet.has(id) && selectedSet.has(id)) { el.classList.add('correct'); score++; }
    else if (correctSet.has(id) && !selectedSet.has(id)) { el.classList.add('missed'); }
    else if (!correctSet.has(id) && selectedSet.has(id)) { el.classList.add('wrong'); }
  });

  exerciseSessionScore += (score === correct.length && selected.length === correct.length) ? 1 : (score / correct.length >= 0.5 ? 0.5 : 0);

  // Graph: highlight correct groups
  const p = ex.data;
  correct.forEach(gid => {
    const gNode = cy.getElementById(gid);
    if (gNode.length) gNode.removeClass('lesson-dimmed').addClass('lesson-highlight-node');
  });

  showMiniToast(score === correct.length && selected.length === correct.length);
  adaptPacing(score === correct.length && selected.length === correct.length);
  addNextButton();
}

// ===== EXERCISE: ANATOMY =====
let anatomySelections = new Set();

function renderAnatomyExercise(ex) {
  anatomySelections = new Set();
  const cardArea = document.getElementById('exercise-card-area');
  const actionArea = document.getElementById('exercise-action-area');

  const src = ex.source;
  const tgt = ex.target;
  const srcInit = generateInitials(src.nameZh || src.name);
  const tgtInit = generateInitials(tgt.nameZh || tgt.name);

  cardArea.innerHTML =
    '<div class="exercise-card">' +
      '<div class="exercise-card-header"><div class="exercise-card-icon">' + srcInit + '</div>' +
      '<div><div class="exercise-card-title">' + (src.nameZh || src.name) + '</div></div></div>' +
    '</div>' +
    '<div style="color:var(--accent);font-size:18px;flex-shrink:0">\u2194</div>' +
    '<div class="exercise-card">' +
      '<div class="exercise-card-header"><div class="exercise-card-icon">' + tgtInit + '</div>' +
      '<div><div class="exercise-card-title">' + (tgt.nameZh || tgt.name) + '</div></div></div>' +
    '</div>';

  // Type checkboxes
  actionArea.innerHTML =
    '<div style="font-size:10px;color:var(--text-muted);width:100%;margin-bottom:2px">\u8FD9\u6BB5\u5173\u7CFB\u6709\u54EA\u4E9B\u7EF4\u5EA6\uFF1F\uFF08\u53EF\u591A\u9009\uFF09</div>' +
    '<div class="exercise-check-list">' +
      ex.options.map(o =>
        '<div class="exercise-check-item" data-id="' + o.id + '" onclick="toggleAnatomy(\'' + o.id + '\')">' +
          '<div class="exercise-check-dot"></div>' +
          '<div class="exercise-check-color" style="background:' + o.color + '"></div>' +
          '<span>' + o.label + '</span>' +
        '</div>'
      ).join('') +
    '</div>' +
    '<button class="exercise-submit-btn" id="ex-submit" onclick="submitAnatomy()" disabled>\u89E3\u5256</button>' +
    '<div id="anatomy-result" style="width:100%;display:none"></div>';

  // Graph: highlight both nodes
  clearGraphHighlights();
  const srcNode = cy.getElementById(src.id);
  const tgtNode = cy.getElementById(tgt.id);
  if (srcNode.length && tgtNode.length) {
    srcNode.addClass('lesson-highlight-node');
    tgtNode.addClass('lesson-highlight-node');
    cy.elements().not(srcNode).not(tgtNode).addClass('lesson-dimmed');
    cy.edges().addClass('lesson-dimmed');
    const edge = cy.getElementById(ex.data.id);
    if (edge.length) edge.removeClass('lesson-dimmed').addClass('lesson-highlight-edge');
    cy.center(srcNode.union(tgtNode), { zoom: 1.0 });
  }
}

function toggleAnatomy(typeId) {
  if (exerciseAnswered) return;
  if (anatomySelections.has(typeId)) anatomySelections.delete(typeId);
  else anatomySelections.add(typeId);
  document.querySelectorAll('.exercise-check-item').forEach(el => {
    el.classList.toggle('selected', anatomySelections.has(el.dataset.id));
  });
  document.getElementById('ex-submit').disabled = anatomySelections.size === 0;
}

function submitAnatomy() {
  if (exerciseAnswered || anatomySelections.size === 0) return;
  exerciseAnswered = true;
  exerciseSessionTotal++;

  const ex = exerciseQueue[exerciseCurrentIndex];
  const correctTypes = new Set(ex.correctTypes);
  const selectedTypes = anatomySelections;

  let score = 0;
  document.querySelectorAll('.exercise-check-item').forEach(el => {
    const id = el.dataset.id;
    el.classList.add('disabled');
    if (correctTypes.has(id) && selectedTypes.has(id)) { el.classList.add('correct'); score++; }
    else if (correctTypes.has(id) && !selectedTypes.has(id)) { el.classList.add('missed'); }
    else if (!correctTypes.has(id) && selectedTypes.has(id)) { el.classList.add('wrong'); }
  });

  const total = correctTypes.size;
  const perfect = score === total && selectedTypes.size === total;
  exerciseSessionScore += perfect ? 1 : (score / total >= 0.5 ? 0.5 : 0);

  // Reveal anatomy diagram
  const resultDiv = document.getElementById('anatomy-result');
  resultDiv.style.display = 'block';
  resultDiv.innerHTML = '<div class="exercise-anatomy">' +
    ex.data.aspects.map((a, i) => {
      const typeColor = (RELATION_TYPES[a.type] || {}).color || '#7c5cfc';
      const typeLabel = RELATION_TYPES[a.type]?.label || a.type;
      const subLabel = SUBTYPE_LABELS[a.subtype] || a.subtype;
      return '<div class="exercise-anatomy-row" style="transition-delay:' + (i * 0.2) + 's">' +
        '<span class="exercise-anatomy-type" style="background:' + typeColor + '22;color:' + typeColor + '">' + typeLabel + ' \u00B7 ' + subLabel + '</span>' +
        '<span class="exercise-anatomy-brief">' + a.brief + '</span>' +
      '</div>';
    }).join('') +
  '</div>';

  // Animate reveal
  setTimeout(() => {
    resultDiv.querySelectorAll('.exercise-anatomy-row').forEach(r => r.classList.add('revealed'));
  }, 50);

  // Graph: show the edge with animation
  const edge = cy.getElementById(ex.data.id);
  if (edge.length) {
    edge.removeClass('lesson-dimmed').addClass('lesson-highlight-edge');
  }

  showMiniToast(perfect);
  adaptPacing(perfect);
  addNextButton();
}

// ===== EXERCISE: CONFLICT =====
let conflictAssignments = {}; // personId -> 'A' | 'B'

function renderConflictExercise(ex) {
  conflictAssignments = {};
  const cardArea = document.getElementById('exercise-card-area');
  const actionArea = document.getElementById('exercise-action-area');

  cardArea.innerHTML =
    '<div class="exercise-card" style="flex-shrink:0;max-width:240px">' +
      '<div class="exercise-card-title">' + ex.data.nameZh + '</div>' +
      '<div class="exercise-card-role">' + ex.tension.issue + '</div>' +
      '<div class="exercise-card-hint" id="ex-hint" style="display:block;font-style:normal">\u628A\u6210\u5458\u62D6\u5230\u5BF9\u5E94\u7684\u9635\u8425</div>' +
    '</div>';

  // Shuffled chips
  const shuffled = shuffleArray([...ex.chips]);
  actionArea.innerHTML =
    '<div class="exercise-conflict-pool" id="conflict-pool">' +
      shuffled.map(c =>
        '<div class="exercise-conflict-chip" data-id="' + c.id + '" onclick="assignConflictChip(\'' + c.id + '\', this)">' + c.name + '</div>'
      ).join('') +
    '</div>' +
    '<div class="exercise-conflict-arena">' +
      '<div class="exercise-conflict-side" id="conflict-side-a" ondrop="dropConflict(event,\'A\')" ondragover="event.preventDefault();this.classList.add(\'dragover\')" ondragleave="this.classList.remove(\'dragover\')">' +
        '<div class="exercise-conflict-side-label" style="color:#e74c3c">' + ex.sideALabel + '</div>' +
        '<div id="conflict-placed-a"></div>' +
      '</div>' +
      '<div class="exercise-conflict-vs">VS</div>' +
      '<div class="exercise-conflict-side" id="conflict-side-b" ondrop="dropConflict(event,\'B\')" ondragover="event.preventDefault();this.classList.add(\'dragover\')" ondragleave="this.classList.remove(\'dragover\')">' +
        '<div class="exercise-conflict-side-label" style="color:#3498db">' + ex.sideBLabel + '</div>' +
        '<div id="conflict-placed-b"></div>' +
      '</div>' +
    '</div>' +
    '<button class="exercise-submit-btn" id="ex-submit" onclick="submitConflict()"\u786E\u8BA4</button>';

  // Graph: highlight group members
  clearGraphHighlights();
  const memberNodes = cy.nodes().filter(n => ex.chips.some(c => c.id === n.id()));
  if (memberNodes.length) {
    memberNodes.addClass('lesson-highlight-node');
    cy.elements().not(memberNodes).addClass('lesson-dimmed');
    cy.fit(memberNodes, 80);
  }
}

function assignConflictChip(personId, chipEl) {
  if (exerciseAnswered) return;
  // Toggle: if already assigned to A, move to B; if B, remove
  const current = conflictAssignments[personId];
  if (!current) {
    // Show side picker
    const sideA = document.getElementById('conflict-placed-a');
    const sideB = document.getElementById('conflict-placed-b');
    if (!sideA || !sideB) return;

    // Simple: click once = assign to A, click again = assign to B, click again = remove
    if (!conflictAssignments[personId]) {
      conflictAssignments[personId] = 'A';
    }
  } else if (current === 'A') {
    conflictAssignments[personId] = 'B';
  } else {
    delete conflictAssignments[personId];
  }

  // Re-render placements
  renderConflictPlacements();
}

function renderConflictPlacements() {
  const sideA = document.getElementById('conflict-placed-a');
  const sideB = document.getElementById('conflict-placed-b');
  if (!sideA || !sideB) return;

  sideA.innerHTML = '';
  sideB.innerHTML = '';

  for (const [pid, side] of Object.entries(conflictAssignments)) {
    const person = getPersonById(pid);
    if (!person) continue;
    const name = person.nameZh || person.name;
    const target = side === 'A' ? sideA : sideB;
    target.innerHTML += '<div class="exercise-conflict-chip" style="border-color:' + (side === 'A' ? '#e74c3c' : '#3498db') + '" onclick="removeConflictChip(\'' + pid + '\')">' + name + ' \u00D7</div>';
  }

  // Update pool chips
  document.querySelectorAll('#conflict-pool .exercise-conflict-chip').forEach(el => {
    el.classList.toggle('placed', !!conflictAssignments[el.dataset.id]);
  });
}

function removeConflictChip(personId) {
  if (exerciseAnswered) return;
  delete conflictAssignments[personId];
  renderConflictPlacements();
}

function submitConflict() {
  if (exerciseAnswered) return;
  exerciseAnswered = true;
  exerciseSessionTotal++;

  const ex = exerciseQueue[exerciseCurrentIndex];
  const correctA = new Set(ex.sideAMembers);
  const correctB = new Set(ex.sideBMembers);

  let correctCount = 0;
  let totalKey = correctA.size + correctB.size;

  for (const [pid, side] of Object.entries(conflictAssignments)) {
    const isCorrectA = correctA.has(pid) && side === 'A';
    const isCorrectB = correctB.has(pid) && side === 'B';
    if (isCorrectA || isCorrectB) correctCount++;
  }

  exerciseSessionScore += correctCount / totalKey >= 0.6 ? 1 : (correctCount / totalKey >= 0.3 ? 0.5 : 0);

  // Show correct placements with colors
  const sideA = document.getElementById('conflict-placed-a');
  const sideB = document.getElementById('conflict-placed-b');
  if (sideA) sideA.innerHTML = '';
  if (sideB) sideB.innerHTML = '';

  // Show correct answers
  correctA.forEach(pid => {
    const p = getPersonById(pid);
    if (!p) return;
    const wasCorrect = conflictAssignments[pid] === 'A';
    sideA.innerHTML += '<div class="exercise-conflict-chip ' + (wasCorrect ? 'correct' : '') + '" style="border-color:#e74c3c">' + (p.nameZh || p.name) + '</div>';
  });
  correctB.forEach(pid => {
    const p = getPersonById(pid);
    if (!p) return;
    const wasCorrect = conflictAssignments[pid] === 'B';
    sideB.innerHTML += '<div class="exercise-conflict-chip ' + (wasCorrect ? 'correct' : '') + '" style="border-color:#3498db">' + (p.nameZh || p.name) + '</div>';
  });

  // Graph: color code sides
  correctA.forEach(pid => {
    const n = cy.getElementById(pid);
    if (n.length) n.removeClass('lesson-dimmed').style('border-color', '#e74c3c');
  });
  correctB.forEach(pid => {
    const n = cy.getElementById(pid);
    if (n.length) n.removeClass('lesson-dimmed').style('border-color', '#3498db');
  });

  showMiniToast(correctCount / totalKey >= 0.6);
  adaptPacing(correctCount / totalKey >= 0.6);
  addNextButton();
}

// ===== EXERCISE: HIDDEN PATH =====
let hiddenFound = [];
let hiddenCurrentTarget = null;

function renderHiddenExercise(ex) {
  hiddenFound = [];
  hiddenCurrentTarget = null;

  const cardArea = document.getElementById('exercise-card-area');
  const actionArea = document.getElementById('exercise-action-area');

  const startP = ex.pathPeople[0];
  const endP = ex.pathPeople[ex.pathPeople.length - 1];

  const startInit = generateInitials(startP.nameZh || startP.name);
  const endInit = generateInitials(endP.nameZh || endP.name);

  cardArea.innerHTML =
    '<div class="exercise-card">' +
      '<div class="exercise-card-header"><div class="exercise-card-icon">' + startInit + '</div>' +
      '<div><div class="exercise-card-title">' + (startP.nameZh || startP.name) + '</div></div></div>' +
    '</div>' +
    '<div style="color:var(--text-muted);font-size:18px;flex-shrink:0">\u2022\u2022\u2022</div>' +
    '<div class="exercise-card">' +
      '<div class="exercise-card-header"><div class="exercise-card-icon">' + endInit + '</div>' +
      '<div><div class="exercise-card-title">' + (endP.nameZh || endP.name) + '</div></div></div>' +
    '</div>';

  // Path steps (hidden until found)
  const innerSteps = ex.path.slice(1, -1).map((pid, i) => {
    const p = getPersonById(pid);
    return '<div class="exercise-hidden-step" data-pid="' + pid + '" id="hidden-step-' + i + '">' +
      '<span class="exercise-hidden-arrow">\u2192</span>' +
      '<span>\uFF1F\uFF1F\uFF1F</span>' +
    '</div>';
  }).join('');

  actionArea.innerHTML =
    '<div class="exercise-hidden-hint-text">\u70B9\u51FB\u56FE\u4E0A\u7684\u8282\u70B9\u6765\u642D\u5EFA\u6697\u7EBF\uFF0C\u627E\u51FA\u4E24\u4EBA\u4E4B\u95F4\u7684\u95F4\u63A5\u8FDE\u63A5</div>' +
    '<div class="exercise-hidden-bridge">' +
      '<div class="exercise-hidden-step active" data-pid="' + startP.id + '">' +
        '<span class="exercise-card-icon" style="width:22px;height:22px;font-size:9px;display:inline-flex">' + startInit + '</span>' +
        '<span>' + (startP.nameZh || startP.name) + '</span>' +
      '</div>' +
      innerSteps +
      '<div class="exercise-hidden-step" data-pid="' + endP.id + '" id="hidden-end" style="opacity:0.3">' +
        '<span class="exercise-card-icon" style="width:22px;height:22px;font-size:9px;display:inline-flex">' + endInit + '</span>' +
        '<span>' + (endP.nameZh || endP.name) + '</span>' +
      '</div>' +
    '</div>';

  // Graph: show all nodes dimmed, user needs to click
  clearGraphHighlights();
  const startNode = cy.getElementById(startP.id);
  const endNode = cy.getElementById(endP.id);
  startNode.addClass('lesson-highlight-node');
  endNode.addClass('lesson-highlight-node');
  cy.elements().not(startNode).not(endNode).addClass('lesson-dimmed');

  // Set the current target: next step to find
  hiddenCurrentTarget = ex.path[1];
  hiddenFound = [startP.id];
}

function handleHiddenGraphTap(nodeId) {
  if (exerciseAnswered) return;
  const ex = exerciseQueue[exerciseCurrentIndex];
  if (!ex || ex.type !== 'hidden') return;

  // Check if this is the next step in the path
  if (nodeId === hiddenCurrentTarget) {
    // Found next step!
    hiddenFound.push(nodeId);
    const stepIdx = hiddenFound.length - 2; // -2 because found includes start
    const stepEl = document.getElementById('hidden-step-' + stepIdx);
    const p = getPersonById(nodeId);

    if (stepEl && p) {
      stepEl.classList.add('found');
      stepEl.innerHTML =
        '<span class="exercise-hidden-arrow">\u2192</span>' +
        '<span class="exercise-card-icon" style="width:22px;height:22px;font-size:9px;display:inline-flex">' + generateInitials(p.nameZh || p.name) + '</span>' +
        '<span>' + (p.nameZh || p.name) + '</span>';

      // Show relation description
      const relIdx = stepIdx;
      if (ex.pathRels[relIdx]) {
        const rel = ex.pathRels[relIdx];
        stepEl.innerHTML += '<div style="font-size:9px;color:var(--text-muted);margin-top:2px">' +
          (rel.description || '').slice(0, 50) + '</div>';
      }
    }

    // Highlight node on graph
    const node = cy.getElementById(nodeId);
    if (node.length) {
      node.removeClass('lesson-dimmed').addClass('lesson-highlight-node');
    }

    showMiniToast(true);

    // Check if path complete
    if (hiddenFound.length === ex.path.length) {
      exerciseAnswered = true;
      exerciseSessionTotal++;
      exerciseSessionScore++;

      // Reveal end node
      const endEl = document.getElementById('hidden-end');
      if (endEl) endEl.classList.add('found');

      // Highlight path edges
      for (let i = 0; i < ex.path.length - 1; i++) {
        const edge = cy.getElementById(ex.pathRels[i]?.id);
        if (edge && edge.length) {
          edge.removeClass('lesson-dimmed').addClass('lesson-highlight-edge');
        }
      }

      cy.fit(undefined, 80);
      adaptPacing(true);
      addNextButton();
    } else {
      // Next target
      hiddenCurrentTarget = ex.path[hiddenFound.length];
    }
  } else {
    // Wrong node
    exerciseSessionTotal++;
    showMiniToast(false);
    adaptPacing(false);
  }
}

// ===== BOOT =====
document.addEventListener('DOMContentLoaded', init);
