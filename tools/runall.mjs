// Turns through every page of every story (pulling every tab), in Chinese and English, and reports errors.
import { launch } from './lib.mjs';
const t = await launch({ w: 1280, h: 720 });
await t.shot('shelf');
await t.page.click('.cover'); await t.wait(500); await t.shot('toc');
for (const lang of ['zh', 'en']) {
  await t.ev((l) => { window.MP.S.lang = l; }, lang);
  for (const id of ['z1', 'z2', 'z3', 'v1', 'v2', 'v3']) {
    await t.ev((id) => window.MP.openStory(id, 0), id);
    await t.wait(900);
    let pops = 0, guard = 0;
    while (guard++ < 60) {
      const st = await t.ev(() => ({ ended: window.MP.R.ended, pending: !!window.MP.R.pending, i: window.MP.R.i, busy: window.MP.R.busy, over: (() => { const b = document.querySelector('#text'); return b.scrollHeight > b.clientHeight + 4; })(), fs: getComputedStyle(document.querySelector('#text')).fontSize }));
      if (st.over) console.log(id, lang, 'text overflows on page', st.i + 1);
      if (parseFloat(st.fs) < 14) console.log(id, lang, 'small text', st.fs, 'page', st.i + 1);
      if (st.ended) break;
      if (st.pending) pops++;
      await t.key('ArrowRight');
      await t.wait(st.pending ? 300 : 1500);
    }
    console.log(id, lang, 'pops', pops, 'ended', guard < 60);
  }
}
await t.ev(() => window.MP.openStory('v2', 0)); await t.wait(1500); await t.shot('v2-1-en');
console.log(t.errors.filter((e) => !e.includes('404')).join('\n') || 'no errors');
await t.browser.close();
