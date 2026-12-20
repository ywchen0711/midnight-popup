# 午夜立體書 Midnight Pop-Up Book

Horror pop-up storybooks for 11-year-olds, in Chinese and English. Each story takes about 15 minutes to read. When a
page turns, the scene folds up out of the book in paper cut-outs. On the scariest pages a paper tab sticks out of the
book. Pull it and the monster springs up, with a sound and a shake, and the last line of the page appears.

Play online: https://ywchen0711.github.io/midnight-popup/

These stories are really scary: people die, there are jump scares and endings that don't end well. There is no gore.
Attacks happen in the dark and are told through sounds and what is left behind.

## The books

**殭屍之書 The Book of the Dead**

| Story | |
|---|---|
| 霧谷鎮的鐘聲 The Bell of Fog Valley | One night a year the fog comes down from the cemetery and the bell must ring until dawn. This year Grandpa is too sick to ring it. |
| 哼歌的島 The Humming Island | A grey mould in an abandoned research station on a camp island. Whoever breathes it starts humming, then stops blinking. |
| 玉米田的呼喚 The Calling in the Corn | Grandma's three rules: no corn after dark, keep the cellar locked, never answer a voice that calls your name. |

**吸血鬼之書 The Book of Blood**

| Story | |
|---|---|
| 沒有倒影的轉學生 The New Kid With No Reflection | He never eats lunch, never goes in the sun, and is never in the photos. Then classmates start getting sick. |
| 不可以說請進 Never Say Come In | Snowed in at a mountain lodge. Whatever knocks, however much it sounds like someone you love, never say "come in". |
| 五樓的時鐘婆婆 The Clock Lady on the Fifth Floor | The old lady upstairs babysits after school. The children in her old photos never grew up. |

## Reading

- **Turn pages**: ▶ / ◀, the arrow keys or Space, or swipe the page.
- **Pull tab**: drag it out of the book, or tap it. ▶ and Space pull it too.
- 🔊 sound on or off, 🗣 read aloud with the browser's voice, 字 text size, English / 中文 on the shelf.
- The book remembers the page you stopped on, and which stories you've read.

On a phone held upright, the pop-up page is on top and the text below it.

## How it's made

Plain HTML, CSS and JavaScript, no build step and no libraries. Every picture is drawn in code as SVG paper cut-outs
with a white die-cut rim (`js/parts.js`, about 90 parts). The backdrops are in `js/backdrops.js`. The book is a CSS 3D
page tilted on the table. The cut-outs are drawn in a flat layer over it, at the points of the page where they stand.
Every sound is made with WebAudio (`js/audio.js`): a cold drone, page and paper sounds, heartbeats, thunder and the
scare sting.

Stories are in `stories/*.js`, one file each. The format and the parts a scene can use are in `SPEC.md`.

## Tests

Headless Chrome via puppeteer-core:

- `node tools/runall.mjs` turns every page of every story in both languages, pulls every tab, and reports errors and text that overflows.
- `node tools/read.mjs <story> <page> [pop]` screenshots one page into `shots/`.
- `tools/gallery.html` shows every part (`#m` for people and monsters, `#bg` for backdrops).

Original stories and art.
