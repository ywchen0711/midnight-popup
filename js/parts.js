// Paper cut-out parts for the pop-up scenes. Every part is drawn in stage units (the stage is 200 wide),
// with its feet on y = h. The white die-cut rim is added by the #rim filter in index.html.

const INK = '#141018', INK2 = '#251c2c', INK3 = '#352a3d';
const ZSK = '#7f9168', ZSK2 = '#5e6f4d', ROT = '#43522f';
const BLOOD = '#8e1116', RED = '#c0182a';
const EYE = '#f6f2c4', PALE = '#dcd8d0', PALE2 = '#b9b4ae';
const WOOD = '#4d3526', WOOD2 = '#36241a', STONE = '#6e6976', STONE2 = '#4b4654';
const WALL = '#3d3448', ROOF = '#211a29', LIT = '#f2c25a', GRASS = '#26331f';

const P = {};
const def = (name, w, h, draw, opt = {}) => (P[name] = { w, h, draw, ...opt });

// ---------- helpers ----------
const rect = (x, y, w, h, f, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;
const circ = (x, y, r, f, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra}/>`;
const ell = (x, y, rx, ry, f, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const path = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const glowEyes = (x1, x2, y, r = 1.6, c = EYE) => `${circ(x1, y, r * 2.2, c, 'opacity=".25"')}${circ(x2, y, r * 2.2, c, 'opacity=".25"')}${circ(x1, y, r, c)}${circ(x2, y, r, c)}`;
const win = (x, y, w, h, lit = true) => `${rect(x, y, w, h, lit ? LIT : '#17121c')}${line(`M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`, INK, 1.2)}`;
let seed = 1;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// a person: h = height, c = clothes colour; pose: 'stand' | 'scared' | 'point' | 'run'
function person(w, h, { c = '#7a2a2a', hair = INK, skirt = false, kid = true, pose = 'stand', cane = false, coat = null, bald = false, bun = false, glasses = false } = {}) {
  const cx = w / 2, head = kid ? h * 0.13 : h * 0.105, hy = head + 1;
  const sh = hy + head * 1.05, hip = h * (kid ? 0.6 : 0.56), tw = kid ? h * 0.2 : h * 0.19;
  let s = '';
  // legs
  const run = pose === 'run';
  s += line(`M${cx - tw * 0.22} ${hip}L${cx - tw * (run ? 0.6 : 0.25)} ${h - 1}`, INK, tw * 0.3);
  s += line(`M${cx + tw * 0.22} ${hip}L${cx + tw * (run ? 0.55 : 0.25)} ${h - 1}`, INK, tw * 0.3);
  // arms
  const al = h * 0.3;
  const arms = {
    stand: [[-0.75, al * 0.95, -0.15], [0.75, al * 0.95, 0.15]],
    scared: [[-0.9, al * 0.2, -0.5], [0.9, al * 0.2, 0.5]],
    point: [[-0.75, al * 0.95, -0.15], [1.7, al * 0.15, 0.9]],
    run: [[-1.1, al * 0.6, -0.6], [1.0, al * 0.5, 0.7]],
  }[pose];
  for (const [dx, dy, ex] of arms) s += line(`M${cx + Math.sign(dx) * tw * 0.42} ${sh + 2}L${cx + dx * tw * 0.75 + ex * 4} ${sh + dy}`, coat || c, tw * 0.26);
  for (const [dx, dy, ex] of arms) s += circ(cx + dx * tw * 0.75 + ex * 4, sh + dy, tw * 0.13, INK);
  // body
  const bot = skirt ? hip + h * 0.08 : hip;
  const flare = skirt ? tw * 0.75 : tw * 0.52;
  s += path(`M${cx - tw * 0.5} ${sh}Q${cx} ${sh - 3} ${cx + tw * 0.5} ${sh}L${cx + flare} ${bot}L${cx - flare} ${bot}Z`, c);
  if (coat) s += path(`M${cx - tw * 0.55} ${sh}L${cx - tw * 0.6} ${bot + h * 0.12}L${cx - tw * 0.12} ${bot + h * 0.12}L${cx} ${sh + 4}L${cx + tw * 0.12} ${bot + h * 0.12}L${cx + tw * 0.6} ${bot + h * 0.12}L${cx + tw * 0.55} ${sh}Z`, coat);
  s += path(`M${cx - tw * 0.3} ${sh}L${cx} ${sh + 5}L${cx + tw * 0.3} ${sh}Z`, INK, 'opacity=".5"');
  // neck + head
  s += rect(cx - head * 0.28, hy + head * 0.7, head * 0.56, head * 0.6, INK);
  s += circ(cx, hy, head, INK);
  if (!bald) s += path(`M${cx - head * 1.05} ${hy + head * 0.2}Q${cx - head} ${hy - head * 1.3} ${cx + head * 0.2} ${hy - head * 1.05}Q${cx + head * 1.2} ${hy - head * 0.9} ${cx + head * 1.05} ${hy + head * 0.3}Q${cx + head * 0.5} ${hy - head * 0.5} ${cx - head * 1.05} ${hy + head * 0.2}Z`, hair);
  if (skirt && kid) s += path(`M${cx - head * 1.0} ${hy}Q${cx - head * 1.5} ${hy + head * 1.6} ${cx - head * 0.6} ${hy + head * 1.9}L${cx - head * 0.5} ${hy + head * 0.5}Z`, hair) + path(`M${cx + head * 1.0} ${hy}Q${cx + head * 1.5} ${hy + head * 1.6} ${cx + head * 0.6} ${hy + head * 1.9}L${cx + head * 0.5} ${hy + head * 0.5}Z`, hair);
  if (bun) s += circ(cx, hy - head * 1.05, head * 0.45, hair);
  if (glasses) s += line(`M${cx - head * 0.75} ${hy}h${head * 0.55}M${cx + head * 0.2} ${hy}h${head * 0.55}`, '#cfc6b0', 0.9);
  if (pose === 'scared') s += ell(cx + head * 0.25, hy + head * 0.35, head * 0.18, head * 0.26, '#e9e2d2') + circ(cx - head * 0.1, hy - head * 0.1, head * 0.12, '#e9e2d2') + circ(cx + head * 0.5, hy - head * 0.1, head * 0.12, '#e9e2d2');
  if (cane) s += line(`M${cx + tw * 1.0} ${sh + al * 0.9}L${cx + tw * 1.2} ${h - 1}`, WOOD, 1.6);
  return s;
}

// a zombie body: shambling, arms out, torn clothes
function zombieBody(w, h, { c = '#3f4a5c', skin = ZSK, big = false, kid = false, eyes = EYE } = {}) {
  const cx = w * 0.45, head = h * (kid ? 0.13 : 0.1), hy = head + 2 + (big ? 2 : 0);
  const sh = hy + head * 1.1, hip = h * 0.58, tw = big ? h * 0.36 : h * 0.22;
  let s = '';
  s += line(`M${cx - tw * 0.2} ${hip}L${cx - tw * 0.4} ${h - 1}`, INK2, tw * 0.3);
  s += line(`M${cx + tw * 0.2} ${hip}L${cx + tw * 0.1} ${h * 0.82}L${cx + tw * 0.45} ${h - 1}`, INK2, tw * 0.3);
  s += path(`M${cx - tw * 0.5} ${h - 2}h${tw * 0.35}l1 2h-${tw * 0.42}Z`, INK);
  // back arm
  s += line(`M${cx - tw * 0.3} ${sh + 3}L${cx + tw * 0.9} ${sh + 4}L${cx + tw * 1.45} ${sh + 7}`, skin, tw * 0.22);
  // torso (torn)
  const bw = big ? tw * 0.7 : tw * 0.5;
  s += path(`M${cx - bw} ${sh}Q${cx} ${sh - 3} ${cx + bw} ${sh}L${cx + bw * 1.1} ${hip + 4}l-3 -3l-3 5l-3 -4l-3 4l-3 -3l-3 4l-3 -3L${cx - bw * 1.05} ${hip + 3}Z`, c);
  if (big) s += ell(cx + 2, hip - 6, bw * 0.8, h * 0.13, skin) + path(`M${cx - 4} ${hip - 10}q4 4 9 0`, 'none', `stroke="${ROT}" stroke-width="1.2"`);
  s += path(`M${cx - bw * 0.4} ${sh + 6}l5 4l-3 3l5 2`, 'none', `stroke="${skin}" stroke-width="2"`);
  s += circ(cx + bw * 0.3, sh + 12, 2.2, BLOOD);
  // front arm, stretched out
  s += line(`M${cx + tw * 0.2} ${sh + 3}L${cx + tw * 1.1} ${sh + 1}L${cx + tw * 1.6} ${sh + 2}`, skin, tw * 0.24);
  s += path(`M${cx + tw * 1.55} ${sh - 1}l5 -1m-5 3l6 1m-6 2l5 3`, 'none', `stroke="${skin}" stroke-width="1.6" stroke-linecap="round"`);
  // head tilted
  s += `<g transform="rotate(14 ${cx} ${hy})">${circ(cx, hy, head, skin)}${path(`M${cx - head} ${hy - head * 0.2}Q${cx - head * 0.5} ${hy - head * 1.4} ${cx + head * 0.4} ${hy - head * 0.95}l-2 3l-2 -2l-2 3Z`, INK2)}`;
  s += circ(cx - head * 0.35, hy - head * 0.05, head * 0.28, INK) + circ(cx + head * 0.4, hy - head * 0.05, head * 0.28, INK);
  s += glowEyes(cx - head * 0.35, cx + head * 0.4, hy - head * 0.05, head * 0.13, eyes);
  s += path(`M${cx - head * 0.45} ${hy + head * 0.45}h${head * 0.9}l-${head * 0.2} ${head * 0.35}h-${head * 0.5}Z`, INK) + line(`M${cx - head * 0.25} ${hy + head * 0.45}v${head * 0.25}M${cx + head * 0.05} ${hy + head * 0.45}v${head * 0.3}M${cx + head * 0.3} ${hy + head * 0.45}v${head * 0.22}`, '#d8d1b8', 0.8);
  s += path(`M${cx + head * 0.5} ${hy + head * 0.2}q2 4 0 8`, 'none', `stroke="${BLOOD}" stroke-width="1.2"`);
  s += `</g>`;
  return s;
}

// a vampire: tall, cape with red lining, pale face, red eyes
function vampBody(w, h, { woman = false, kid = false } = {}) {
  const cx = w / 2, head = h * (kid ? 0.13 : 0.085), hy = head + 2;
  const sh = hy + head * 1.2;
  let s = '';
  if (!kid) {
    // cape spread like wings
    s += path(`M${cx} ${sh - 4}L${2} ${sh + h * 0.12}Q${6} ${h * 0.6} ${1} ${h - 1}L${w * 0.2} ${h * 0.88}L${w * 0.3} ${h - 1}L${cx} ${h * 0.86}L${w * 0.7} ${h - 1}L${w * 0.8} ${h * 0.88}L${w - 1} ${h - 1}Q${w - 6} ${h * 0.6} ${w - 2} ${sh + h * 0.12}Z`, INK);
    s += path(`M${cx} ${sh}L${10} ${sh + h * 0.14}Q${13} ${h * 0.6} ${9} ${h * 0.92}L${w * 0.22} ${h * 0.84}L${cx} ${h * 0.9}L${w * 0.78} ${h * 0.84}L${w - 9} ${h * 0.92}Q${w - 13} ${h * 0.6} ${w - 10} ${sh + h * 0.14}Z`, woman ? '#5a0f1e' : BLOOD);
    // body
    if (woman) s += path(`M${cx - 8} ${sh}L${cx + 8} ${sh}L${cx + 16} ${h - 1}L${cx - 16} ${h - 1}Z`, '#1b1320') + path(`M${cx - 6} ${sh + 2}L${cx + 6} ${sh + 2}L${cx} ${sh + 14}Z`, PALE2);
    else s += path(`M${cx - 9} ${sh}L${cx + 9} ${sh}L${cx + 8} ${h - 1}L${cx - 8} ${h - 1}Z`, INK2) + path(`M${cx - 4} ${sh}L${cx + 4} ${sh}L${cx} ${sh + 16}Z`, '#ece6da') + path(`M${cx - 2} ${sh + 3}l2 2l2 -2l-2 6Z`, RED);
    // high collar
    s += path(`M${cx - 15} ${sh - 2}L${cx - 6} ${hy}L${cx - 7} ${sh + 4}Z`, INK) + path(`M${cx + 15} ${sh - 2}L${cx + 6} ${hy}L${cx + 7} ${sh + 4}Z`, INK);
    // claw hands
    for (const k of [-1, 1]) s += path(`M${cx + k * 13} ${sh + h * 0.24}l${k * 4} 6m${-k * 2} -6l${k * 2} 8m${-k * 4} -8l${k * 0} 8`, 'none', `stroke="${PALE}" stroke-width="1.6" stroke-linecap="round"`);
  } else {
    s += path(`M${cx - 7} ${sh}L${cx + 7} ${sh}L${cx + 11} ${h * 0.78}L${cx - 11} ${h * 0.78}Z`, '#d9d4ca');
    s += line(`M${cx - 4} ${h * 0.78}V${h - 1}M${cx + 4} ${h * 0.78}V${h - 1}`, PALE, 3.2);
    s += line(`M${cx - 6} ${sh + 2}L${cx - 10} ${h * 0.55}M${cx + 6} ${sh + 2}L${cx + 10} ${h * 0.55}`, PALE, 3);
  }
  // head
  s += circ(cx, hy, head, PALE);
  if (woman || kid) s += path(`M${cx - head * 1.1} ${hy + head * 0.3}Q${cx - head * 1.2} ${hy - head * 1.4} ${cx} ${hy - head * 1.1}Q${cx + head * 1.2} ${hy - head * 1.4} ${cx + head * 1.1} ${hy + head * 0.3}L${cx + head * 1.3} ${hy + head * (kid ? 1.3 : 3.6)}L${cx + head * 0.7} ${hy + head * (kid ? 1 : 3.2)}L${cx + head * 0.75} ${hy - head * 0.2}Q${cx} ${hy - head * 0.75} ${cx - head * 0.75} ${hy - head * 0.2}L${cx - head * 0.7} ${hy + head * (kid ? 1 : 3.2)}L${cx - head * 1.3} ${hy + head * (kid ? 1.3 : 3.6)}Z`, INK);
  else s += path(`M${cx - head * 1.05} ${hy}Q${cx - head} ${hy - head * 1.25} ${cx} ${hy - head * 1.1}Q${cx + head} ${hy - head * 1.25} ${cx + head * 1.05} ${hy}L${cx + head * 0.7} ${hy - head * 0.45}L${cx} ${hy - head * 0.1}L${cx - head * 0.7} ${hy - head * 0.45}Z`, INK);
  s += path(`M${cx - head * 0.6} ${hy - head * 0.2}l${head * 0.45} ${head * 0.15}l-${head * 0.45} ${head * 0.12}Z`, INK) + path(`M${cx + head * 0.6} ${hy - head * 0.2}l-${head * 0.45} ${head * 0.15}l${head * 0.45} ${head * 0.12}Z`, INK);
  s += glowEyes(cx - head * 0.33, cx + head * 0.33, hy + head * 0.02, head * 0.12, '#ff2a2a');
  s += path(`M${cx - head * 0.4} ${hy + head * 0.5}Q${cx} ${hy + head * 0.75} ${cx + head * 0.4} ${hy + head * 0.5}Q${cx} ${hy + head * 0.95} ${cx - head * 0.4} ${hy + head * 0.5}Z`, '#5a0a10');
  s += path(`M${cx - head * 0.25} ${hy + head * 0.55}l${head * 0.07} ${head * 0.35}l${head * 0.07} -${head * 0.3}ZM${cx + head * 0.25} ${hy + head * 0.55}l-${head * 0.07} ${head * 0.35}l-${head * 0.07} -${head * 0.3}Z`, '#fff');
  return s;
}

function treeBranch(x, y, len, ang, wid, depth, out) {
  const x2 = x + Math.cos(ang) * len, y2 = y - Math.sin(ang) * len;
  out.push(line(`M${x.toFixed(1)} ${y.toFixed(1)}Q${((x + x2) / 2 + (rnd() - 0.5) * len * 0.3).toFixed(1)} ${((y + y2) / 2).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, INK, wid.toFixed(2)));
  if (depth <= 0) return;
  const n = depth > 2 ? 2 : 2 + (rnd() < 0.5 ? 1 : 0);
  for (let i = 0; i < n; i++) treeBranch(x2, y2, len * (0.6 + rnd() * 0.2), ang + (i - (n - 1) / 2) * (0.5 + rnd() * 0.3) + (rnd() - 0.5) * 0.3, wid * 0.62, depth - 1, out);
}

