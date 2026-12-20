import { partSVG, partSize } from './parts.js';
import { backdropSVG, floorSVG } from './backdrops.js';
import * as A from './audio.js';

const IDS = { zombie: ['z1', 'z2', 'z3'], vampire: ['v1', 'v2', 'v3'] };
const BOOKS = {
  zombie: { zh: '殭屍之書', en: 'The Book of the Dead', bg: 'fog', art: ['graves', 'deadtree'], monster: 'zombie', color: '#2a3a24' },
  vampire: { zh: '吸血鬼之書', en: 'The Book of Blood', bg: 'bloodmoon', art: ['castle', 'bats'], monster: 'vampire', color: '#3a0a12' },
};
const UI = {
  zh: { shelf: '← 書架', pages: '頁', read: '讀過了', cont: '讀到第 {n} 頁', pull: '拉開紙片……', end: '完', again: '從頭再讀', toc: '回到目錄', next: '下一篇', endNote: '這一篇讀完了。關燈以前，記得看看窗外。', lang: 'English', note: '每一篇大約 15 分鐘讀完。看到書頁旁邊的<b>紙拉片</b>，就拉它，最可怕的東西會從書裡彈出來。', sub: 'MIDNIGHT POP-UP BOOK · 膽小的人，請不要在晚上翻開', h1: '午夜立體書', tab: '拉', min: '約 15 分鐘' },
  en: { shelf: '← Shelf', pages: 'pages', read: 'Read', cont: 'Page {n}', pull: 'Pull the paper tab…', end: 'THE END', again: 'Read again', toc: 'Contents', next: 'Next story', endNote: 'That’s the end. Before you turn off the light, take a look out the window.', lang: '中文', note: 'Each story takes about 15 minutes. When a <b>paper tab</b> sticks out of the page, pull it, and the scariest thing jumps out of the book.', sub: 'DON’T OPEN THIS BOOK AT NIGHT IF YOU SCARE EASILY', h1: 'Midnight Pop-Up Book', tab: 'PULL', min: '~15 min' },
};

