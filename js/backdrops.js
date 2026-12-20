// The back card of each scene (200 x 150 stage units) and the printed floor of the page.
const W = 200, H = 150;
let seed = 1;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const sky = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const stars = (n, col = '#e8e2c8') => { seed = 4; let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(rnd() * W).toFixed(1)}" cy="${(rnd() * H * 0.55).toFixed(1)}" r="${(0.3 + rnd() * 0.6).toFixed(2)}" fill="${col}" opacity="${(0.4 + rnd() * 0.6).toFixed(2)}"/>`; return s; };
const moon = (x, y, r, c, glow) => `<circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="${glow}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r * 1.6}" fill="${glow}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.2}" r="${r * 0.18}" fill="#000" opacity=".08"/><circle cx="${x + r * 0.35}" cy="${y + r * 0.3}" r="${r * 0.25}" fill="#000" opacity=".07"/>`;
const hills = (c, base, amp, sd) => { seed = sd; let d = `M0 ${H}V${base}`; for (let x = 0; x <= W; x += 20) d += `Q${x + 10} ${base - amp * rnd()} ${x + 20} ${base - amp * 0.4 * rnd()}`; return `<path d="${d}V${H}Z" fill="${c}"/>`; };
const cloud = (x, y, s, c, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M0 10Q2 0 14 2Q20 -6 32 0Q44 -4 48 6Q60 6 58 14H0Z" fill="${c}"/></g>`;
const fogBand = (y, o) => `<path d="M0 ${y}Q50 ${y - 8} 100 ${y}T200 ${y}V${y + 18}Q150 ${y + 10} 100 ${y + 18}T0 ${y + 18}Z" fill="#c8ccd0" opacity="${o}"/>`;
const treeline = (c, base, sd) => { seed = sd; let s = ''; for (let x = -4; x < W + 8; x += 7 + rnd() * 6) { const h = 18 + rnd() * 26; s += `<path d="M${x} ${base - h}L${x + 7} ${base}H${x - 7}Z" fill="${c}"/>`; } return s + `<rect x="0" y="${base - 2}" width="${W}" height="${H - base + 2}" fill="${c}"/>`; };
const room = (wall, trim, light) => `<rect width="${W}" height="${H}" fill="${wall}"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${i * 26 + 4}" y="0" width="1.2" height="${H}" fill="#000" opacity=".12"/>`).join('')}<rect y="${H - 18}" width="${W}" height="18" fill="${trim}"/><rect y="20" width="${W}" height="3" fill="${trim}" opacity=".7"/>${light ? `<radialGradient id="lg"><stop offset="0" stop-color="${light}" stop-opacity=".45"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient><ellipse cx="100" cy="80" rx="110" ry="80" fill="url(#lg)"/>` : ''}<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
const VIG = `<radialGradient id="vig" cx=".5" cy=".55" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>`;