// ---------- scenery ----------
def('deadtree', 80, 130, (w, h) => {
  seed = 7; const out = [];
  out.push(path(`M${w / 2 - 7} ${h}Q${w / 2 - 3} ${h * 0.6} ${w / 2 - 2} ${h * 0.45}L${w / 2 + 3} ${h * 0.45}Q${w / 2 + 4} ${h * 0.6} ${w / 2 + 8} ${h}Z`, INK));
  out.push(path(`M${w / 2 - 12} ${h}q5 -6 6 -12M${w / 2 + 13} ${h}q-5 -6 -6 -12`, 'none', `stroke="${INK}" stroke-width="3"`));
  treeBranch(w / 2, h * 0.47, h * 0.22, Math.PI / 2 + 0.25, 4.5, 4, out);
  treeBranch(w / 2, h * 0.5, h * 0.2, Math.PI / 2 - 0.6, 3.5, 3, out);
  treeBranch(w / 2, h * 0.62, h * 0.16, Math.PI - 0.5, 2.5, 3, out);
  out.push(ell(w / 2 + 1, h * 0.7, 2.5, 3.5, '#000'));
  out.push(line(`M${w * 0.78} ${h * 0.3}v14`, '#c8bfa8', 0.6) + path(`M${w * 0.78 - 4} ${h * 0.3 + 14}h8l-2 6h-4Z`, INK3));
  return out.join('');
});
def('pinetrees', 110, 120, (w, h) => {
  let s = '';
  for (const [x, hh, col] of [[22, 0.85, '#1b2a22'], [86, 0.78, '#1b2a22'], [55, 1, '#132019']]) {
    const top = h * (1 - hh);
    s += rect(x - 2, h - 10, 4, 10, WOOD2);
    for (let i = 0; i < 4; i++) {
      const y = top + (h - top - 10) * (i / 4), ww = 8 + i * 7;
      s += path(`M${x} ${y}L${x + ww} ${y + (h - top) * 0.32}L${x - ww} ${y + (h - top) * 0.32}Z`, col);
    }
  }
  return s;
});
def('bushes', 90, 35, (w, h) => [[16, 22, 16], [40, 18, 20], [66, 22, 17], [80, 26, 11]].map(([x, y, r]) => circ(x, y + 5, r, GRASS)).join('') + rect(0, h - 8, w, 8, GRASS) + circ(36, 18, 1.4, EYE) + circ(41, 18, 1.4, EYE), { clip: true });
def('cornfield', 180, 70, (w, h) => {
  seed = 3; let s = '';
  for (let i = 0; i < 26; i++) {
    const x = 4 + i * 6.8 + rnd() * 3, top = 6 + rnd() * 14;
    s += line(`M${x} ${h}L${x + (rnd() - 0.5) * 4} ${top}`, '#4d5a2a', 2.2);
    s += path(`M${x} ${top + 10}q8 -4 12 2q-7 0 -12 4Z`, '#5c6a30') + path(`M${x} ${top + 22}q-8 -4 -12 3q7 -1 12 3Z`, '#4a5626');
    if (i % 3 === 0) s += path(`M${x - 1.5} ${top + 14}h3v9h-3Z`, '#b59a3c');
  }
  s += path(`M0 ${h - 18}Q${w / 2} ${h - 30} ${w} ${h - 18}V${h}H0Z`, '#33401d');
  return s;
});
def('rocks', 70, 30, (w, h) => path(`M2 ${h}L8 12L22 6L32 14L44 4L60 10L68 ${h}Z`, STONE2) + path(`M22 6L26 ${h}M44 4L40 ${h}`, 'none', `stroke="${INK3}" stroke-width="1"`));
def('grave', 26, 34, (w, h) => path(`M2 ${h}V12Q2 2 13 2Q24 2 24 12V${h}Z`, STONE) + line(`M8 12h10M13 8v12`, STONE2, 1.6) + path(`M2 ${h}l2 -8l3 4l2 -6`, 'none', `stroke="${GRASS}" stroke-width="1.5"`) + rect(0, h - 3, w, 3, GRASS));
def('graves', 150, 40, (w, h) => {
  let s = rect(0, h - 5, w, 5, GRASS);
  const g = [[10, 20, 26, 0], [40, 18, 32, -6], [70, 22, 24, 4], [98, 16, 34, 0], [124, 20, 28, 8]];
  for (const [x, ww, hh, r] of g) s += `<g transform="rotate(${r} ${x + ww / 2} ${h})">${path(`M${x} ${h}V${h - hh + 8}Q${x} ${h - hh} ${x + ww / 2} ${h - hh}Q${x + ww} ${h - hh} ${x + ww} ${h - hh + 8}V${h}Z`, r ? STONE2 : STONE)}${line(`M${x + 5} ${h - hh + 10}h${ww - 10}M${x + 5} ${h - hh + 15}h${ww - 12}`, INK3, 1)}</g>`;
  s += path(`M95 ${h - 5}q4 -6 10 -2q4 -5 9 0`, '#3a2a22', 'opacity=".8"');
  return s;
});
def('cross', 24, 44, (w, h) => rect(9, 2, 6, h - 2, STONE) + rect(2, 10, 20, 6, STONE) + rect(0, h - 3, w, 3, GRASS) + line('M14 20l-2 6', STONE2, 1));
def('mausoleum', 70, 80, (w, h) => path(`M4 ${h}V30H66V${h}Z`, STONE) + path(`M0 32L35 6L70 32Z`, STONE2) + rect(8, 30, 6, h - 30, '#827d88') + rect(56, 30, 6, h - 30, '#827d88') + path(`M24 ${h}V52Q35 42 46 52V${h}Z`, '#0b080e') + path(`M38 ${h}V54Q42 52 46 54V${h}Z`, '#2b2430') + circ(35, 20, 4, '#0b080e') + glowEyes(30, 37, 62, 0.9));
def('irongate', 110, 80, (w, h) => {
  let s = rect(0, 12, 14, h - 12, STONE) + rect(w - 14, 12, 14, h - 12, STONE) + rect(-1, 8, 16, 6, STONE2) + rect(w - 15, 8, 16, 6, STONE2);
  for (let x = 18; x < w - 16; x += 6) s += line(`M${x} ${h}V${24 + Math.abs(x - w / 2) * 0.2}`, INK, 1.6) + path(`M${x - 2} ${24 + Math.abs(x - w / 2) * 0.2}l2 -5l2 5Z`, INK);
  s += line(`M16 ${h - 14}H${w - 16}M16 ${40}H${w - 16}`, INK, 2) + path(`M${w / 2 - 8} ${h - 24}a8 8 0 1 1 16 0`, 'none', `stroke="${INK}" stroke-width="1.5"`);
  return s;
});
def('fence', 150, 35, (w, h) => {
  seed = 5; let s = line(`M0 14H${w}M0 26H${w}`, WOOD2, 3);
  for (let x = 4; x < w; x += 12) { const t = rnd() * 6, r = (rnd() - 0.5) * 8; s += `<g transform="rotate(${r} ${x} ${h})">${path(`M${x - 4} ${h}V${6 + t}L${x} ${2 + t}L${x + 4} ${6 + t}V${h}Z`, WOOD)}</g>`; }
  return s;
});
def('house', 110, 110, (w, h) => {
  let s = path(`M10 ${h}V44H100V${h}Z`, WALL);
  s += path(`M2 48L55 8L108 48Z`, ROOF) + path(`M70 22V6h9v22Z`, ROOF);
  s += path(`M40 46L55 30L70 46Z`, '#2c2436') + circ(55, 40, 4, LIT, 'opacity=".9"');
  s += win(18, 56, 14, 18, false) + win(78, 56, 14, 18, true) + win(18, 84, 14, 18, false);
  s += path(`M48 ${h}V84h16V${h}Z`, '#120e16') + path(`M54 84h10V${h}h-4Z`, WOOD2);
  s += rect(76, 82, 18, 3, INK) + path(`M80 60h6v12h-6Z`, INK, 'opacity=".9"') + circ(83, 58, 2.6, INK);
  s += line(`M10 50l8 6M100 70l-6 4`, INK3, 1);
  return s;
});
def('cabin', 90, 70, (w, h) => {
  let s = rect(8, 28, 74, h - 28, WOOD);
  for (let y = 32; y < h; y += 7) s += line(`M8 ${y}H82`, WOOD2, 1.2);
  s += path(`M0 32L45 4L90 32Z`, ROOF) + rect(62, 6, 8, 16, STONE2);
  s += win(16, 38, 14, 14, true) + path(`M50 ${h}V40h16V${h}Z`, '#140f14');
  return s;
});
def('castle', 160, 150, (w, h) => {
  let s = '';
  const tower = (x, ww, top, roof = true) => {
    let t = rect(x, top, ww, h - top, STONE2);
    if (roof) t += path(`M${x - 4} ${top + 2}L${x + ww / 2} ${top - ww * 1.2}L${x + ww + 4} ${top + 2}Z`, ROOF);
    else for (let i = 0; i < ww; i += 6) t += rect(x + i, top - 5, 4, 5, STONE2);
    return t;
  };
  s += rect(26, 70, 108, h - 70, STONE);
  for (let i = 26; i < 134; i += 9) s += rect(i, 64, 6, 6, STONE);
  s += tower(4, 26, 50) + tower(130, 26, 50) + tower(62, 36, 28, true);
  s += path(`M66 ${h}V118Q80 100 94 118V${h}Z`, '#0b080e');
  for (let y = 120; y < h; y += 6) s += line(`M68 ${y}H92`, INK3, 1);
  s += win(74, 46, 12, 18, true) + win(10, 70, 8, 12, false) + win(140, 70, 8, 12, true) + win(40, 86, 8, 14, false) + win(110, 86, 8, 14, false);
  s += path(`M80 46h4v6h-4Z`, INK);
  s += path(`M${w / 2} ${-6 + 28 - 36 * 1.2 + 6}v-8l10 3l-10 3`, BLOOD);
  return s;
});
def('church', 100, 130, (w, h) => {
  let s = rect(10, 60, 80, h - 60, STONE) + path(`M4 62L50 26L96 62Z`, ROOF);
  s += rect(36, 20, 28, 46, STONE2) + path(`M32 22L50 -10L68 22Z`, ROOF) + rect(48, -20, 4, 14, INK) + rect(43, -16, 14, 4, INK);
  s += path(`M40 46Q50 34 60 46V60H40Z`, '#0e0a12') + circ(50, 50, 4, '#6b5a2a');
  s += path(`M24 80Q30 70 36 80V104H24Z`, LIT, 'opacity=".75"') + path(`M64 80Q70 70 76 80V104H64Z`, '#1a1420');
  s += path(`M42 ${h}V98Q50 88 58 98V${h}Z`, '#0e0a12');
  return s;
}, { top: 24 });
def('temple', 100, 80, (w, h) => {
  let s = rect(12, 36, 76, h - 36, '#7a2a20') + rect(8, h - 6, 84, 6, STONE2);
  s += path(`M-2 38Q10 34 14 22H86Q90 34 102 38Q50 30 -2 38Z`, '#3c5a46') + path(`M10 24Q20 12 30 18H70Q80 12 90 24Z`, '#2f4838');
  s += path(`M0 24q-4 -10 6 -10l2 6Z`, '#c9a23a') + path(`M100 24q4 -10 -6 -10l-2 6Z`, '#c9a23a') + circ(50, 14, 4, '#c9a23a');
  s += rect(36, 46, 28, h - 52, '#1a0e0c') + rect(18, 46, 12, 18, '#a0302a') + rect(70, 46, 12, 18, '#a0302a');
  s += ell(24, 42, 4, 5, '#d8402a') + ell(76, 42, 4, 5, '#d8402a') + ell(24, 42, 2, 3, LIT) + ell(76, 42, 2, 3, LIT);
  s += circ(50, 60, 5, LIT, 'opacity=".6"');
  return s;
});
def('school', 150, 90, (w, h) => {
  let s = rect(0, 26, w, h - 26, '#8a7f72') + rect(0, 22, w, 6, '#5d564e') + rect(58, 4, 34, 24, '#8a7f72') + circ(75, 15, 7, '#ece4cf') + line('M75 15v-5M75 15l4 2', INK, 1.2);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) if (!(i >= 2 && i <= 3 && j === 1)) s += win(8 + i * 24, 34 + j * 26, 14, 16, (i * 7 + j * 3) % 5 === 1);
  s += path(`M62 ${h}V62h26V${h}Z`, '#120e16') + rect(70, 32, 10, 18, LIT, 'opacity=".2"') + path('M70 40h3v10h-3Z', INK) + circ(71.5, 38, 1.8, INK);
  return s;
});
def('apartment', 90, 140, (w, h) => {
  let s = rect(4, 8, 82, h - 8, '#6b6a63') + rect(0, 4, 90, 6, '#4e4d48');
  for (let f = 0; f < 5; f++) for (let i = 0; i < 3; i++) {
    const x = 10 + i * 26, y = 16 + f * 24, lit = (f * 3 + i) % 4 === 1;
    s += rect(x, y, 18, 14, lit ? LIT : '#1c1820');
    s += line(`M${x - 1} ${y + 15}h20M${x + 3} ${y}v15M${x + 7} ${y}v15M${x + 11} ${y}v15M${x + 15} ${y}v15`, '#3b3a36', 1);
    s += rect(x - 2, y + 15, 22, 2, '#3b3a36');
  }
  s += rect(66, 2, 14, 6, '#3b3a36') + path(`M34 ${h}V${h - 18}h22V${h}Z`, '#120e16') + rect(30, h - 22, 30, 3, '#3b3a36');
  s += circ(36, 40, 2, INK) + rect(34, 42, 4, 6, INK);
  return s;
});
def('townrow', 170, 80, (w, h) => {
  let s = '';
  const shops = [[0, 46, 56, '#5a4a52', false], [46, 40, 70, '#4b5054', true], [86, 44, 50, '#5b4a3e', false], [130, 40, 64, '#4a4458', true]];
  for (const [x, ww, hh, col, lit] of shops) {
    s += rect(x, h - hh, ww, hh, col) + rect(x - 1, h - hh - 3, ww + 2, 4, INK2);
    s += win(x + 6, h - hh + 8, ww / 2 - 9, 12, lit) + win(x + ww / 2 + 3, h - hh + 8, ww / 2 - 9, 12, !lit);
    s += path(`M${x + 4} ${h - 26}h${ww - 8}l-3 6h-${ww - 14}Z`, lit ? '#7a2a2a' : '#2a4a4a') + rect(x + 8, h - 20, ww - 16, 20, lit ? '#2a2026' : '#120e16');
  }
  s += rect(98, 58, 22, 8, '#c8b98a') + path('M102 60h14M102 63h10', 'none', `stroke="${INK}" stroke-width="1"`);
  return s;
});
def('barn', 100, 90, (w, h) => rect(8, 34, 84, h - 34, '#5a1e1a') + path(`M0 38L20 10H80L100 38Z`, ROOF) + path(`M34 ${h}V50h32V${h}Z`, '#1a0c0a') + line(`M34 50l32 ${h - 50}M66 50l-32 ${h - 50}`, '#7a3a30', 2) + rect(42, 18, 16, 12, '#140c0c') + glowEyes(47, 53, 24, 1));
def('lighthouse', 50, 150, (w, h) => path(`M10 ${h}L16 30H34L40 ${h}Z`, '#d8d0c0') + path(`M12 ${h - 30}L13.5 ${h - 52}H36.5L38 ${h - 30}Z`, BLOOD) + path(`M14.5 ${h - 75}L15.5 ${h - 95}H34.5L35.5 ${h - 75}Z`, BLOOD) + rect(14, 14, 22, 16, '#2a2a30') + rect(17, 16, 16, 12, LIT) + path(`M12 14L25 2L38 14Z`, ROOF) + rect(10, 28, 30, 3, INK) + path(`M21 ${h}V${h - 14}h8V${h}Z`, '#120e16'));
def('well', 40, 45, (w, h) => rect(4, 22, 32, h - 22, STONE) + line('M4 28h32M4 34h32M14 22v6M26 28v6', STONE2, 1) + line('M6 22V4M34 22V4', WOOD, 3) + path('M2 6L20 -2L38 6Z', ROOF) + line('M20 4v14', '#bfb39b', 0.8) + rect(17, 14, 6, 6, WOOD2) + ell(20, 22, 13, 2.5, '#050307'), { top: 4 });
def('lamppost', 20, 100, (w, h) => rect(8, 20, 4, h - 20, INK) + rect(5, h - 6, 10, 6, INK) + path('M3 8h14l-3 12h-8Z', INK2) + path('M6 10h8l-2 8h-4Z', LIT) + path('M2 8L10 2L18 8Z', INK) + circ(10, 14, 14, LIT, 'opacity=".12"'));
def('car', 80, 38, (w, h) => path(`M2 ${h - 8}V20L14 18L24 6H54L66 18L78 21V${h - 8}Z`, '#3c4a5a') + path('M27 9h11v9H20ZM42 9h10l9 9H42Z', '#18202a') + circ(18, h - 7, 7, INK) + circ(62, h - 7, 7, INK) + circ(18, h - 7, 3, STONE) + circ(62, h - 7, 3, STONE) + rect(72, 22, 6, 4, LIT) + path('M46 12l3 4', 'none', `stroke="${EYE}" stroke-width=".8"`));
def('bus', 140, 60, (w, h) => rect(2, 6, 136, h - 16, '#c8a23a') + rect(2, 30, 136, 4, INK) + [8, 30, 52, 74, 96].map((x, i) => rect(x, 12, 18, 14, i === 3 ? '#4a1a1a' : '#1a1820')).join('') + rect(118, 10, 16, 36, '#1a1820') + circ(26, h - 9, 9, INK) + circ(112, h - 9, 9, INK) + circ(26, h - 9, 4, STONE) + circ(112, h - 9, 4, STONE) + path('M78 18h6v8h-6Z', PALE) + glowEyes(80, 82.5, 20, 0.6, '#ff3030'));
def('bridge', 180, 60, (w, h) => path(`M0 30Q90 10 180 30V40Q90 22 0 40Z`, WOOD) + [10, 40, 70, 100, 130, 160].map((x) => rect(x, 24 - Math.sin((x / 180) * Math.PI) * 12, 5, h - 24 + Math.sin((x / 180) * Math.PI) * 12, WOOD2)).join('') + line(`M0 14Q90 -4 180 14`, WOOD2, 1.6) + path(`M0 ${h - 8}Q45 ${h - 14} 90 ${h - 8}T180 ${h - 8}V${h}H0Z`, '#1c2a3a'), { top: 6 });
def('tent', 70, 45, (w, h) => path(`M2 ${h}L35 4L68 ${h}Z`, '#3a5a6a') + path(`M35 4L28 ${h}H44Z`, '#0e1216') + path(`M35 4L50 ${h}H44Z`, '#2a4250') + line(`M35 4L35 -2`, INK, 1.4), { top: 3 });
def('campfire', 30, 30, (w, h) => line('M4 28L26 22M4 22L26 28', WOOD, 3) + path('M15 4Q22 14 20 22Q15 26 10 22Q8 14 15 4Z', '#e8762a') + path('M15 12Q19 18 17 23H13Q11 18 15 12Z', LIT) + circ(15, 16, 14, LIT, 'opacity=".15"'));
def('boat', 90, 40, (w, h) => path(`M2 14H88L76 ${h - 6}H14Z`, WOOD) + line(`M6 20H84`, WOOD2, 1.4) + path(`M0 ${h - 6}Q22 ${h - 12} 45 ${h - 6}T90 ${h - 6}V${h}H0Z`, '#1c2a3a') + line(`M70 14L86 -8`, WOOD2, 1.6));
def('ruins', 120, 80, (w, h) => path(`M4 ${h}V30L10 24L16 34V${h}Z`, STONE) + path(`M30 ${h}V10H52V24L46 30L52 40V${h}Z`, STONE2) + path(`M36 ${h}V48Q41 40 46 48V${h}Z`, '#0b080e') + path(`M70 ${h}V40L80 36L88 46L96 38V${h}Z`, STONE) + rect(100, h - 16, 18, 16, STONE2) + line('M32 20h18M74 52h20', INK3, 1) + path(`M50 4q6 6 2 14`, 'none', `stroke="${GRASS}" stroke-width="2"`));