const KEY = 'midnight-popup';
const S = Object.assign({ lang: 'zh', fs: 1, sound: true, speak: false, read: {}, at: {} }, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const t = (k) => UI[S.lang][k];
const $ = (s) => document.querySelector(s);
const url = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const STORIES = {};
const ready = Promise.all(Object.values(IDS).flat().map((id) => import(`../stories/${id}.js`).then((m) => (STORIES[id] = m.default))));

// ---------- text in the chosen language ----------
const L = {
  title: (s) => (S.lang === 'en' && s.en?.title) || (S.lang === 'en' ? s.sub : s.title),
  sub: (s) => (S.lang === 'en' ? s.title : s.sub),
  blurb: (s) => (S.lang === 'en' && s.en?.blurb) || s.blurb,
  text: (p) => (S.lang === 'en' && p.en?.text) || p.text,
  after: (p) => (S.lang === 'en' && p.en?.after) || p.after,
};
const hasEn = (s) => s.en && s.pages.every((p) => p.en?.text);

// ---------- screens ----------
function show(id) {
  for (const el of document.querySelectorAll('.screen')) el.classList.toggle('on', el.id === id);
  if (id !== 'reader') { A.drone(false); A.heartbeat(false); speechSynthesis?.cancel(); }
}
document.addEventListener('click', (e) => { const g = e.target.closest('[data-go]'); if (g) show(g.dataset.go); });
document.addEventListener('pointerdown', () => { A.init(); A.setOn(S.sound); }, { once: false });

function drawShelf() {
  document.documentElement.lang = S.lang === 'en' ? 'en' : 'zh-Hant';
  document.body.classList.toggle('lang-en', S.lang === 'en');
  $('#shelf h1').textContent = t('h1');
  $('#shelf .sub').textContent = t('sub');
  $('#shelf .note').innerHTML = t('note');
  if (!$('#shelf .langbtn')) $('#shelf').insertAdjacentHTML('beforeend', '<button class="langbtn"></button>');
  $('#shelf .langbtn').textContent = t('lang');
  $('#shelf .langbtn').onclick = () => { S.lang = S.lang === 'zh' ? 'en' : 'zh'; save(); drawShelf(); };
  $('#books').innerHTML = '';
  for (const [k, b] of Object.entries(BOOKS)) {
    const el = document.createElement('button');
    el.className = 'cover';
    const [a1, a2] = b.art;
    el.innerHTML = `<div class="face" style="background:${b.color}">
      <img src="${url(backdropSVG(b.bg))}" style="inset:0;width:100%;height:100%;object-fit:cover;opacity:.9">
      <img src="${url(partSVG(a1))}" style="left:6%;bottom:8%;width:88%">
      <img src="${url(partSVG(a2))}" style="left:${k === 'zombie' ? '-6%' : '8%'};bottom:${k === 'zombie' ? '14%' : '52%'};width:${k === 'zombie' ? 50 : 80}%">
      <div class="title">${S.lang === 'en' ? '' : b.zh}</div><div class="en">${S.lang === 'en' ? b.en.toUpperCase() : b.en}</div></div>
      <img class="monster" src="${url(partSVG(b.monster))}">`;
    if (S.lang === 'en') el.querySelector('.title').innerHTML = `<span style="font-size:24px">${b.en}</span>`;
    el.onclick = () => { A.init(); A.sfx('open'); drawToc(k); show('toc'); };
    $('#books').appendChild(el);
  }
}

function drawToc(book) {
  const b = BOOKS[book];
  $('#toc .back').textContent = t('shelf');
  $('#tocTitle').textContent = S.lang === 'en' ? b.en : b.zh;
  $('#tocList').innerHTML = '';
  for (const id of IDS[book]) {
    const s = STORIES[id];
    const el = document.createElement('button');
    el.className = 'story';
    const at = S.at[id];
    const mark = at ? t('cont').replace('{n}', at + 1) : S.read[id] ? '✓ ' + t('read') : t('min');
    const pp = s.pages.find((p) => p.scene.layers.some((l) => l.pop)), pl = pp.scene.layers.find((l) => l.pop);
    el.innerHTML = `<div class="thumb"><img class="bgi" src="${url(backdropSVG(pp.scene.bg))}"><img class="mon" src="${url(partSVG(pl.p, { c: pl.c }))}"></div><div><h3>${L.title(s)}</h3><div class="s">${L.sub(s)} · ${s.pages.length} ${t('pages')}</div><p>${L.blurb(s)}</p></div><span class="mark">${mark}</span>`;
    el.onclick = () => openStory(id, at || 0);
    $('#tocList').appendChild(el);
  }
}

// ---------- the book ----------
const R = { story: null, i: 0, busy: false, pending: null, ended: false, layout: null };

function layout() {
  const W = innerWidth, H = innerHeight - 56;
  const narrow = W / innerHeight < 1.15;
  document.body.classList.toggle('narrow', narrow);
  let pw, ph, sh = 0;
  if (narrow) {
    sh = Math.round(innerHeight * 0.52);
    pw = Math.min(W * 0.8, sh * 0.82);
    ph = pw * 1.1;
  } else {
    pw = Math.min((W - 220) / 2, H * 0.7);
    ph = pw * 1.12;
  }
  const r = document.documentElement.style;
  r.setProperty('--pw', pw + 'px');
  r.setProperty('--ph', ph + 'px');
  r.setProperty('--sh', sh + 'px');
  r.setProperty('--fs', Math.round((narrow ? 17 : Math.max(14, pw / 27)) * [0.88, 1, 1.14][S.fs]) + 'px');
  R.layout = { pw, ph, narrow };
}
addEventListener('resize', () => { if (!R.story) return; layout(); renderPage(true); });

const ROW = [0.6, 0.43, 0.26, 0.09]; // where each row stands, from the bottom of the page
// Marks on the (tilted) page tell where each card stands on screen and how big it is there;
// the cards themselves are drawn in the flat #cards layer, back to front.
function buildStage(page, up) {
  const { pw, ph } = R.layout;
  const stage = $('#stage'), deck = $('#cards');
  stage.innerHTML = ''; deck.innerHTML = '';
  const u = (pw - 28) / 200;
  const items = [{ back: true, x: pw / 2, y: ph * 0.8, w: pw - 36 }];
  const layers = [...page.scene.layers].sort((a, b) => (a.row ?? 1) - (b.row ?? 1));
  for (const l of layers) {
    const sz = partSize(l.p);
    if (!sz) { console.warn('no part', l.p); continue; }
    const row = Math.max(0, Math.min(3, l.row ?? 1));
    items.push({ l, sz, x: 14 + (l.x ?? 0.5) * (pw - 28), y: ROW[row] * ph });
  }
  for (const it of items) {
    const m = document.createElement('div');
    m.className = 'mark';
    Object.assign(m.style, { left: it.x + 'px', bottom: it.y + 'px' });
    stage.appendChild(m);
    it.mark = m;
    // the page edges at the same depth, to keep the card on its page
    for (const [k, x] of [['ml', 8], ['mr', pw - 8]]) { const e = document.createElement('div'); e.className = 'mark'; Object.assign(e.style, { left: x + 'px', bottom: it.y + 'px' }); stage.appendChild(e); it[k] = e; }
  }
  const base = $('#stageWrap').getBoundingClientRect();
  const cards = [];
  R.pending = null;
  for (const it of items) {
    const r = it.mark.getBoundingClientRect(), k = r.width / 100;
    let cx = r.left + r.width / 2 - base.left; const cy = r.top - base.top;
    const c = document.createElement('div');
    let w, h;
    if (it.back) {
      w = it.w * k; h = w * 0.5;
      c.className = 'card back';
      c.innerHTML = `<img src="${url(backdropSVG(page.scene.bg))}" style="height:100%">`;
    } else {
      const { l, sz } = it, sc = (l.s || 1) * k * u;
      w = sz.w * sc; h = (sz.h + sz.float) * sc;
      c.className = 'card' + (l.pop ? ' pop' : '') + (sz.flat ? ' flat' : '');
      c.innerHTML = `<img src="${url(partSVG(l.p, { c: l.c }))}" style="height:${(sz.h / (sz.h + sz.float)) * 100}%;${l.flip ? 'transform:scaleX(-1)' : ''}">` + (sz.float ? `<div class="strut" style="height:${(sz.float / (sz.h + sz.float)) * 100 + 3}%"></div>` : '') + (sz.flat ? '' : '<div class="foot"></div>');
      if (l.pop) {
        R.pending = c;
        const f = document.createElement('div');
        f.className = 'flapflat';
        Object.assign(f.style, { left: it.x + 'px', bottom: it.y + 'px', width: Math.min(sz.w * u * 0.8, pw * 0.3) + 'px', height: Math.min(sz.h * u * 0.45, ph * 0.16) + 'px' });
        f.textContent = '？';
        stage.appendChild(f);
      }
    }
    const lo = it.ml.getBoundingClientRect(), hi = it.mr.getBoundingClientRect();
    const left = lo.left + 50 - base.left, right = hi.left + 50 - base.left;
    if (w > right - left) { const f = (right - left) / w; w *= f; h *= f; }
    cx = Math.max(left + w / 2, Math.min(right - w / 2, cx));
    Object.assign(c.style, { left: cx - w / 2 + 'px', top: cy - h + 'px', width: w + 'px', height: h + 'px' });
    deck.appendChild(c);
    if (!c.classList.contains('pop')) cards.push(c);
  }
  if (up) for (const c of cards) c.classList.add('up');
  return cards;
}

function paragraphs(s) {
  return s.split(/\n\n+/).map((p) => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
}
function textHTML() {
  const s = R.story, p = s.pages[R.i];
  let h = '';
  if (R.i === 0) h += `<h2>${L.title(s)}</h2><div class="en">${L.sub(s)}</div>`;
  h += paragraphs(L.text(p));
  if (L.after(p)) {
    const sprung = !R.pending;
    h += `<p class="after${sprung ? '' : ' hid'}">${L.after(p).replace(/\n+/g, '<br>')}</p>`;
    if (!sprung) h += `<p class="hint">${t('pull')}</p>`;
  }
  return h;
}
function endHTML() {
  return `<p class="end">${t('end')}</p><p style="text-indent:0;text-align:center">${t('endNote')}</p><div class="endbtns"><button data-end="again">${t('again')}</button><button data-end="toc">${t('toc')}</button>${nextStory() ? `<button data-end="next">${t('next')}</button>` : ''}</div>`;
}
function nextStory() {
  const all = Object.values(IDS).flat(), k = all.indexOf(R.story.id);
  return all.find((id, j) => j > k && !S.read[id]) || all[k + 1] || null;
}
function fitText() {
  const box = R.layout.narrow ? $('#textPanel') : $('#text');
  if (R.layout.narrow) return;
  let fs = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs'));
  box.style.fontSize = '';
  const min = R.layout.pw > 600 ? 16 : 14.5;
  while (box.scrollHeight > box.clientHeight + 2 && fs > min) { fs -= 0.5; box.style.fontSize = fs + 'px'; }
}
function writeText() {
  const h = R.ended ? endHTML() : textHTML();
  $('#text').innerHTML = h;
  $('#textPanel').innerHTML = h;
  fitText();
  $('#text').scrollTop = 0; $('#textPanel').scrollTop = 0;
  const n = R.story.pages.length;
  $('#pageNo').textContent = R.ended ? t('end') : `${R.i + 1} / ${n}`;
  $('#bPrev').disabled = R.i === 0 && !R.ended;
  $('#bNext').disabled = R.ended;
  $('#tab').classList.toggle('on', !!R.pending && !R.ended);
  $('#tab .strip').textContent = t('tab');
}

function setFloor(page) {
  $('.page.right .floor').innerHTML = `<img src="${url(floorSVG(page.scene.bg))}">` + (page.fx === 'blood' ? bloodDrips() : '');
}
function bloodDrips() {
  let d = 'M0 0H200V6';
  for (let x = 200; x > 0; x -= 8) d += `L${x - 2} 6Q${x - 4} ${10 + ((x * 37) % 30)} ${x - 6} 6`;
  return `<svg class="blood" viewBox="0 0 200 40" preserveAspectRatio="none"><path d="${d}V0Z" fill="#7a0a10"/></svg>`;
}

async function renderPage(instant = false) {
  const page = R.story.pages[R.i];
  R.pending = null;
  setFloor(page);
  const cards = buildStage(page, instant);
  writeText();
  fx(page, 'enter');
  speak(L.text(page));
  if (!instant) {
    await wait(60);
    A.sfx('fold');
    cards.forEach((c, k) => setTimeout(() => c.classList.add('up'), k * 70));
  }
  if (R.pending) setTimeout(() => $('#tab').classList.add('wiggle'), 2500);
}

function fx(page, when) {
  const book = $('#stageWrap');
  if (when === 'enter') {
    book.classList.toggle('dim', page.fx === 'dark');
    A.heartbeat(page.fx === 'heartbeat' && !!R.pending);
    if (page.fx === 'lightning') setTimeout(() => { flash(); A.sfx('thunder'); }, 700);
    if (page.fx === 'whisper') setTimeout(() => A.sfx('whisper'), 900);
  } else if (when === 'pop') {
    A.heartbeat(false);
    if (page.fx === 'dark') { book.classList.add('blackout'); setTimeout(() => book.classList.remove('blackout'), 220); }
    if (page.fx === 'lightning') { flash(); A.sfx('thunder'); }
    if (page.fx === 'shake' || page.fx === 'heartbeat' || !page.fx) { book.classList.remove('shake'); void book.offsetWidth; book.classList.add('shake'); }
    if (page.fx === 'blood') flash(true);
  }
}
function flash(red = false) {
  const f = $('#flash');
  f.classList.toggle('red', red);
  f.classList.remove('go'); void f.offsetWidth; f.classList.add('go');
}

function spring() {
  const c = R.pending;
  if (!c) return;
  R.pending = null;
  $('#tab').classList.remove('on', 'wiggle');
  A.sfx('pop');
  c.classList.add('sprung');
  document.querySelector('#stage .flapflat')?.classList.add('gone');
  setTimeout(() => c.classList.add('settle'), 420);
  fx(R.story.pages[R.i], 'pop');
  for (const el of document.querySelectorAll('.after')) el.classList.remove('hid');
  for (const el of document.querySelectorAll('.hint')) el.remove();
  for (const b of [$('#text'), $('#textPanel')]) b.scrollTo({ top: b.scrollHeight, behavior: 'smooth' });
  speak(L.after(R.story.pages[R.i]));
}

async function turn(dir) {
  if (R.busy) return;
  const s = R.story;
  if (dir > 0 && R.pending) return spring();
  if (dir > 0 && R.ended) return;
  if (dir < 0 && R.i === 0 && !R.ended) return;
  R.busy = true;
  speechSynthesis?.cancel();
  A.heartbeat(false);
  // fold the scene down
  const cards = [...document.querySelectorAll('#cards .card')].reverse();
  cards.forEach((c, k) => setTimeout(() => { c.classList.add('fold'); c.classList.remove('up', 'sprung', 'settle'); }, k * 25));
  await wait(260 + cards.length * 25);
  A.sfx('turn');
  const leaf = $('#leaf');
  leaf.querySelector('.front').innerHTML = $('.page.right .paper').innerHTML;
  leaf.classList.add('on');
  const fwd = dir > 0;
  if (R.layout.narrow) {
    leaf.animate([{ transform: 'translateZ(2px) rotateY(0deg)', opacity: 1 }, { transform: 'translateZ(2px) rotateY(-90deg)', opacity: 1 }], { duration: 380, easing: 'ease-in' });
    await wait(370);
  } else {
    leaf.animate(fwd ? [{ transform: 'translateZ(2px) rotateY(0deg)' }, { transform: 'translateZ(2px) rotateY(-180deg)' }] : [{ transform: 'translateZ(2px) rotateY(-180deg)' }, { transform: 'translateZ(2px) rotateY(0deg)' }], { duration: 650, easing: 'cubic-bezier(.4,.1,.3,1)' });
    await wait(320);
    $('#stage').innerHTML = ''; $('#cards').innerHTML = '';
    await wait(320);
  }
  leaf.classList.remove('on');
  if (R.ended) R.ended = false;
  else if (fwd && R.i === s.pages.length - 1) { R.ended = true; S.read[s.id] = true; delete S.at[s.id]; save(); A.sfx('end'); }
  else R.i += dir;
  if (!R.ended) { S.at[s.id] = R.i; save(); }
  if (R.ended) { writeText(); $('#stageWrap').classList.remove('dim'); bindEnd(); }
  else await renderPage();
  R.busy = false;
}
function bindEnd() {
  for (const b of document.querySelectorAll('[data-end]')) b.onclick = () => {
    const k = b.dataset.end;
    if (k === 'again') openStory(R.story.id, 0);
    else if (k === 'next') openStory(nextStory(), 0);
    else { drawToc(R.story.book); show('toc'); }
  };
}

function openStory(id, at = 0) {
  const s = STORIES[id];
  R.story = s; R.i = Math.min(at, s.pages.length - 1); R.ended = false; R.busy = false;
  show('reader');
  layout();
  A.init();
  A.drone(true, s.book);
  $('#stage').innerHTML = ''; $('#cards').innerHTML = '';
  setTimeout(() => renderPage(), 250);
}

// ---------- controls ----------
$('#bNext').onclick = () => turn(1);
$('#bPrev').onclick = () => turn(-1);
$('#bClose').onclick = () => { drawToc(R.story.book); show('toc'); };
$('#bSound').onclick = () => { S.sound = !S.sound; save(); A.init(); A.setOn(S.sound); syncBtns(); };
$('#bRead').onclick = () => { S.speak = !S.speak; save(); syncBtns(); if (!S.speak) speechSynthesis?.cancel(); else if (R.story && !R.ended) speak(L.text(R.story.pages[R.i])); };
$('#bSize').onclick = () => { S.fs = (S.fs + 1) % 3; save(); layout(); writeText(); };
function syncBtns() {
  $('#bSound').textContent = S.sound ? '🔊' : '🔈';
  $('#bSound').classList.toggle('off', !S.sound);
  $('#bRead').classList.toggle('off', !S.speak);
  if (!('speechSynthesis' in window)) $('#bRead').style.display = 'none';
}
addEventListener('keydown', (e) => {
  if (!$('#reader').classList.contains('on')) return;
  if (['ArrowRight', ' ', 'Enter', 'PageDown'].includes(e.key)) { e.preventDefault(); turn(1); }
  if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); turn(-1); }
  if (e.key === 'Escape') $('#bClose').click();
});
// swipe on the page to turn
let sw = null;
$('#stageWrap').addEventListener('pointerdown', (e) => { if (!e.target.closest('#tab')) sw = { x: e.clientX, y: e.clientY }; });
$('#stageWrap').addEventListener('pointerup', (e) => {
  if (!sw || e.target.closest('#tab, button')) return;
  const dx = e.clientX - sw.x; sw = null;
  if (Math.abs(dx) > 50) turn(dx < 0 ? 1 : -1);
});

