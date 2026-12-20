// node tools/read.mjs <story> <page> [pop] [w h] [name]  — screenshot a page of the book
import { launch } from './lib.mjs';
const [, , id = 'z1', p = '1', pop = '', w = 1280, h = 720, name] = process.argv;
const t = await launch({ w: +w, h: +h, path: `/?s=${id}&p=${p}` });
await t.wait(2200);
if (pop) { await t.ev(() => window.MP.spring()); await t.wait(1800); }
console.log(await t.shot(name || `${id}-${p}${pop ? 'pop' : ''}-${w}`));
if (t.errors.length) console.log(t.errors.join('\n'));
await t.browser.close();