// ---------- indoor ----------
def('window', 60, 110, (w, h) => rect(0, 0, w, h, WALL) + rect(8, 10, 44, 56, '#14182a') + circ(38, 26, 9, '#e9e2c0') + path('M8 66L20 46L30 56L40 42L52 60V66Z', INK) + line('M30 10v56M8 38h44', WOOD2, 2.5) + rect(4, 6, 52, 4, WOOD2) + rect(4, 66, 52, 5, WOOD2) + path('M2 4h12q-3 40 2 70h-14Z', '#4a1a22') + path('M58 4h-12q3 40 -2 70h14Z', '#4a1a22') + rect(0, h - 10, w, 10, '#2a2230'));
def('door', 45, 90, (w, h) => rect(0, 0, w, h, WALL) + rect(6, 6, 33, h - 6, WOOD) + rect(10, 12, 25, 26, WOOD2) + rect(10, 44, 25, 34, WOOD2) + circ(33, 50, 2.2, '#c9a23a') + path(`M6 ${h}h33l-2 -3h-29Z`, '#000', 'opacity=".5"') + rect(8, h - 3, 29, 3, LIT, 'opacity=".45"'));
def('bed', 90, 50, (w, h) => rect(2, 4, 8, h - 4, WOOD2) + rect(80, 16, 8, h - 16, WOOD2) + rect(6, 24, 80, 14, '#ddd4c4') + path('M10 24Q30 14 52 22Q70 14 84 24V36H10Z', '#5a6a8a') + ell(18, 22, 9, 5, '#efe8da') + rect(6, 38, 80, 4, WOOD) + path(`M60 38q2 6 -2 ${h - 38}h4q2 -6 0 -${h - 38}`, '#5a6a8a') + rect(0, h - 3, w, 3, '#000', 'opacity=".3"') + glowEyes(44, 49, h - 6, 1));
def('coffin', 34, 80, (w, h) => path(`M8 ${h}L2 22L10 2H24L32 22L26 ${h}Z`, WOOD) + path(`M10 ${h - 3}L5 22L12 5H22L29 22L24 ${h - 3}Z`, WOOD2) + rect(15, 14, 4, 26, '#9a8a6a') + rect(10, 20, 14, 4, '#9a8a6a'));
def('coffinopen', 50, 85, (w, h) => path(`M10 ${h}L4 24L12 2H32L40 24L34 ${h}Z`, '#5a0a14') + path(`M13 ${h - 3}L8 24L15 6H29L36 24L31 ${h - 3}Z`, '#0a0608') + path(`M38 ${h}L44 26L50 30L42 ${h}Z`, WOOD) + glowEyes(18, 26, 22, 1.4, '#ff2a2a') + path('M15 34h14l-2 4h-10Z', '#1a1418') + path('M12 40Q22 60 32 40', 'none', `stroke="${PALE2}" stroke-width=".8" opacity=".5"`));
def('candles', 30, 35, (w, h) => [[6, 18], [15, 10], [24, 20]].map(([x, y]) => rect(x - 2.5, y, 5, h - y, '#e8e0cc') + path(`M${x} ${y - 7}q3 4 0 6q-3 -2 0 -6Z`, '#f0a030') + circ(x, y - 4, 6, LIT, 'opacity=".2"') + path(`M${x - 2.5} ${y + 2}q-1 4 0 6`, 'none', `stroke="#d6ccb6" stroke-width="1"`)).join('') + rect(0, h - 3, w, 3, '#7a6a4a'), { top: 8 });
def('chandelier', 70, 150, (w, h) => line(`M35 0V40`, INK, 1.2) + path('M10 52Q35 66 60 52L56 46Q35 56 14 46Z', '#4a3a20') + [12, 24, 35, 46, 58].map((x) => rect(x - 1.5, 38, 3, 9, '#e8e0cc') + path(`M${x} ${32}q2 3 0 5q-2 -2 0 -5Z`, '#f0a030') + circ(x, 35, 5, LIT, 'opacity=".2"')).join('') + line(`M35 66V${h}`, '#c8bfa8', 0.8, 'stroke-dasharray="2 2"'), { float: 40 });
def('mirror', 40, 80, (w, h) => ell(20, 32, 18, 30, '#6a5a2a') + ell(20, 32, 14, 26, '#8aa0a8') + path('M10 22Q14 12 22 10', 'none', `stroke="#e8f0f0" stroke-width="2" opacity=".7"`) + rect(17, 60, 6, h - 60, '#6a5a2a') + rect(10, h - 4, 20, 4, '#6a5a2a') + path('M14 40Q20 30 26 40V58H14Z', INK, 'opacity=".55"'));
def('bookshelf', 70, 100, (w, h) => {
  seed = 11; let s = rect(0, 0, w, h, WOOD2) + rect(4, 4, w - 8, h - 8, '#1e140e');
  for (let r = 0; r < 4; r++) { const y = 4 + r * 24; s += rect(4, y + 21, w - 8, 3, WOOD); for (let x = 6; x < w - 8;) { const bw = 3 + rnd() * 4, bh = 12 + rnd() * 8; s += rect(x, y + 21 - bh, bw, bh, ['#5a1a1a', '#2a3a4a', '#4a4a2a', '#3a2a4a'][Math.floor(rnd() * 4)]); x += bw + 0.8; } }
  return s + ell(52, 60, 3, 3, PALE2) + line('M60 4L66 14', '#c8bfa8', 0.5);
});
def('table', 70, 40, (w, h) => rect(0, 6, w, 5, WOOD) + rect(4, 11, 4, h - 11, WOOD2) + rect(62, 11, 4, h - 11, WOOD2) + path('M2 6h66l-4 4h-58Z', '#e8e0cc', 'opacity=".25"') + rect(26, 0, 6, 6, '#c8bfa8') + path('M44 6q4 -6 10 -2', 'none', `stroke="${BLOOD}" stroke-width="1.5"`));
def('portrait', 40, 120, (w, h) => rect(0, 0, w, h, WALL) + rect(2, 8, 36, 46, '#6a5a2a') + rect(6, 12, 28, 38, '#2a2430') + circ(20, 26, 6, PALE2) + path('M10 50Q20 34 30 50Z', INK) + glowEyes(17.5, 22.5, 26, 0.7, '#ff2a2a') + rect(0, h - 10, w, 10, '#2a2230'));
def('stairs', 90, 90, (w, h) => { let s = ''; for (let i = 0; i < 8; i++) s += rect(i * 10, h - (i + 1) * 11, 90 - i * 10, 11, i % 2 ? WOOD : WOOD2); return s + line(`M0 ${h - 20}L84 0`, INK, 2) + [10, 30, 50, 70].map((x) => line(`M${x} ${h - 20 - x * 0.83}v18`, INK, 1.2)).join('') + path(`M70 2h20v10h-20Z`, '#000', 'opacity=".6"') + glowEyes(78, 83, 7, 0.9); });
def('fireplace', 80, 70, (w, h) => rect(0, 0, w, 10, STONE2) + rect(6, 10, 68, h - 10, STONE) + path(`M20 ${h}V30Q40 18 60 30V${h}Z`, '#0e0a0c') + path(`M28 ${h}Q40 34 52 ${h}Z`, '#c8501a') + path(`M34 ${h}Q40 46 46 ${h}Z`, LIT) + circ(40, h - 8, 22, LIT, 'opacity=".12"') + rect(58, -12, 8, 12, '#8a8090') + circ(62, -15, 4, PALE2));
def('curtains', 80, 120, (w, h) => rect(0, 0, w, 6, WOOD2) + path(`M2 6Q8 60 4 ${h}H34Q24 70 30 6Z`, '#5a0f1e') + path(`M78 6Q72 60 76 ${h}H46Q56 70 50 6Z`, '#5a0f1e') + path(`M30 6Q24 70 34 ${h}H46Q56 70 50 6Z`, '#0b0810') + glowEyes(37, 43, 50, 1.4) + line('M12 10Q10 60 14 110M66 10Q68 60 64 110', '#3a0812', 1.5));
def('lockers', 80, 90, (w, h) => [0, 20, 40, 60].map((x, i) => rect(x, 0, 19, h, i === 2 ? '#3a4a5a' : '#4a5a6a') + [6, 10, 14].map((y) => rect(x + 4, y, 11, 1.4, INK3)).join('') + rect(x + 14, 44, 2, 8, '#b8b0a0') + (i === 2 ? path(`M${x + 19} 0v${h}l-5 -2V2Z`, '#000') + glowEyes(x + 16, x + 17.5, 30, 0.6) : '')).join(''));
def('desk', 50, 35, (w, h) => rect(0, 8, w, 4, '#8a6a4a') + rect(3, 12, 3, h - 12, '#4a4a50') + rect(w - 6, 12, 3, h - 12, '#4a4a50') + rect(6, 12, 20, 9, '#6a5a4a') + rect(12, 0, 16, 8, '#e8e0cc') + line('M14 3h12M14 5h9', '#7a7060', 0.6));
def('fridge', 35, 75, (w, h) => rect(0, 0, w, h, '#c8c4b8') + line(`M0 26H${w}`, '#8a867a', 1.4) + rect(28, 8, 2, 12, '#8a867a') + rect(28, 32, 2, 18, '#8a867a') + path(`M${w} 28v${h - 28}l-4 -2V30Z`, '#000', 'opacity=".5"') + path(`M8 ${h}q2 -6 -1 -10`, 'none', `stroke="${BLOOD}" stroke-width="1.6"`) + rect(6, 34, 8, 6, '#e8c33a'));
def('tv', 45, 45, (w, h) => rect(2, 0, 41, 30, '#2a2a30') + rect(6, 4, 33, 22, '#a8c0c0') + path('M6 4h33v22H6Z', 'url(#static)') + path('M18 26Q22 10 26 26Z', INK) + rect(8, 30, 29, 4, WOOD) + line(`M12 34L8 ${h}M33 34L37 ${h}`, WOOD2, 2));
def('clock', 30, 95, (w, h) => rect(4, 0, 22, h, WOOD2) + path('M2 2Q15 -8 28 2V8H2Z', WOOD) + circ(15, 16, 9, '#e8e0cc') + line('M15 16V10M15 16l4 3', INK, 1) + rect(9, 30, 12, 46, '#120c08') + line('M15 30v30', '#c9a23a', 0.8) + circ(15, 62, 4, '#c9a23a') + rect(2, h - 6, 26, 6, WOOD));

