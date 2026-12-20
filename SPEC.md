# Story file format (for writers)

Each story is one ES module: `stories/<id>.js`, Traditional Chinese (Taiwan usage).

```js
export default {
  id: 'z1',                 // file name
  book: 'zombie',           // 'zombie' or 'vampire'
  title: '霧谷鎮的鐘聲',     // 4-8 characters
  sub: 'The Bell of Fog Valley',   // English title
  blurb: '一句話簡介，30 字以內，要讓人想翻開。',
  pages: [
    {
      text: '第一段……\n\n第二段……',  // 220-340 characters (中文字), paragraphs split by \n\n
      after: '……',                  // only on pages with a pop piece: the scare line(s) shown AFTER the reader pulls the tab, 20-80 characters
      fx: 'lightning',              // optional page effect, see below
      scene: {
        bg: 'night',
        layers: [
          { p: 'graves', x: 0.5, row: 0 },
          { p: 'deadtree', x: 0.15, row: 1, s: 1.2 },
          { p: 'girl', x: 0.4, row: 2, c: '#e8c33a' },
          { p: 'zombie', x: 0.75, row: 3, pop: true },
        ],
      },
    },
    // ...
  ],
};
```

- 13-16 pages. Whole story about 4000 Chinese characters (count `text` + `after`), so an 11-year-old reads it in about 15 minutes.
- **Pop pieces**: a layer with `pop: true` stays flat inside the book until the reader pulls a paper tab; then it springs up hard with a sound. Use it on the 4-6 scariest beats of the story (not every page). The page's `text` must build dread up to the moment and stop just before it; `after` is the payoff line. At most one pop layer per page.
- Every page is a pop-up spread: the scenery layers fold up when the page turns, so every page needs a scene (3-7 layers).

## Scene

`bg` (backdrop printed on the back page): `night` (moon), `bloodmoon`, `fog`, `storm` (dark clouds), `dusk` (orange sunset), `day` (grey overcast day), `snow` (snowy night), `indoor` (dim room wall), `candle` (room in warm candle light), `cellar` (stone walls), `classroom` (school wall with blackboard), `forest` (dark tree wall, night).

Layer fields: `p` part name; `x` 0..1 left to right across the stage; `row` 0 (far back) 1 2 3 (front edge); `s` scale (default 1); `flip: true` faces the other way; `c` accent colour for people (their clothes/scarf), any CSS colour; `pop: true` (see above).
Put buildings and big scenery in row 0-1, people in row 2-3. Don't stack two big things at the same x in the same row.

### Parts

Scenery: `deadtree` `pinetrees` `bushes` `cornfield` `rocks` `grave` `graves` (a row) `cross` `mausoleum` `irongate` `fence` `house` (old two-storey) `cabin` `castle` `church` `temple` (Taiwan-style little temple) `school` `apartment` (old Taiwan apartment block) `townrow` (row of shops) `barn` `lighthouse` `well` `lamppost` `car` `bus` `bridge` `tent` `campfire` `boat` `ruins`

Indoor: `window` (with moon outside) `door` `bed` `coffin` `coffinopen` `candles` `chandelier` `mirror` `bookshelf` `table` `portrait` `stairs` `fireplace` `curtains` `lockers` `desk` `fridge` `tv` `clock` (grandfather clock)

People (drawn as paper silhouettes with a coloured accent `c`): `boy` `girl` `smallkid` `mom` `dad` `oldman` `oldwoman` `teacher` `doctor` `dog` `cat`

Monsters: `zombie` (shambling, arms out) `zombie2` (big, bloated) `zombiekid` `crawler` (zombie dragging itself) `hands` (rotting hands out of the ground) `horde` (crowd of zombies) `vampire` (tall man, cape) `vampiress` (woman, long hair, gown) `vampkid` (pale child, glowing eyes) `bat` (one big bat) `bats` (swarm) `wolf` `crow` `rats` `eyes` (glowing eyes in the dark) `shadow` (tall shadow figure) `skeleton` `web` (spider web)

Props: `flashlight` (beam of light) `lantern` `garlic` `stake` `bloodpool` `phone` (glowing phone)

### fx (page effects, optional, use sparingly)
`lightning` (flash), `shake` (book shakes when the pop springs), `dark` (lights go out, only the pop piece glows), `blood` (red drips at the top of the page), `heartbeat` (heartbeat sound under the page), `whisper` (whisper sound).

## English

Each story also carries English: a top-level `en: { title, blurb }` (title = `sub`), and on every page `en: { text, after }`,
with `after` exactly on the pages that have a Chinese `after`. The 中文 / English switch on the shelf shows it, and only
appears when every story has it.
