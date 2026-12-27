// Prints, as a JSON array, every string in the course files that has Chinese in it (every gender form),
// for tools/make_pinyin.py: whatever the app shows or says gets its pinyin.
global.window = {};
const LANG = require('../app/lang.js');
for (const f of ['course', 'dialogues', 'songs', 'letters', 'drills', 'texts', 'etymology', 'lexicon']) {
  try { require(`../app/${f}.js`); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
}
const TONES = require('../app/tones.js');
const out = new Set();
const HAN = /[㐀-鿿]/;
const walk = (x, seen = new Set()) => {
  if (typeof x === 'string') {
    if (HAN.test(x)) for (const f of [false, true]) for (const lf of [false, true]) out.add(LANG.fillForms(x, f, lf));
    return;
  }
  if (!x || typeof x !== 'object' || seen.has(x)) return;
  seen.add(x);
  if (!Array.isArray(x)) for (const k of Object.keys(x)) if (HAN.test(k)) out.add(k);
  for (const v of Object.values(x)) walk(v, seen);
};
walk([window.COURSE, window.DIALOGUES, window.SONGS, window.LETTERS, window.SENTENCES, window.TEXTS, window.ETYMOLOGY, window.ROOTS, window.LEXICON, TONES, LANG.testPhrase]);
process.stdout.write(JSON.stringify([...out]));
