// Tones and tricky sounds of Mandarin, for the Tones page (Letters › Tones), Listen › Hear the tone and
// Listen › Tricky sounds.
//
// Every syllable of Mandarin has one of four tones, or is light (the neutral tone). The same syllable
// with another tone is another word: mā 妈 mother, má 麻 hemp, mǎ 马 horse, mà 骂 to scold. Pinyin
// writes the tone as a mark over the vowel: ā á ǎ à, and no mark for the light tone.
//
//   check(word, pinyin)  what the tones of a word are: null unless every character has one syllable
//   CHART                the tone chart: the same syllables in all four tones (and light)
//   CONTRASTS            sets of words that differ only in tone, for the chart page and the ear drill
//   CHANGES              the rules for tones that change next to each other (sandhi), with examples
//   SOUNDS, KINDS        pairs of words one sound apart, for Listen › Tricky sounds
//
// Words: [characters, pinyin, meaning]. The pinyin is written out here on purpose (not looked up), so
// the tone of every word on this page can be checked at a glance. Have a native speaker check them
// all (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const HAN = /[㐀-鿿]/g;

  const TONE_NAMES = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 0: 'light' };
  // How each tone moves, on a scale of 1 (low) to 5 (high), the way Chinese teachers describe it.
  const TONE_HOW = {
    1: 'high and level, held steady, like singing one high note (5-5)',
    2: 'rising, from the middle to the top, like a surprised “what?” (3-5)',
    3: 'low: it dips to the bottom of your voice. Said on its own, or at the end, it rises back up a little (2-1-4)',
    4: 'falling, sharply from the top to the bottom, like a firm “no!” (5-1)',
    0: 'light: short and soft, with no tone of its own. Its pitch follows the syllable before it',
  };

  const TONE_SHORT = { 1: 'high and level', 2: 'rising', 3: 'low, dipping', 4: 'falling', 0: 'light' };

  // The tones of a word, one syllable per character. `pinyin` is spaced by syllable, as everywhere in
  // the course (app/pinyin.js).
  function check(word, pinyin) {
    const chars = (word || '').match(HAN) || [];
    const syl = (pinyin || '').split(/\s+/).filter(s => /[a-zü]/i.test(s));
    if (!chars.length || chars.length !== syl.length || chars.length > 4) return null;
    const syls = chars.map((ch, k) => ({ ch, ...LANG.syllable(syl[k]) }));
    const tones = syls.map(s => s.tone);
    const a = { syls, tones, tone: syls.length === 1 ? String(tones[0]) : null, pattern: tones.join('-') };
    a.said = said(word, tones);
    a.why = why(a);
    return a;
  }

  // The tones as they are said: two third tones in a row, the first is said as a second (nǐ hǎo is said
  // ní hǎo). 一 and 不 are already written as they are said (app/pinyin.js).
  function said(word, tones) {
    const out = [...tones];
    for (let k = out.length - 2; k >= 0; k--) if (out[k] === 3 && out[k + 1] === 3) out[k] = 2;
    return out;
  }
  function why(a) {
    if (a.syls.length === 1) {
      const s = a.syls[0];
      return s.tone ? `${s.text}: the mark over the vowel shows the ${TONE_NAMES[s.tone]} tone, ${TONE_SHORT[s.tone]}` : `${s.text}: no mark, so it is light`;
    }
    const changed = a.said.some((t, k) => t !== a.tones[k]);
    return changed ? 'Two third tones in a row: the first is said as a second tone.' : '';
  }

  const W = (th, rom, en) => [th, rom, en];

  // The chart: across, syllables; down, the tones. Each cell: words with that syllable and tone.
  const CHART = {
    heads: ['ma', 'ba', 'shi', 'tang'],
    cols: [
      { key: '1', label: 'ā', sub: '1st · high' },
      { key: '2', label: 'á', sub: '2nd · rising' },
      { key: '3', label: 'ǎ', sub: '3rd · low' },
      { key: '4', label: 'à', sub: '4th · falling' },
      { key: '0', label: 'a', sub: 'light' },
    ],
    rows: {
      ma: { 1: [W('妈', 'mā', 'mother')], 2: [W('麻', 'má', 'hemp; numb')], 3: [W('马', 'mǎ', 'horse')], 4: [W('骂', 'mà', 'to scold')], 0: [W('吗', 'ma', '(makes a question)')] },
      ba: { 1: [W('八', 'bā', 'eight')], 2: [W('拔', 'bá', 'to pull out')], 3: [W('把', 'bǎ', 'to hold; a handle')], 4: [W('爸', 'bà', 'dad')], 0: [W('吧', 'ba', '(makes a suggestion)')] },
      shi: { 1: [W('诗', 'shī', 'a poem')], 2: [W('十', 'shí', 'ten')], 3: [W('使', 'shǐ', 'to make, to use')], 4: [W('是', 'shì', 'to be; yes')], 0: [] },
      tang: { 1: [W('汤', 'tāng', 'soup')], 2: [W('糖', 'táng', 'sugar; sweets')], 3: [W('躺', 'tǎng', 'to lie down')], 4: [W('烫', 'tàng', 'scalding hot')], 0: [] },
    },
  };

  // Words that differ only in tone. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'ma', title: 'mā má mǎ mà', note: 'The famous four: mother, hemp, horse, scold. And ma with no tone makes a question.', words: [W('妈', 'mā', 'mother'), W('麻', 'má', 'hemp; numb'), W('马', 'mǎ', 'horse'), W('骂', 'mà', 'to scold')] },
    { key: 'mai', title: 'mǎi or mài', note: 'Buy is low, sell is falling. Get them mixed up at the market and you are selling.', words: [W('买', 'mǎi', 'to buy'), W('卖', 'mài', 'to sell')] },
    { key: 'tang', title: 'tāng táng tǎng tàng', note: 'Soup, sugar, lie down, scalding hot.', words: [W('汤', 'tāng', 'soup'), W('糖', 'táng', 'sugar'), W('躺', 'tǎng', 'to lie down'), W('烫', 'tàng', 'scalding hot')] },
    { key: 'shi', title: 'shī shí shǐ shì', note: 'A poem, ten, to make, to be.', words: [W('诗', 'shī', 'a poem'), W('十', 'shí', 'ten'), W('使', 'shǐ', 'to make, to use'), W('是', 'shì', 'to be; yes')] },
    { key: 'si', title: 'sì or sǐ', note: 'Four is falling. Death is low. That is why 4 is an unlucky number in China.', words: [W('四', 'sì', 'four'), W('死', 'sǐ', 'to die')] },
    { key: 'shui', title: 'shuǐ or shuì', note: 'Water is low, sleep is falling.', words: [W('水', 'shuǐ', 'water'), W('睡', 'shuì', 'to sleep')] },
    { key: 'tang2', title: 'táng or tàng', note: 'Sugar rises, scalding hot falls.', words: [W('糖', 'táng', 'sugar'), W('烫', 'tàng', 'scalding hot')] },
    { key: 'wen', title: 'wén or wèn', note: 'Wén rises: writing, as in 中文 (Chinese). Wèn falls: to ask.', words: [W('文', 'wén', 'writing; language'), W('问', 'wèn', 'to ask')] },
    { key: 'tian', title: 'tiān or tián', note: 'The sky (and day) is high, sweet rises.', words: [W('天', 'tiān', 'sky; day'), W('甜', 'tián', 'sweet')] },
    { key: 'shuijiao', title: 'shuì jiào or shuǐ jiǎo', note: 'Sleep (falling, falling) or dumplings (low, low, said as rising, low). A classic mix-up: “I want to sleep” and “I want dumplings”.', words: [W('睡觉', 'shuì jiào', 'to sleep'), W('水饺', 'shuǐ jiǎo', 'boiled dumplings')] },
    { key: 'yanjing', title: 'yǎn jing or yǎn jìng', note: 'Eyes, with a light last syllable, or glasses, with a falling one.', words: [W('眼睛', 'yǎn jing', 'eyes'), W('眼镜', 'yǎn jìng', 'glasses')] },
    { key: 'zhong', title: 'zhōng or zhǒng', note: 'Middle (as in 中国, China) is high; a kind, a sort is low.', words: [W('中', 'zhōng', 'middle'), W('种', 'zhǒng', 'a kind, a sort')] },
  ];

  // Tones that change next to each other. Shown on the Tones page, one card each.
  const CHANGES = [
    { key: 'three-three', title: 'Two low tones in a row: the first rises', note: 'When a third tone comes before another third tone, it is said as a second tone. Pinyin still writes both as third tones, so read nǐ hǎo and say ní hǎo. You hear it in the recordings.',
      words: [W('你好', 'nǐ hǎo', 'hello'), W('很好', 'hěn hǎo', 'very good'), W('水果', 'shuǐ guǒ', 'fruit'), W('可以', 'kě yǐ', 'can, may')] },
    { key: 'half-three', title: 'A low tone before other tones stays low', note: 'Before a first, second or fourth tone (or a light one), a third tone only dips: it stays low and does not rise again. Only at the end, or alone, does it come back up.',
      words: [W('很忙', 'hěn máng', 'very busy'), W('北京', 'běi jīng', 'Beijing'), W('好吃', 'hǎo chī', 'tasty'), W('请问', 'qǐng wèn', 'excuse me, may I ask')] },
    { key: 'bu', title: '不 bù: before a falling tone it rises', note: '不 (not) is bù, falling, except before another falling tone, where it is bú, rising. Pinyin in this course writes it the way it is said.',
      words: [W('不好', 'bù hǎo', 'not good'), W('不忙', 'bù máng', 'not busy'), W('不是', 'bú shì', 'is not'), W('不要', 'bú yào', "don't want; don't")] },
    { key: 'yi', title: '一 yī: it changes with the next tone', note: '一 (one) is yī when it is counted or comes last. Before a falling tone it is yí; before the other tones it is yì. Written here as it is said.',
      words: [W('一', 'yī', 'one'), W('第一', 'dì yī', 'first'), W('一个', 'yí gè', 'one (of something)'), W('一起', 'yì qǐ', 'together'), W('一天', 'yì tiān', 'one day')] },
    { key: 'light', title: 'Light syllables', note: 'Many words end with a light, short syllable that has no tone of its own: the second syllable of mā ma, xiè xie, péng you. Questions end with a light ma, suggestions with a light ba.',
      words: [W('妈妈', 'mā ma', 'mum'), W('谢谢', 'xiè xie', 'thank you'), W('朋友', 'péng you', 'friend'), W('东西', 'dōng xi', 'a thing, stuff')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'zh-z', kind: 'retroflex', title: 'zh or z', words: [W('知', 'zhī', 'to know'), W('资', 'zī', 'money, funds')] },
    { key: 'sh-s', kind: 'retroflex', title: 'sh or s', words: [W('是', 'shì', 'to be'), W('四', 'sì', 'four')] },
    { key: 'ch-c', kind: 'retroflex', title: 'ch or c', words: [W('吃', 'chī', 'to eat'), W('次', 'cì', 'a time (once, twice)')] },
    { key: 'q-ch', kind: 'jqx', title: 'q or ch', words: [W('七', 'qī', 'seven'), W('吃', 'chī', 'to eat')] },
    { key: 'x-sh', kind: 'jqx', title: 'x or sh', words: [W('西', 'xī', 'west'), W('诗', 'shī', 'a poem')] },
    { key: 'j-zh', kind: 'jqx', title: 'j or zh', words: [W('鸡', 'jī', 'a chicken'), W('知', 'zhī', 'to know')] },
    { key: 'u-ü', kind: 'vowel', title: 'u or ü', words: [W('路', 'lù', 'a road'), W('绿', 'lǜ', 'green')] },
    { key: 'nu-nü', kind: 'vowel', title: 'nǚ or nǔ', words: [W('女', 'nǚ', 'woman'), W('努', 'nǔ', 'to make an effort')] },
    { key: 'an-ang', kind: 'nasal', title: 'an or ang', words: [W('饭', 'fàn', 'rice; a meal'), W('放', 'fàng', 'to put')] },
    { key: 'en-eng', kind: 'nasal', title: 'en or eng', words: [W('门', 'mén', 'a door'), W('蒙', 'méng', 'to cover')] },
    { key: 'in-ing', kind: 'nasal', title: 'in or ing', words: [W('心', 'xīn', 'heart'), W('星', 'xīng', 'a star')] },
    { key: 'b-p', kind: 'breath', title: 'b or p', words: [W('爸', 'bà', 'dad'), W('怕', 'pà', 'to be afraid')] },
    { key: 'd-t', kind: 'breath', title: 'd or t', words: [W('都', 'dōu', 'all'), W('偷', 'tōu', 'to steal')] },
    { key: 'g-k', kind: 'breath', title: 'g or k', words: [W('哥', 'gē', 'older brother'), W('科', 'kē', 'a subject (of study)')] },
  ];
  const KINDS = { retroflex: 'zh ch sh, or z c s', jqx: 'j q x, or zh ch sh', vowel: 'u or ü', nasal: '-n or -ng', breath: 'With a puff of air, or without' };

  const api = { check, said, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, TONE_NAMES, TONE_HOW, TONE_SHORT, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
