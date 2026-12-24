{
const $ = id => document.getElementById(id), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const el = (tag, html, cls) => { const e = document.createElement(tag); if (html) e.innerHTML = html; if (cls) e.className = cls; return e; };
const place = (e, x, y, w, h) => { const s = e.style; s.left = x + 'px'; s.top = y + 'px'; s.width = w + 'px'; s.height = h + 'px'; };
let W, H, D, portrait, leaving = 0; // 場面が上へ抜けはじめたら、見出しがメニューに重なる前に消す
const say = (id, op, y = 0) => { const s = $(id).style; op *= 1 - leaving; s.opacity = op; s.visibility = op < .02 ? 'hidden' : 'visible'; s.transform = `translate3d(0,${y}px,0)`; };
const canvas = id => { const c = $(id), x = c.getContext('2d'); c.width = W * D; c.height = H * D; x.setTransform(D, 0, 0, D, 0, 0); return x; };

/* ロゴの印。高さ100の座標 */
const MARK = 'M95.58 47.55L94.28 45.30L93.04 43.51L91.38 41.52L90.13 40.30L88.21 38.75L86.29 37.44L84.17 36.42L81.66 35.41L77.68 34.46L75.10 34.15L72.52 34.06L70.20 34.19L67.22 34.55L64.30 35.22L61.59 36.15L59.87 36.93L58.28 37.84L56.16 39.23L54.70 40.36L53.38 41.55L51.26 43.77L49.60 45.89L48.22 47.88L45.80 51.92L43.04 57.75L41.70 61.19L40.12 65.96L38.73 69.60L37.59 71.72L36.27 73.51L35.36 74.47L34.37 75.28L33.38 75.90L32.25 76.39L29.74 76.97L27.55 77.02L26.42 76.94L24.11 76.27L22.78 75.61L21.35 74.48L20.10 72.98L19.07 71.06L18.33 68.81L17.86 66.29L17.68 63.64L17.78 59.14L17.93 57.68L18.71 53.05L19.52 50.07L20.70 46.75L22.09 43.58L23.90 40.13L25.44 37.62L25.57 37.23L25.54 36.92L25.26 36.66L24.64 36.56L8.21 36.56L7.36 36.67L6.95 36.90L6.55 37.30L5.30 39.60L4.05 42.38L2.81 45.83L1.79 49.27L1.17 51.99L0.34 57.35L0.11 60.40L0.01 64.11L0.35 71.39L0.76 74.70L1.22 77.28L1.85 80.00L2.87 83.25L3.85 85.63L5.17 88.08L6.71 90.46L7.89 91.92L9.40 93.46L11.72 95.33L13.91 96.73L16.23 97.82L18.68 98.71L21.66 99.42L24.70 99.88L27.55 100.00L31.59 99.91L33.44 99.70L36.75 99.06L39.47 98.24L41.66 97.31L43.11 96.55L44.97 95.39L46.49 94.25L47.81 93.09L49.77 91.13L52.03 88.08L53.28 86.16L54.73 83.64L56.51 79.93L58.18 75.96L59.49 72.45L61.98 65.10L63.05 62.91L64.56 60.73L65.71 59.52L66.95 58.49L68.01 57.87L69.34 57.31L70.53 56.95L71.46 56.82L73.38 56.75L74.37 56.83L76.23 57.27L77.81 57.98L79.07 58.90L80.21 60.20L81.10 61.79L81.71 63.58L82.07 65.43L82.35 68.28L82.28 72.32L81.99 75.83L81.52 79.14L80.54 83.64L79.44 87.35L78.07 91.19L76.05 95.83L75.95 96.28L76.02 96.60L76.32 96.87L76.89 96.97L93.38 96.97L93.96 96.88L94.35 96.64L94.73 96.16L95.65 93.91L96.65 90.93L97.74 86.82L98.54 82.91L99.04 79.67L99.46 75.50L99.67 71.92L99.74 67.55L99.62 64.04L99.06 58.87L98.59 56.29L97.80 53.18L96.72 50.13zM8.25 14.69a14.68 14.68 0 1 0 29.37 0a14.68 14.68 0 1 0 -29.37 0z', DOT = [22.94, 14.69, 14.68];
document.querySelector('#logo path').setAttribute('d', MARK);

/* ---------- 1. ロゴをくぐる + 重なり ---------- */
let xCover, hole, lastQ;
const sceneTop = {
  id: 'top', still: 0, init() {
    xCover = canvas('cover'); lastQ = -1;
    const k = portrait ? W * 1.05 / 1040 : Math.max(W / 1567, H / 1045), w = 1567 * k, h = 1045 * k, x = portrait ? W / 2 - 725 * k : (W - w) / 2, y = (H - h) * (portrait ? 1 : .35);
    place($('field'), x, y, w, h); $('field').style.maskImage = $('field').style.webkitMaskImage = y > 10 ? 'linear-gradient(transparent,#000 34%)' : 'none';
    place($('team'), x, y + 330 * k, w, 715 * k);
    const m = $('wordmark').style, fs = portrait ? W * .262 : Math.min(W * .178, H * .38); m.fontSize = fs + 'px'; m.whiteSpace = portrait ? 'normal' : 'nowrap'; m.top = (portrait ? y + 345 * k + fs * .32 - fs * 1.84 : y + 350 * k + fs * .34 - fs * .92) + 'px';
    $('wordmark').querySelectorAll('span').forEach(s => { s.style.display = portrait ? 'block' : 'inline'; });
    hole = portrait ? { s: Math.min(H * .43, W * .86) / 100, x: W / 2, y: H * .1 } : { s: H * .7 / 100, x: W * .75, y: H * .17 }; hole.x -= 99.7 / 2 * hole.s;
    this.lift = portrait ? (hole.y + hole.s * 66) - (y + 470 * k) : hole.y + hole.s * 56 - (y + 460 * k); this.slide = portrait ? 0 : hole.x + hole.s * 9 - (x + 712 * k); $('hero').style.marginTop = portrait ? 0 : -$('hero').offsetHeight / 2 + 'px';
  },
  cover(q) {
    if (q === lastQ) return; lastQ = q; const x = xCover; x.clearRect(0, 0, W, H); $('cover').style.visibility = q >= 1 ? 'hidden' : 'visible'; if (q >= 1) return;
    const s1 = Math.hypot(W, H) / 2 / DOT[2] * 1.06, s = hole.s * (s1 / hole.s) ** (q ** 1.35), t = ss(0, .75, q);
    const cx = mix(hole.x + DOT[0] * hole.s, W / 2, t), cy = mix(hole.y + DOT[1] * hole.s, H / 2, t);
    x.globalCompositeOperation = 'source-over'; x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'destination-out';
    x.save(); x.translate(cx - DOT[0] * s, cy - DOT[1] * s); x.scale(s, s); x.fill(this.path ??= new Path2D(MARK)); x.restore();
  },
  draw(p) {
    const q = clamp((p - .03) / .42), r = clamp((p - .3) / .7); this.cover(q); say('hero', 1 - ss(.02, .13, p));
    $('world').style.transform = `translate3d(${this.slide * (1 - ss(.05, .7, q))}px,${this.lift * (1 - (portrait ? ss(-.05, .26, q) : ss(.1, .75, q)))}px,0)`;
    $('field').style.transform = `scale(${1.05 - r * .05})`; $('wordmark').style.transform = `translate3d(0,${(1 - ss(.1, .75, p)) * H * (portrait ? .06 : .1)}px,0)`;
    $('team').style.transformOrigin = '50% 100%'; $('team').style.transform = `scale(${1.0 + r * .06})`;
    say('stand', ss(.5, .64, p), (1 - ss(.5, .7, p)) * 40); $('shade').style.opacity = ss(.48, .64, p); this.dark = false;
  },
};

/* ---------- 2. Web画面の分解 ---------- */
const PARTS = [['見た目', '触りたくなる画面をデザインする'], ['動き', '最新のWeb技術で、画面を動かす'], ['データ', 'データベースに、ためて探せるようにする'], ['自動化', 'GASなどで、毎日の作業を減らす']];
document.querySelector('.s-code pre').innerHTML = `<b>const</b> quests = <b>await</b> load(<i>'quests'</i>);\n\nquests.<b>filter</b>(q => q.open)\n  .<b>forEach</b>(q => {\n    board.append(card(q));\n  });\n\n<b>on</b>(<i>'entry'</i>, <b>async</b> form => {\n  <b>await</b> save(form);\n  notify(<i>'guild'</i>);\n});`;
document.querySelector('.s-data').innerHTML = Array.from({ length: 32 }, (_, i) => `<span style="--w:${[40, 82, 60, 50, 70][(i * 7) % 5]}%"></span>`).join('');
$('labels').innerHTML = PARTS.map(p => `<div><dt>${p[0]}</dt><dd>${p[1]}</dd></div>`).join(''); $('lines').innerHTML = PARTS.map(() => '<g><line/><circle r="5"/></g>').join('');
const sheets = [...document.querySelectorAll('.sheet')].reverse();
const sceneDev = {
  id: 'jigyo', still: .5, init() { const w = portrait ? W * .86 : Math.min(W * .5, H * .98), h = w * .625; this.w = w; this.h = h; place($('stack'), portrait ? (W - w) / 2 : W * .94 - w, portrait ? H * .5 : (H - h) / 2 + H * .02, w, h); $('lines').setAttribute('viewBox', `0 0 ${W} ${H}`); },
  draw(p) {
    const e = this.e = ss(.12, .4, p) * (1 - ss(.72, .9, p)), out = ss(.9, 1, p), gap = (portrait ? H * .19 : H * .2), dx = portrait ? -W * .25 : -W * .27, sc = mix(1, portrait ? .56 : .6, e);
    $('stack').style.transform = `translate3d(${dx * e}px,${-out * H * .2 + (portrait ? -H * .02 * e : 0)}px,0) scale(${sc}) rotateX(${58 * e}deg) rotateZ(${-32 * e}deg)`;
    sheets.forEach((s, i) => { s.style.transform = `translateZ(${(1.5 - i) * gap / sc / Math.sin(58 * Math.PI / 180) * e + (3 - i) * .6}px)`; });
    say('devTitle', 1 - ss(.08, .18, p)); const on = ss(.38, .46, p) * (1 - ss(.68, .74, p)) * (1 - leaving), L = $('labels').children, G = $('lines').children;
    const right = on > .01 ? Math.max(...sheets.map(s => s.getBoundingClientRect().right)) - $('jigyo').getBoundingClientRect().left : 0;
    PARTS.forEach((_, i) => { L[i].style.opacity = G[i].style.opacity = on; if (on < .01) return; const b = sheets[i].getBoundingClientRect(), o = $('jigyo').firstElementChild.getBoundingClientRect(), px = b.right - o.left - b.width * .05, py = b.top - o.top + b.height * .5, lh = L[i].offsetHeight, lx = portrait ? Math.max(W - L[i].offsetWidth - 10, 0) : Math.min(right + 56, W - L[i].offsetWidth - 16), ly = clamp(py - 16, 70, H - lh - 20);
      L[i].style.transform = `translate(${lx}px,${ly}px)`; const [ln, c] = G[i].children; for (const [k, v] of [['x1', px], ['y1', py], ['x2', lx - 8], ['y2', ly + 16]]) ln.setAttribute(k, v); c.setAttribute('cx', px); c.setAttribute('cy', py); });
  },
};

/* ---------- 3. 画面を抜けて教室へ ---------- */
const sceneRoom = {
  id: 'stapro', still: 1, init() { const w = portrait ? W * .78 : Math.min(W * .6, H * .98), h = portrait ? w * 1.22 : w * .6, y = H * (portrait ? .2 : .15); place($('monitor'), (W - w) / 2, y, w, h); const b = w * .024; $('screen').style.outlineWidth = b + 'px'; $('screenText').style.fontSize = w * .105 + 'px';
    this.k = Math.max(W / w, H / h) * 1.02; this.y = H / 2 - (y + h / 2); },
  draw(p) { const q = ss(.2, .66, p), k = this.k ** q; $('monitor').style.transform = `translate3d(0,${this.y * q}px,0) scale(${k})`; $('klass').style.opacity = ss(.12, .3, p); $('klass').style.transform = `scale(${1.25 - .25 * ss(.1, 1, p)})`; $('screenText').style.opacity = 1 - ss(.1, .22, p);
    say('room', ss(.68, .8, p), (1 - ss(.68, .84, p)) * 40); $('shade2').style.opacity = ss(.62, .78, p); this.dark = q > .97; },
};

/* ---------- 4. コースの円筒 ---------- */
const block = (x, y, w, c, t) => `<path fill="${c}" d="M${x} ${y}h14l5 6h16l5-6h${w - 40}v38h${-(w - 40)}l-5 6h-16l-5-6h-14z"/><rect x="${x + 16}" y="${y + 15}" width="${t}" height="9" fill="#fff" opacity=".85"/>`;
const cube = (i, j, z, t, l, r) => { const x = 150 + (i - j) * 30, y = 215 + (i + j) * 15 - z * 32; return `<path fill="${t}" d="M${x} ${y}l30-15 30 15-30 15z"/><path fill="${l}" d="M${x} ${y}l30 15v32l-30-15z"/><path fill="${r}" d="M${x + 60} ${y}l-30 15v32l30-15z"/>`; };
const HGT = [[2, 1, 0, 0], [1, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 3]];
const art = (bg, body) => `<svg viewBox="0 0 360 480" preserveAspectRatio="xMidYMid slice"><rect width="360" height="480" fill="${bg}"/>${body}</svg>`;
const code = (a, y) => a.map((r, i) => r.map((s, j) => s ? `<rect x="${s[0]}" y="${y + i * 30}" width="${s[1]}" height="11" fill="${s[2]}"/>` : '').join('')).join('');
const COURSES = [
  ['Scratch', 'ブロックを組み合わせて、自分だけのゲームやアニメを作ります。小学生・中学生向け。', art('#ffd23e', block(60, 90, 190, '#111', 70) + block(60, 128, 230, '#2f7fc1', 110) + block(60, 166, 210, '#2f7fc1', 90) + `<path fill="#ff5320" d="M60 204h14l5 6h16l5-6h200v38H114l-5 6H93l-5-6h-6v84h16l5 6h16l5-6h182v32H60z"/><rect x="78" y="219" width="120" height="9" fill="#fff" opacity=".85"/>` + block(82, 242, 170, '#2f7fc1', 70) + block(82, 280, 200, '#2f7fc1', 96) + '<circle cx="272" cy="408" r="34" fill="#111"/><path fill="#ffd23e" d="M262 390l28 18-28 18z"/>')],
  ['Minecraft', 'コマンドを使って、大好きな世界の中に建物やしくみを組み立てます。小学生・中学生向け。', art('#9fd0f0', '<circle cx="290" cy="84" r="30" fill="#fff"/>' + HGT.flatMap((row, i) => row.map((h, j) => [i, j, h])).sort((a, b) => a[0] + a[1] - b[0] - b[1]).map(([i, j, h]) => Array.from({ length: h + 1 }, (_, z) => z === h ? cube(i, j, z, h > 2 ? '#fff' : '#74bb4b', h > 2 ? '#c9d3dc' : '#8a5a34', h > 2 ? '#aab7c2' : '#6d4526') : cube(i, j, z, '#999', '#8b8f94', '#6f7378')).join('')).join(''))],
  ['Python', 'ゲーム開発やAIにつながる言語を学びます。チケット制で4回分15,000円、1回60分のマンツーマンです。', art('#15181e', '<circle cx="40" cy="44" r="8" fill="#ff5320"/><circle cx="66" cy="44" r="8" fill="#ffd23e"/><circle cx="92" cy="44" r="8" fill="#74bb4b"/>' + code([[[40, 60, '#ff8a63'], [110, 90, '#fff']], [[40, 60, '#ff8a63'], [110, 120, '#fff']], [], [[40, 40, '#ff8a63'], [90, 110, '#ffd23e'], [210, 50, '#fff']], [[64, 90, '#fff'], [164, 80, '#8fc7f0']], [[64, 40, '#ff8a63'], [114, 130, '#fff']], [[88, 70, '#fff'], [168, 110, '#8fc7f0']], [[88, 130, '#fff']], [[64, 70, '#ff8a63'], [144, 60, '#fff']]], 92) + '<path d="M40 430C90 430 100 380 140 390S200 440 240 400 290 372 320 376" fill="none" stroke="#ff5320" stroke-width="6"/><g fill="#fff"><circle cx="140" cy="390" r="8"/><circle cx="240" cy="400" r="8"/><circle cx="320" cy="376" r="8"/></g>')],
  ['HTML', 'Webページのしくみを知り、自分のページを組み立てます。開講に向けて準備中です。', art('#2f7fc1', '<rect x="40" y="70" width="280" height="350" fill="#fff"/><rect x="40" y="70" width="280" height="30" fill="#111"/><circle cx="58" cy="85" r="5" fill="#ff5320"/><circle cx="75" cy="85" r="5" fill="#ffd23e"/><rect x="60" y="120" width="240" height="110" fill="#ffd23e"/><circle cx="250" cy="156" r="16" fill="#ff5320"/><path fill="#111" d="M60 230l70-66 46 44 34-26 90 48z"/><rect x="60" y="250" width="170" height="18" fill="#111"/><g fill="#bbb"><rect x="60" y="284" width="240" height="8"/><rect x="60" y="302" width="240" height="8"/><rect x="60" y="320" width="150" height="8"/></g><rect x="60" y="352" width="104" height="38" fill="#ff5320"/><rect x="80" y="367" width="64" height="8" fill="#fff"/>')],
  ['マインクラフトカップ', '作品づくりを伴走します。テーマ決めから、制作、発表まで。', art('#fff', '<path fill="#ffd23e" d="M110 110h140v90c0 50-30 82-70 82s-70-32-70-82z"/><path fill="none" stroke="#ffd23e" stroke-width="16" d="M110 134H72c0 50 20 74 52 80M250 134h38c0 50-20 74-52 80"/><path fill="#111" d="M166 280h28v44h-28zM128 324h104v28H128z"/><g transform="translate(-6 -58) scale(1.04)">' + cube(0, 0, 0, '#74bb4b', '#8a5a34', '#6d4526') + '</g><path fill="#ff5320" d="M60 400h240v14H60z"/>')],
];
let front = -1;
const sceneRing = {
  id: 'course', still: 0, turn: 0, init() {
    const w = Math.min(W * .56, H * .36, 340), h = w * 4 / 3, r = w * .5 / Math.tan(Math.PI / 5) * 1.14, ring = $('ring'); this.r = r; if (!ring.children.length) COURSES.forEach(c => ring.append(el('div', c[2])));
    [...ring.children].forEach((d, i) => { place(d, -w / 2, -h / 2, w, h); d.style.transform = `rotateY(${i * 72}deg) translateZ(${r}px)`; }); front = -1;
  },
  draw(p) { const t = still ? this.turn : clamp((p - .06) / .88) * 4, a = Math.floor(t), f = t - a, s = a + ss(.22, .78, f); $('ring').style.transform = `translateZ(${-this.r}px) rotateX(-7deg) rotateY(${-s * 72}deg)`;
    [...$('ring').children].forEach((d, i) => { const c = Math.cos((i - s) * 1.2566); d.style.filter = `brightness(${clamp(.62 + .38 * c, .5, 1)})`; }); const n = Math.round(s); if (n !== front) { front = n; $('cName').textContent = COURSES[n][0]; $('cText').textContent = COURSES[n][1]; } },
  go(d) { const n = clamp(front + d, 0, 4); if (still) { this.turn = n; this.draw(0); return; } const e = $('course'); scrollTo({ top: e.offsetTop + (e.offsetHeight - H) * (.06 + .88 * n / 4), behavior: 'smooth' }); },
};
$('prev').onclick = () => sceneRing.go(-1); $('next').onclick = () => sceneRing.go(1);

/* ---------- 5. 実績の奥行き ---------- */
const chat = art('#cfe5f5', '').replace('0 0 360 480', '0 0 640 400').replace('</svg>', '<g fill="#fff"><rect x="60" y="50" width="250" height="60" rx="30"/><rect x="60" y="200" width="320" height="60" rx="30"/></g><g fill="#74bb4b"><rect x="330" y="125" width="250" height="60" rx="30"/><rect x="400" y="275" width="180" height="60" rx="30"/></g><g fill="#111" opacity=".75"><rect x="90" y="75" width="170" height="10"/><rect x="90" y="225" width="240" height="10"/><rect x="360" y="150" width="180" height="10"/><rect x="430" y="300" width="110" height="10"/></g></svg>').replace('width="360" height="480"', 'width="640" height="400"');
const graph = '<svg viewBox="0 0 640 400"><rect width="640" height="400" fill="#fff"/><g stroke="#ddd"><path d="M60 80h530M60 150h530M60 220h530M60 290h530"/></g><path fill="#cfe5f5" d="M60 340V300C150 290 190 260 260 250S400 190 450 150 550 100 590 70V340z"/><path fill="none" stroke="#ff5320" stroke-width="8" d="M60 300C150 290 190 260 260 250S400 190 450 150 550 100 590 70"/><path stroke="#111" stroke-width="4" d="M60 340h530"/><circle cx="590" cy="70" r="12" fill="#111"/></svg>';
const flow = '<svg viewBox="0 0 640 400"><rect width="640" height="400" fill="#ff5320"/><path stroke="#111" stroke-width="5" fill="none" d="M170 200h300M320 200v-90h150M320 200v90h150"/><g fill="#fff"><rect x="60" y="140" width="130" height="120"/><rect x="450" y="60" width="130" height="80"/><rect x="450" y="160" width="130" height="80"/><rect x="450" y="260" width="130" height="80"/></g><circle cx="320" cy="200" r="42" fill="#111"/><path fill="#ffd23e" d="M326 168l-28 38h18l-6 28 30-40h-20z"/><g fill="#bbb"><path d="M80 165h90v10H80zM80 190h90v10H80zM80 215h60v10H80zM470 95h90v10h-90zM470 195h90v10h-90zM470 295h90v10h-90z"/></g></svg>';
const WORKS = [
  ['ほぼいえ', '高校生の学びと交流の広場', 'https://manabihoboie.com/', '<svg viewBox="0 0 640 400"><rect width="640" height="400" fill="#ff5320"/><path fill="#fff" d="M150 330V170L320 60l170 110v160z"/><path fill="#111" d="M280 330V230h80v100z"/><g fill="#ffd23e"><path d="M190 200h56v50h-56zM394 200h56v50h-56z"/></g></svg>'], ['ほぼいえクエスト', '高校生と地域企業をつなぐ企画サイト', 'https://manabihoboie.com/hobokue/', '<img src="a/w_hobokue.jpg" alt="">'], ['郡山福祉会', '社会福祉法人の公式サイト', 'https://koriyama-fukushikai.com/', '<img src="a/w_fukushikai.jpg" alt="">'],
  ['OK オフィシャルサイト', '福島を変革する男、OKさんの公式サイト', 'https://ok-fukushima.com/', '<img src="a/w_okf.jpg" alt="">'], ['公式LINEシステム', 'メッセージで受け付けと案内をする', '', chat], ['資産形成可視化システム', '数字の動きを、見てわかる形にする', '', graph], ['業務改善システム', 'GASで、手作業を自動にする', '', flow],
];
$('tunnel').innerHTML = WORKS.map(w => { const t = w[2] ? 'a' : 'div'; return `<li><${t}${w[2] ? ` href="${w[2]}"` : ''}><div class="pic">${w[3]}</div><b>${w[0]}</b><small>${w[1]}</small></${t}></li>`; }).join('');
let xDots; const stars = Array.from({ length: 120 }, (_, i) => [Math.sin(i * 12.9898) * 43758.5 % 1, Math.sin(i * 78.233) * 43758.5 % 1, Math.abs(Math.sin(i * 39.425) * 43758.5 % 1)]);
const sceneWorks = {
  id: 'jisseki', still: 0, dark: true, init() { xDots = canvas('dots'); },
  draw(p, T) { this.dark = true; if (still) return; const G = 900, cam = -2700 + clamp(p / .86) * (G * WORKS.length + 2500);
    [...$('tunnel').children].forEach((li, i) => { const z = cam - i * G - 100, o = ss(-2700, -1000, z) * (1 - ss(160, 420, z)); li.style.opacity = o; li.style.visibility = o < .01 ? 'hidden' : 'visible'; li.style.transform = `translate(-50%,-50%) translate3d(${(i % 2 ? 1 : -1) * W * (portrait ? .13 : .22)}px,${(portrait ? (i % 2 ? .2 : -.16) : [-.03, .05, .0, -.05, .04, -.02, .04][i]) * H}px,${Math.min(z, 640)}px) rotateY(${(i % 2 ? -1 : 1) * 13}deg)`; li.style.zIndex = 20 - i; });
    say('worksTitle', 1 - ss(.05, .13, p)); $('worksTitle').style.transform = `scale(${1 + p * 7})`; say('last', ss(.9, .97, p));
    const x = xDots; x.clearRect(0, 0, W, H); for (const [a, b, c] of stars) { const z = 1 - ((c + p * 4 + T * .02) % 1), s = 1 / (z + .05), sx = W / 2 + a * W * .4 * s, sy = H / 2 + b * H * .4 * s, r = Math.min(s, 7) * .9; x.fillStyle = c > .8 ? '#ff5320' : '#fff'; x.globalAlpha = (1 - z) * .75; x.fillRect(sx, sy, r, r); } },
};

/* ---------- 6. メンバーのピント送り ---------- */
const PEOPLE = [ // 切り抜き, 姓, 名, 読み, 役, 元写真での左端と幅
  ['onuki', '小貫', '譲司', 'オヌキ ジョウジ', '代表', 416, 238], ['abe', '阿部', '雅史', 'アベ マサフミ', '', 0, 230], ['igarashi', '五十嵐', '舜太', 'イガラシ シュンタ', '', 202, 242], ['ito', '伊藤', '歩夢', 'イトウ アユム', '', 858, 267], ['koakutsu', '小圷', '来夢', 'コアクツ ライム', '', 626, 260],
];
$('row').innerHTML = PEOPLE.map(m => `<div><img src="a/b_${m[0]}.webp" alt=""><img src="a/m_${m[0]}.webp" alt="${m[1]} ${m[2]}"></div>`).join('');
let shown = -1;
const sceneMember = {
  id: 'member', still: 0, init() { const k = this.k = (portrait ? H * .6 : H * .8) / 658; shown = -1;
    [...$('row').children].forEach((d, i) => { const [, , , , , x, w] = PEOPLE[i]; place(d, 0, 0, w * k, 658 * k); d.style.top = 'auto'; d.style.bottom = '-2px'; d.style.left = W / 2 + (x - 562) * k + 'px'; const pad = 26 * k; place(d.children[0], -pad, -pad, w * k + pad * 2, 658 * k + pad * 2); place(d.children[1], 0, 0, w * k, 658 * k); }); },
  draw(p) { const t = clamp((p - .05) / .9) * 4, a = Math.min(3, Math.floor(t)), s = a + ss(.3, .7, t - a), n = Math.round(s), c = i => PEOPLE[i][5] + PEOPLE[i][6] / 2, at = mix(c(Math.floor(s)), c(Math.min(4, Math.ceil(s))), s - Math.floor(s));
    $('row').style.transform = `translate3d(${(562 - at) * this.k * (portrait ? 1 : .22)}px,0,0)`;
    [...$('row').children].forEach((d, i) => { const f = clamp(1 - Math.abs(s - i) * 1.25), e = f * f * (3 - 2 * f); d.style.transform = `scale(${mix(.93, portrait ? 1.06 : 1.09, e)})`; d.style.zIndex = Math.round(e * 10); d.children[1].style.opacity = e; d.children[0].style.opacity = 1 - e ** 3; });
    if (n !== shown) { shown = n; const m = PEOPLE[n], b = $('bigname'); b.textContent = m[1]; const fs = Math.min(W * (m[1].length > 2 ? .31 : portrait ? .46 : .34), H * .56); b.style.fontSize = fs + 'px'; b.style.top = (portrait ? H * .4 + H * .06 - fs : Math.max(48, H * .43 - fs * .62)) + 'px'; $('who').innerHTML = `<h2>${m[1]} ${m[2]}</h2><p>${m[4] ? m[4] + '　' : ''}${m[3]}</p>`; }
    const v = 1 - Math.min(1, Math.abs(s - n) * 2.4); $('bigname').style.opacity = v; $('who').style.opacity = v * (1 - leaving); },
};

/* ---------- 進行 ---------- */
const scenes = [sceneTop, sceneDev, sceneRoom, sceneRing, sceneWorks, sceneMember];
const stageHeight = () => $('ruler').offsetHeight; // iPhoneのアドレスバーで変わらない高さを基準にする
document.body.append(Object.assign(el('div'), { id: 'ruler' })); $('ruler').style.cssText = 'position:absolute;top:0;left:0;width:0;height:100vh;visibility:hidden';
const setup = () => { W = document.documentElement.clientWidth; H = stageHeight(); portrait = H > W; D = Math.min(devicePixelRatio || 1, 2, 2400 / Math.max(W, H)); for (const s of scenes) { s.el = $(s.id); s.init(); s.p = undefined; } };
const frame = now => {
  let top = null;
  for (const s of scenes) { const r = s.el.getBoundingClientRect(); if (r.bottom < 0 || r.top > H) { s.p = undefined; continue; } const goal = still ? s.still : clamp(-r.top / Math.max(1, r.height - H)); s.p = s.p === undefined || Math.abs(goal - s.p) < 2e-4 ? goal : mix(s.p, goal, .16);
    leaving = still ? 0 : clamp((H - r.bottom) / (H * .07)); s.draw(s.p, now / 1000); if (r.top <= 30 && r.bottom > 30) top = s; }
  $('head').classList.toggle('dark', !!top?.dark); $('head').classList.toggle('solid', !top); if (!still) requestAnimationFrame(frame);
};
let timer; addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(() => { if (document.documentElement.clientWidth === W && Math.abs(stageHeight() - H) < 2) return; setup(); if (still) frame(0); }, 200); });
setup(); frame(0); if (still) addEventListener('scroll', () => frame(0), { passive: true });
document.fonts?.ready.then(() => { setup(); if (still) frame(0); });
}
