// Headless Chrome for screenshots and scripted runs; files are served from disk by request interception.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire('C:/WulinBricks/package.json');
const puppeteer = require('puppeteer-core');
export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
export async function launch({ w = 1280, h = 720, touch = false, net = false, path: start = "/" } = {}) {
  // net: also let the page reach the internet and WebGPU (the AI talk test downloads its language model)
  // (WebGPU needs a secure origin: localhost counts, game.local does not)
  const HOST = net ? 'localhost:5555' : 'game.local';
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', protocolTimeout: 0, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', ...(net ? ['--enable-unsafe-webgpu', '--use-angle=d3d11'] : [])] });
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1, hasTouch: touch, isMobile: touch });
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const u = new URL(req.url());
    if (u.host === HOST) {
      let p = decodeURIComponent(u.pathname); if (p === '/') p = '/index.html';
      const f = path.join(ROOT, p);
      if (fs.existsSync(f)) req.respond({ status: 200, contentType: TYPES[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
      else req.respond({ status: 404, body: 'nf' });
    } else if (net) req.continue(); else req.abort();
  });
  await page.goto(`http://${HOST}${start}`, { waitUntil: 'load' });
  await new Promise((r) => setTimeout(r, 1200));
  return {
    browser, page, errors,
    ev: (fn, ...a) => page.evaluate(fn, ...a),
    async shot(name) { const p = path.join(ROOT, 'shots', name + '.png'); await page.screenshot({ path: p }); return p; },
    wait: (ms) => new Promise((r) => setTimeout(r, ms)),
    key: (k) => page.keyboard.press(k),
  };
}