// ---------- people ----------
def('boy', 26, 52, (w, h, o) => person(w, h, { c: o.c || '#2f5a9a', hair: INK }));
def('girl', 30, 52, (w, h, o) => person(w, h, { c: o.c || '#a83a4a', hair: INK, skirt: true }));
def('smallkid', 22, 38, (w, h, o) => person(w, h, { c: o.c || '#e8c33a', hair: INK, pose: 'scared' }));
def('mom', 30, 66, (w, h, o) => person(w, h, { c: o.c || '#6a4a7a', kid: false, skirt: true, bun: true }));
def('dad', 32, 70, (w, h, o) => person(w, h, { c: o.c || '#4a5a4a', kid: false }));
def('oldman', 34, 60, (w, h, o) => person(w, h, { c: o.c || '#5a4a3a', kid: false, cane: true, bald: true, glasses: true }));
def('oldwoman', 32, 58, (w, h, o) => person(w, h, { c: o.c || '#4a3a4a', kid: false, skirt: true, bun: true, hair: '#9a948a', glasses: true }));
def('teacher', 30, 66, (w, h, o) => person(w, h, { c: o.c || '#3a5a5a', kid: false, glasses: true, pose: 'point' }));
def('doctor', 30, 68, (w, h, o) => person(w, h, { c: o.c || '#4a6a8a', kid: false, coat: '#e4ded2', glasses: true }));
def('dog', 40, 26, (w, h) => path('M6 10Q4 4 10 4L14 2L16 8H30Q36 8 36 14V24H32V16H14V24H10V14Q4 14 6 10Z', INK) + path('M36 12l4 -6', 'none', `stroke="${INK}" stroke-width="2.4" stroke-linecap="round"`) + circ(10, 7, 1, EYE));
def('cat', 26, 22, (w, h) => path('M4 22V12Q4 6 8 6L6 0L11 4H14L18 0L17 7Q20 10 20 16V22Z', INK) + path('M20 20Q28 18 24 6', 'none', `stroke="${INK}" stroke-width="2.4" stroke-linecap="round"`) + glowEyes(9.5, 14, 9, 0.9, '#c8f040'));