// the pull tab
(function tab() {
  const right = $('.page.right');
  right.insertAdjacentHTML('beforeend', '<div id="tab"><div class="strip"></div></div>');
  const el = $('#tab'), strip = el.querySelector('.strip');
  let st = null;
  el.addEventListener('pointerdown', (e) => { e.stopPropagation(); A.init(); st = { x: e.clientX, d: 0 }; el.setPointerCapture(e.pointerId); el.classList.remove('wiggle'); A.sfx('tab'); });
  el.addEventListener('pointermove', (e) => {
    if (!st) return;
    st.d = Math.max(0, Math.min(90, e.clientX - st.x));
    strip.style.transform = `translateX(${st.d}px)`;
    if (st.d > 60) { st = null; strip.style.transform = ''; spring(); }
  });
  const up = () => { if (!st) return; const d = st.d; st = null; strip.style.transform = ''; if (d < 6) spring(); };
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', () => { st = null; strip.style.transform = ''; });
})();

// read aloud with the browser's voice
function speak(s) {
  if (!S.speak || !s || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(s.replace(/\n+/g, ' '));
  u.lang = S.lang === 'en' ? 'en-US' : 'zh-TW';
  u.rate = S.lang === 'en' ? 0.95 : 0.9;
  u.pitch = 0.85;
  const v = speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').startsWith(u.lang)) || speechSynthesis.getVoices().find((v) => v.lang.startsWith(S.lang === 'en' ? 'en' : 'zh'));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}

ready.then(() => {
  // only offer English if every story has it
  if (!Object.values(STORIES).every(hasEn) && S.lang === 'en') S.lang = 'zh';
  UI.ready = true;
  drawShelf();
  syncBtns();
  const q = new URLSearchParams(location.search);
  if (q.get('s') && STORIES[q.get('s')]) openStory(q.get('s'), +(q.get('p') || 1) - 1);
});
window.MP = { R, S, turn, spring, openStory, STORIES };
