// The language this app teaches. Everything the engine (app.js) needs to know about Mandarin is here.
(function () {
  // Pinyin for every text the app speaks, made by tools/make_pinyin.py (app/pinyin.js), one syllable per
  // character, with tone marks. Names are written in lowercase like everything else, so a syllable always
  // looks the same.
  const PINYIN = () => {
    if (typeof window !== 'undefined' && window.PINYIN) return window.PINYIN;
    try { return require('./pinyin.js'); } catch (e) { return {}; }
  };
  const HAN = /[㐀-鿿]/;
  const api = {
    code: 'zh',
    // Standard Mandarin (Putonghua) as spoken in mainland China, in simplified characters: the browser
    // voice (only if a recording is missing) and speech recognition for "check my speaking".
    bcp47: 'zh-CN',
    name: 'Mandarin',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Yunyang and Xiaoxiao, until native
    // recordings replace them).
    speakers: { male: 'Li Ming', female: 'Wang Fang' },
    testPhrase: '你好！',
    // Anything that is not part of a word: only Chinese characters are.
    notLetters: /[^㐀-鿿]/g,
    wordRe: HAN,
    // The pronunciation guide has one pinyin syllable per character, with spaces between them.
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare without punctuation. 他, 她 and 它 (he, she, it) sound the same.
    speechNorm: s => s.replace(/[她它]/g, '他').replace(/[\s.,!?…'"，。！？、：；“”‘’《》（）·-]/g, ''),
    syncUrl: 'https://learn-mandarin-sync.businessempire767.workers.dev',

    // Pinyin of each syllable: its initial (b, zh, …; none for a syllable that starts with a vowel), its
    // final as it is taught (yi → i, wu → u, ju → ü, you → iu …) and its tone (1–4, 0 = neutral).
    syllable(s) {
      const low = s.toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüv]/g, '');
      const marks = { 'ā': 1, 'á': 2, 'ǎ': 3, 'à': 4, 'ē': 1, 'é': 2, 'ě': 3, 'è': 4, 'ī': 1, 'í': 2, 'ǐ': 3, 'ì': 4, 'ō': 1, 'ó': 2, 'ǒ': 3, 'ò': 4, 'ū': 1, 'ú': 2, 'ǔ': 3, 'ù': 4, 'ǖ': 1, 'ǘ': 2, 'ǚ': 3, 'ǜ': 4 };
      let tone = 0;
      const plain = [...low].map(c => { if (marks[c]) { tone = marks[c]; return 'aaaaeeeeiiiioooouuuuüüüü'['āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ'.indexOf(c)]; } return c === 'v' ? 'ü' : c; }).join('');
      const m = plain.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(.*)$/);
      let ini = m[1] || '', fin = m[2];
      const Y = { i: 'i', in: 'in', ing: 'ing', a: 'ia', e: 'ie', ao: 'iao', ou: 'iu', an: 'ian', ang: 'iang', ong: 'iong', u: 'ü', ue: 'üe', uan: 'üan', un: 'ün' };
      const W = { u: 'u', a: 'ua', o: 'uo', ai: 'uai', ei: 'ui', an: 'uan', en: 'un', ang: 'uang', eng: 'ueng' };
      if (ini === 'y') { fin = Y[fin] || fin; ini = ''; }
      else if (ini === 'w') { fin = W[fin] || fin; ini = ''; }
      else if (/^[jqx]$/.test(ini)) fin = fin.replace(/^u/, 'ü');
      return { text: s, plain, initial: ini, final: fin, tone };
    },

    // Letters › Sounds: which characters of `text` have the sound of the card `it` (one true / false per
    // character): the 中 in 中国 for zh, every first-tone character for the first tone.
    part(it, text) {
      const chars = [...text], on = chars.map(() => false);
      const syl = api.romanize(text).split(/\s+/).filter(Boolean);
      let k = 0;
      chars.forEach((ch, i) => {
        if (!HAN.test(ch)) return;
        const s = syl[k++];
        if (!s) return;
        const p = api.syllable(s);
        if (it.kind === 'tone') on[i] = p.tone === it.tone;
        else if (it.kind === 'initial') on[i] = p.initial === it.th;
        else on[i] = [it.th, ...(it.also || [])].includes(p.final) && (!it.after || it.after.test(p.initial));
      });
      return on;
    },

    // The Letters tab: pinyin, the spelling of the sounds, and the four tones.
    letters: {
      tab: 'Pinyin',
      kinds: { tone: 'tone', initial: 'first sound', final: 'ending', special: 'sound' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which pinyin spelling makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} cards: the four tones, then the first sounds and the endings of pinyin, a few new ones each round`,
      spoken: false,            // a card's name is a key word, not the letter's name: "same as" shows the spelling
      today: 'Five minutes on tones and pinyin.',
    },

    // The pronunciation guide: pinyin with tone marks, one syllable per character, from app/pinyin.js.
    // A text that is not there (a typo, or the course changed without running the tool) gets none.
    romanize(text) {
      // A text with a gender mark ({大卫|安娜}): the pinyin of both forms, with the mark where they differ.
      if (/\{/.test(text)) {
        const a = api.romanize(api.fillForms(text, false, false)).split(' '), b = api.romanize(api.fillForms(text, true, true)).split(' ');
        let p = 0, q = 0;
        while (p < a.length && p < b.length && a[p] === b[p]) p++;
        while (q < a.length - p && q < b.length - p && a[a.length - 1 - q] === b[b.length - 1 - q]) q++;
        const mid = `{${a.slice(p, a.length - q).join(' ')}|${b.slice(p, b.length - q).join(' ')}}`;
        return [...a.slice(0, p), mid, ...a.slice(a.length - q)].join(' ');
      }
      const p = PINYIN()[text];
      if (p != null) return p;
      if (typeof console !== 'undefined' && HAN.test(text) && typeof window !== 'undefined' && window.document && window.PINYIN) console.warn('no pinyin for', text);
      return '';
    },

    // Mandarin has no masculine and feminine, and he and she sound the same (tā). Nothing here changes
    // with who speaks or who listens. The marks still work if a phrase ever needs them:
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