// ---------- monsters ----------
def('zombie', 44, 66, (w, h, o) => zombieBody(w, h, { c: o.c || '#3f4a5c' }));
def('zombie2', 62, 76, (w, h, o) => zombieBody(w, h, { c: o.c || '#5a4a3a', big: true, skin: ZSK2 }));
def('zombiekid', 34, 46, (w, h, o) => zombieBody(w, h, { c: o.c || '#7a4a5a', kid: true }));
def('crawler', 64, 28, (w, h) => path(`M8 ${h - 2}Q20 ${h - 14} 34 ${h - 12}L46 ${h - 10}L44 ${h - 4}Z`, '#3f4a5c') + path(`M34 ${h - 12}l-3 6l-4 -5l-4 6l-3 -5`, 'none', `stroke="#3f4a5c" stroke-width="2"`) + line(`M8 ${h - 3}Q0 ${h - 3} 2 ${h - 1}`, INK2, 3) + line(`M44 ${h - 9}L56 ${h - 3}L62 ${h - 2}M40 ${h - 8}L48 ${h - 1}`, ZSK, 3.4) + circ(46, h - 17, 7, ZSK) + path(`M41 ${h - 22}q5 -5 11 -1l-3 2l-3 -1Z`, INK2) + glowEyes(43.5, 48.5, h - 17, 1.1) + path(`M43 ${h - 13}h6l-1 3h-4Z`, INK) + path(`M20 ${h - 2}h18`, 'none', `stroke="${BLOOD}" stroke-width="1.4" opacity=".7"`));
def('hands', 60, 40, (w, h) => {
  let s = path(`M0 ${h}Q10 ${h - 8} 20 ${h - 6}Q30 ${h - 10} 40 ${h - 6}Q50 ${h - 9} 60 ${h}Z`, '#2a2018');
  const hand = (x, top, r) => `<g transform="rotate(${r} ${x} ${h})">${line(`M${x} ${h - 4}L${x} ${top + 8}`, ZSK, 5)}${line(`M${x - 2.4} ${top + 9}L${x - 5} ${top}M${x - 0.8} ${top + 8}L${x - 1} ${top - 3}M${x + 0.8} ${top + 8}L${x + 2} ${top - 2}M${x + 2.4} ${top + 9}L${x + 5} ${top + 2}M${x + 2} ${top + 12}L${x + 6} ${top + 10}`, ZSK, 1.6)}${path(`M${x - 2.5} ${top + 16}l5 2`, 'none', `stroke="${ROT}" stroke-width="1"`)}</g>`;
  s += hand(12, 8, -10) + hand(32, 2, 4) + hand(50, 12, 16);
  return s + path(`M0 ${h}Q30 ${h - 6} 60 ${h}Z`, '#2a2018');
});
def('horde', 180, 75, (w, h) => {
  seed = 21; let s = '';
  for (let i = 0; i < 9; i++) {
    const x = 6 + i * 19 + rnd() * 6, hh = 42 + rnd() * 22, y = h - hh, head = 5 + rnd() * 1.5, back = i % 2;
    const col = back ? '#2a3020' : '#3a4430';
    s += `<g transform="rotate(${(rnd() - 0.5) * 14} ${x} ${h})">`;
    s += line(`M${x - 3} ${y + hh * 0.55}L${x - 4} ${h}M${x + 3} ${y + hh * 0.55}L${x + 4} ${h}`, col, 4);
    s += path(`M${x - 7} ${y + head * 2.2}L${x + 7} ${y + head * 2.2}L${x + 8} ${y + hh * 0.6}L${x - 8} ${y + hh * 0.6}Z`, col);
    s += line(`M${x + 4} ${y + head * 2.6}L${x + 16} ${y + head * 2.4}`, back ? '#4a5a3a' : ZSK2, 3.2);
    s += circ(x, y + head, head, back ? '#4a5a3a' : ZSK2) + glowEyes(x - head * 0.35, x + head * 0.4, y + head, 0.7);
    s += '</g>';
  }
  return s;
});
def('vampire', 60, 88, () => vampBody(60, 88));
def('vampiress', 54, 80, () => vampBody(54, 80, { woman: true }));
def('vampkid', 30, 48, () => vampBody(30, 48, { kid: true }));
def('bat', 70, 40, (w, h) => path('M35 14Q30 8 26 12L18 4Q12 14 2 12Q10 20 8 28Q16 24 22 30Q26 22 35 26Q44 22 48 30Q54 24 62 28Q60 20 68 12Q58 14 52 4L44 12Q40 8 35 14Z', INK) + path('M31 12l1 -6l3 4l3 -4l1 6', INK) + glowEyes(32.5, 37.5, 16, 1, '#ff2a2a') + path('M33 21l1 3l1 -3M36 21l1 3l1 -3', '#fff'), { float: 70 });
def('bats', 120, 60, (w, h) => {
  seed = 9; let s = '';
  for (let i = 0; i < 11; i++) {
    const x = 8 + rnd() * 104, y = 8 + rnd() * 44, sc = 0.25 + rnd() * 0.3, r = (rnd() - 0.5) * 30;
    s += `<g transform="translate(${x} ${y}) rotate(${r}) scale(${sc}) translate(-35 -18)">${path('M35 14Q30 8 26 12L18 4Q12 14 2 12Q10 20 8 28Q16 24 22 30Q26 22 35 26Q44 22 48 30Q54 24 62 28Q60 20 68 12Q58 14 52 4L44 12Q40 8 35 14Z', INK)}${circ(32.5, 16, 1.5, '#ff2a2a')}${circ(37.5, 16, 1.5, '#ff2a2a')}</g>`;
  }
  return s;
}, { float: 80 });
def('wolf', 64, 44, (w, h) => path('M4 28L10 18Q18 14 26 16L44 14L50 6L52 12L56 4L58 14Q64 18 62 24L54 26L50 22L46 28L48 42H43L40 30H24L20 42H15L16 30Q8 32 4 28Z', INK2) + glowEyes(54, 54, 16, 1.2, '#f0d040') + path('M56 24l1 3l1 -3l1 3', '#fff') + path('M4 28Q-2 20 2 14', 'none', `stroke="${INK2}" stroke-width="3" stroke-linecap="round"`));
def('crow', 26, 26, (w, h) => path('M4 12Q8 6 14 8L18 4L20 8Q24 10 22 16L18 18L20 26H17L15 19H11L10 26H8L9 18Q2 18 4 12Z', INK) + path('M18 6l6 1l-5 2Z', '#3a3020') + circ(17, 7, 1, '#ff3030') + line('M2 26h22', WOOD2, 2));
def('rats', 50, 16, (w, h) => [[4, 1], [26, 0.8]].map(([x, s]) => `<g transform="translate(${x} ${h}) scale(${s}) translate(0 -14)">${path('M2 10Q4 4 12 4Q18 4 20 8L24 9L20 12H4Z', '#2a2428')}${line('M2 10Q-6 12 -8 6', '#5a4a4a', 1)}${circ(19, 7, 1, '#ff3030')}</g>`).join(''));
def('eyes', 60, 30, (w, h) => ell(30, 15, 30, 15, '#050307', 'opacity=".9"') + glowEyes(12, 19, 10, 1.6) + glowEyes(36, 44, 18, 2.2, '#ff2a2a') + glowEyes(48, 54, 8, 1.2) + glowEyes(24, 30, 22, 1.3), { float: 20 });
def('shadow', 44, 104, (w, h) => path(`M22 2Q34 2 33 16Q32 24 36 30Q42 40 42 70Q44 ${h} 40 ${h}H4Q0 ${h} 2 70Q2 40 8 30Q12 24 11 16Q10 2 22 2Z`, '#060408') + glowEyes(17, 27, 15, 1.5) + path('M10 42Q2 60 -2 74l4 -1l2 5l2 -5Q12 60 14 46Z', '#060408') + path('M34 42Q42 60 46 74l-4 -1l-2 5l-2 -5Q32 60 30 46Z', '#060408'));
def('skeleton', 36, 66, (w, h) => {
  const B = '#e4dcc8';
  return circ(18, 8, 7, B) + circ(15, 8, 1.8, INK) + circ(21, 8, 1.8, INK) + path('M15 13h6v3h-6Z', INK) + line('M18 15V40', B, 2) + [19, 23, 27, 31].map((y) => line(`M12 ${y}Q18 ${y + 2} 24 ${y}`, B, 1.4)).join('') + line('M12 18L6 32L10 42M24 18L31 28L34 20', B, 1.8) + path('M12 40h12l-2 4h-8Z', B) + line(`M14 44L12 ${h - 2}M22 44L24 ${h - 2}`, B, 2);
});
def('web', 60, 60, (w, h) => {
  let s = '';
  for (let a = 0; a < 7; a++) { const t = (a / 6) * Math.PI / 2; s += line(`M0 0L${Math.cos(t) * 60} ${Math.sin(t) * 60}`, '#d8d2c4', 0.6); }
  for (let r = 10; r < 60; r += 10) { let d = ''; for (let a = 0; a < 7; a++) { const t = (a / 6) * Math.PI / 2; d += `${a ? 'L' : 'M'}${(Math.cos(t) * r).toFixed(1)} ${(Math.sin(t) * r).toFixed(1)}`; } s += line(d, '#d8d2c4', 0.5); }
  return s + line('M30 26v8', '#d8d2c4', 0.5) + ell(30, 38, 4, 5, INK) + circ(30, 33, 2.4, INK) + line('M26 36l-5 -3M26 39l-5 2M34 36l5 -3M34 39l5 2', INK, 0.8);
}, { float: 50 });