const BG = {
  night: () => `<defs>${sky('g', [[0, '#05060f'], [0.6, '#1a1d3a'], [1, '#2c2f4a']])}${VIG}</defs><rect width="${W}" height="${H}" fill="url(#g)"/>${stars(70)}${moon(150, 36, 14, '#f0ead0', '#f0ead0')}${cloud(110, 44, 0.9, '#0c0d1c', 0.85)}${hills('#14162a', 110, 30, 3)}${hills('#0d0e1c', 124, 20, 8)}`,
  bloodmoon: () => `<defs>${sky('g', [[0, '#12020a'], [0.6, '#3a0812'], [1, '#2a0a12']])}${VIG}</defs><rect width="${W}" height="${H}" fill="url(#g)"/>${stars(40, '#f0c0b0')}${moon(100, 44, 22, '#c8281e', '#ff3a20')}${cloud(40, 40, 1.4, '#1a0208', 0.9)}${cloud(120, 58, 1.1, '#1a0208', 0.8)}${hills('#1a0408', 112, 30, 5)}${hills('#0c0204', 126, 16, 2)}`,
  fog: () => `<defs>${sky('g', [[0, '#3a4048'], [1, '#7a8088']])}${VIG}</defs><rect width="${W}" height="${H}" fill="url(#g)"/>${moon(60, 34, 12, '#d8d8d0', '#ffffff')}${treeline('#4a5058', 110, 6)}${fogBand(80, 0.55)}${treeline('#363c44', 124, 9)}${fogBand(104, 0.6)}${fogBand(124, 0.5)}`,
  storm: () => `<defs>${sky('g', [[0, '#0a0c12'], [1, '#2a3038']])}${VIG}</defs><rect width="${W}" height="${H}" fill="url(#g)"/>${cloud(-10, 10, 2, '#1a1e26')}${cloud(70, 4, 2.4, '#14181e')}${cloud(130, 18, 1.8, '#20242c')}<path d="M120 30L112 58L120 58L108 92L128 52L120 52L128 30Z" fill="#e8f0ff" opacity=".9"/>${[...Array(40)].map((_, i) => `<path d="M${(i * 37) % 200} ${(i * 53) % 140}l-3 9" stroke="#8a98a8" stroke-width=".5" opacity=".6"/>`).join('')}${hills('#0e1116', 116, 24, 7)}`,
  dusk: () => `<defs>${sky('g', [[0, '#2a1a3a'], [0.45, '#8a3a3a'], [0.75, '#e0803a'], [1, '#f0b060']])}${VIG}</defs><rect width="${W}" height="${H}" fill="url(#g)"/>${moon(140, 100, 20, '#f8d080', '#ffb040')}${cloud(20, 40, 1.2, '#3a1a2a', 0.8)}${cloud(100, 60, 1, '#4a1a2a', 0.7)}${hills('#2a1220', 112, 26, 4)}${hills('#160a12', 126, 16, 11)}`,
  day: () => `<defs>${sky('g', [[0, '#6a7078'], [1, '#a8aca8']])}${VIG}</defs><rect width="${W}" height="${H}" fill="url(#g)"/>${cloud(10, 20, 1.6, '#8a8e94')}${cloud(100, 12, 2, '#7a7e84')}${cloud(60, 40, 1.2, '#9a9ea2')}${hills('#4a5448', 112, 26, 12)}${hills('#3a4238', 126, 16, 13)}`,
  snow: () => `<defs>${sky('g', [[0, '#0a1020'], [1, '#3a4a60']])}${VIG}</defs><rect width="${W}" height="${H}" fill="url(#g)"/>${moon(46, 30, 10, '#e8eef8', '#c8d8ff')}${treeline('#1a2434', 112, 14)}${hills('#c8d4e0', 118, 18, 15)}${(() => { seed = 30; let s = ''; for (let i = 0; i < 90; i++) s += `<circle cx="${(rnd() * W).toFixed(1)}" cy="${(rnd() * H).toFixed(1)}" r="${(0.4 + rnd() * 0.9).toFixed(2)}" fill="#fff" opacity=".8"/>`; return s; })()}`,
  indoor: () => `<defs>${VIG}</defs>${room('#2e2834', '#1c1820', null)}`,
  candle: () => `<defs>${VIG}</defs>${room('#4a3428', '#2a1c14', '#f0a040')}`,
  cellar: () => `<defs>${VIG}</defs><rect width="${W}" height="${H}" fill="#2a2628"/>${(() => { let s = ''; for (let y = 0; y < H; y += 12) for (let x = (y / 12) % 2 ? -10 : 0; x < W; x += 20) s += `<rect x="${x + 0.8}" y="${y + 0.8}" width="18.4" height="10.4" rx="2" fill="#3a3438"/>`; return s; })()}<path d="M150 0q4 40 -2 80" stroke="#2a3a20" stroke-width="2" fill="none"/><rect width="${W}" height="${H}" fill="url(#vig)"/>`,
  classroom: () => `<defs>${VIG}</defs>${room('#5a6058', '#3a3a34', null)}<rect x="40" y="34" width="120" height="58" fill="#1e3a2e" stroke="#6a4a30" stroke-width="3"/><path d="M52 50h40M52 60h60M52 70h30" stroke="#c8d0c8" stroke-width="1" opacity=".6"/><text x="120" y="84" font-size="9" fill="#c8d0c8" opacity=".7" font-family="serif">值日生</text><rect x="20" y="20" width="16" height="16" fill="#e8e0cc"/><path d="M28 28v-5M28 28l3 2" stroke="#000" stroke-width="1"/><rect width="${W}" height="${H}" fill="url(#vig)"/>`,
  forest: () => `<defs>${sky('g', [[0, '#04060a'], [1, '#141c1a']])}${VIG}</defs><rect width="${W}" height="${H}" fill="url(#g)"/>${moon(30, 24, 8, '#d8e0c8', '#d8e0c8')}${treeline('#141e1a', 100, 21)}${treeline('#0c1410', 120, 22)}<circle cx="70" cy="96" r="1.2" fill="#f6f2c4"/><circle cx="75" cy="96" r="1.2" fill="#f6f2c4"/>${treeline('#060a08', 140, 23)}`,
};

export function backdropSVG(bg) {
  const f = BG[bg] || BG.night;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${f()}</svg>`;
}

const FLOORS = {
  outdoor: ['#1e2418', '#2a3220'], snow: ['#b8c4d0', '#e0e8f0'], indoor: ['#2a1e16', '#3a2a1e'], cellar: ['#2a2628', '#3a3438'],
};
export function floorKind(bg) {
  if (bg === 'snow') return 'snow';
  if (bg === 'cellar') return 'cellar';
  if (['indoor', 'candle', 'classroom'].includes(bg)) return 'indoor';
  return 'outdoor';
}
export function floorSVG(bg) {
  const k = floorKind(bg), [a, b] = FLOORS[k];
  let s = `<rect width="200" height="160" fill="${a}"/>`;
  if (k === 'indoor') for (let x = 0; x < 200; x += 16) s += `<rect x="${x}" y="0" width="15" height="160" fill="${b}"/><path d="M${x + 4} ${(x * 7) % 160}h6" stroke="#000" stroke-width=".6" opacity=".3"/>`;
  else if (k === 'cellar') for (let y = 0; y < 160; y += 14) for (let x = (y / 14) % 2 ? -12 : 0; x < 200; x += 24) s += `<rect x="${x + 1}" y="${y + 1}" width="22" height="12" rx="2" fill="${b}"/>`;
  else { seed = 40; for (let i = 0; i < 70; i++) s += `<path d="M${(rnd() * 200).toFixed(1)} ${(rnd() * 160).toFixed(1)}l2 -5l2 5" stroke="${b}" stroke-width="1.2" fill="none"/>`; s += `<path d="M70 160Q90 100 110 60T130 0" stroke="${k === 'snow' ? '#a0acb8' : '#2e2a22'}" stroke-width="18" fill="none" opacity=".7"/>`; }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160" preserveAspectRatio="none">${s}<rect width="200" height="160" fill="url(#pv)"/><defs><linearGradient id="pv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs></svg>`;
}
