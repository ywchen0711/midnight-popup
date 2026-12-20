// node tools/shot.mjs <path-with-hash> <name> [w] [h]
import { launch } from './lib.mjs';
const [, , url, name, w = 1600, h = 1000] = process.argv;
const t = await launch({ w: +w, h: +h, path: "/" + url });
await t.wait(800);
console.log(await t.shot(name));
if (t.errors.length) console.log(t.errors.join('\n'));
await t.browser.close();