// ---------- props ----------
def('flashlight', 70, 30, (w, h) => path(`M10 14L70 0V30Z`, '#f8f0c0', 'opacity=".35"') + rect(0, 11, 12, 6, '#3a3a40') + rect(10, 10, 3, 8, '#5a5a60'), { float: 12 });
def('lantern', 16, 26, (w, h) => path('M8 0v4', 'none', `stroke="${INK}" stroke-width="1.2"`) + path('M3 4h10l-1 4h-8Z', INK) + rect(4, 8, 8, 13, LIT) + rect(3, 21, 10, 3, INK) + circ(8, 14, 12, LIT, 'opacity=".18"'));
def('garlic', 20, 20, (w, h) => path('M10 2Q12 6 16 9Q20 14 16 18H4Q0 14 4 9Q8 6 10 2Z', '#ece6d6') + line('M10 8V18M6 11Q8 16 7 18M14 11Q12 16 13 18', '#c8c0aa', 0.7));
def('stake', 10, 40, (w, h) => path('M3 0H7V30L5 40L3 30Z', WOOD) + line('M3 8h4M3 14h4', WOOD2, 0.8));
def('bloodpool', 50, 10, (w, h) => path('M4 6Q2 2 12 2Q20 0 30 2Q46 1 46 6Q48 10 34 9Q22 11 12 9Q4 10 4 6Z', BLOOD) + ell(18, 4, 6, 1.2, '#d8303a', 'opacity=".6"'), { flat: true });
def('phone', 12, 20, (w, h) => rect(1, 0, 10, 20, INK, 'rx="1.5"') + rect(2, 2, 8, 15, '#a8d8f0') + circ(6, 10, 10, '#a8d8f0', 'opacity=".15"'));

export const PARTS = P;
export const BACKDROPS = ['night', 'bloodmoon', 'fog', 'storm', 'dusk', 'day', 'snow', 'indoor', 'candle', 'cellar', 'classroom', 'forest'];

const DEFS = '<defs><filter id="rim" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="1.5" result="d"/><feFlood flood-color="#efe6d2"/><feComposite in2="d" operator="in" result="r"/><feMerge><feMergeNode in="r"/><feMergeNode in="SourceGraphic"/></feMerge></filter><pattern id="static" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#9aa"/><rect width="2" height="2" fill="#dde"/><rect x="2" y="2" width="2" height="2" fill="#566"/></pattern></defs>';
const cache = new Map();
// returns an <svg> string for part `name` with options {c}
export function partSVG(name, opt = {}) {
  const p = P[name];
  if (!p) return null;
  const key = name + '|' + (opt.c || '');
  if (!cache.has(key)) {
    const pad = 4, top = p.top || 0;
    const inner = p.draw(p.w, p.h, opt);
    cache.set(key, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad - top} ${p.w + pad * 2} ${p.h + pad * 2 + top}" width="${p.w + pad * 2}" height="${p.h + pad * 2 + top}">${DEFS}<g filter="url(#rim)">${inner}</g></svg>`);
  }
  return cache.get(key);
}
export function partSize(name) {
  const p = P[name];
  return p ? { w: p.w + 8, h: p.h + 8 + (p.top || 0), float: p.float || 0, flat: !!p.flat } : null;
}
