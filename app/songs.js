// Songs for the Song tab. Only words that are free to use: chants written for this app, a traditional
// children's song, and two verses of a Psalm in a Bible translation from 1919. (A modern song needs its
// writer's permission; one without it can still be "words only", with sections: [], teaching its
// vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Chinese), en (meaning), gloss: [English, Chinese] pairs in English order, so
//             the meaning lights up word by word. rom (pinyin) comes from app/pinyin.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'tones',
    title: '妈麻马骂',
    titleEn: 'The tone chant',
    artist: 'A tone chant · written for this app',
    source: '',
    video: '',
    about: 'The same syllables in all four tones, then little sentences that use them. Exaggerate the tones: high, rising, low, falling. Draw them in the air with your hand as you say them.',
    sections: [
      { name: 'Chant', lines: [
        { th: '妈，麻，马，骂', en: 'mother, hemp, horse, scold', gloss: [['mother', '妈'], ['hemp', '麻'], ['horse', '马'], ['scold', '骂']] },
        { th: '妈妈骑马', en: 'mum rides a horse', gloss: [['mum', '妈妈'], ['rides', '骑'], ['a horse', '马']] },
        { th: '马慢，妈妈骂马', en: 'the horse is slow, mum scolds the horse', gloss: [['the horse', '马'], ['slow', '慢'], ['mum', '妈妈'], ['scolds', '骂'], ['the horse', '马']] },
        { th: '汤，糖，躺，烫', en: 'soup, sugar, lie down, scalding', gloss: [['soup', '汤'], ['sugar', '糖'], ['lie down', '躺'], ['scalding', '烫']] },
        { th: '汤很烫，不要躺', en: "the soup is hot, don't lie down", gloss: [['the soup', '汤'], ['hot', '很烫'], ["don't", '不要'], ['lie down', '躺']] },
        { th: '诗，十，使，是', en: 'poem, ten, make, is', gloss: [['poem', '诗'], ['ten', '十'], ['make', '使'], ['is', '是']] },
        { th: '四是四，十是十', en: 'four is four, ten is ten', gloss: [['four', '四'], ['is', '是'], ['four', '四'], ['ten', '十'], ['is', '是'], ['ten', '十']] },
      ] },
    ],
    words: [
      { id: 'song-qi', en: 'to ride', th: '骑' },
      { id: 'song-man', en: 'slow', th: '慢' },
      { id: 'song-tang', en: 'soup', th: '汤' },
      { id: 'song-tang2', en: 'sugar; sweets', th: '糖' },
    ],
    more: [
      { id: 'song-tang3', en: 'to lie down', th: '躺' },
      { id: 'song-tang4', en: 'scalding hot', th: '烫' },
      { id: 'song-shi', en: 'a poem', th: '诗' },
    ],
  },
  {
    id: 'liangzhi',
    title: '两只老虎',
    titleEn: 'Two tigers',
    artist: "A children's song · traditional, to the tune of Frère Jacques",
    source: '',
    video: '',
    about: 'Every child in China knows it. Sing it as a round to the tune of Frère Jacques (Are you sleeping, Brother John?). Two tigers run fast: one has no ears, one has no tail. How strange!',
    sections: [
      { name: 'Song', lines: [
        { th: '两只老虎，两只老虎', en: 'two tigers, two tigers', gloss: [['two', '两只'], ['tigers', '老虎']] },
        { th: '跑得快，跑得快', en: 'run fast, run fast', gloss: [['run', '跑'], ['fast', '快']] },
        { th: '一只没有耳朵', en: 'one has no ears', gloss: [['one', '一只'], ['has no', '没有'], ['ears', '耳朵']] },
        { th: '一只没有尾巴', en: 'one has no tail', gloss: [['one', '一只'], ['has no', '没有'], ['tail', '尾巴']] },
        { th: '真奇怪！真奇怪！', en: 'how strange! how strange!', gloss: [['how', '真'], ['strange', '奇怪']] },
      ] },
    ],
    words: [
      { id: 'song-laohu', en: 'a tiger', th: '老虎' },
      { id: 'song-pao', en: 'to run', th: '跑' },
      { id: 'song-kuai', en: 'fast', th: '快' },
      { id: 'song-erduo', en: 'an ear', th: '耳朵' },
    ],
    more: [
      { id: 'song-weiba', en: 'a tail', th: '尾巴' },
      { id: 'song-qiguai', en: 'strange', th: '奇怪' },
      { id: 'song-zhen', en: 'really, truly', th: '真' },
    ],
  },
  {
    id: 'count',
    title: '一二三四五',
    titleEn: 'One, two, three, four, five',
    artist: 'A counting chant · written for this app',
    source: '',
    video: '',
    about: 'Count up and back down with a clap on every number. Listen to the tones as you go: yī is high, èr falls, sān is high, sì falls, wǔ is low.',
    sections: [
      { name: 'Chant', lines: [
        { th: '一，二，三，四，五', en: 'one, two, three, four, five', gloss: [['one', '一'], ['two', '二'], ['three', '三'], ['four', '四'], ['five', '五']] },
        { th: '六，七，八，九，十', en: 'six, seven, eight, nine, ten', gloss: [['six', '六'], ['seven', '七'], ['eight', '八'], ['nine', '九'], ['ten', '十']] },
        { th: '十，九，八，七，六', en: 'ten, nine, eight, seven, six', gloss: [['ten', '十'], ['nine', '九'], ['eight', '八'], ['seven', '七'], ['six', '六']] },
        { th: '五，四，三，二，一', en: 'five, four, three, two, one', gloss: [['five', '五'], ['four', '四'], ['three', '三'], ['two', '二'], ['one', '一']] },
        { th: '我们一起数一数', en: "let's count together", gloss: [["let's", '我们'], ['count', '数一数'], ['together', '一起']] },
      ] },
    ],
    words: [
      { id: 'song-shu', en: 'to count', th: '数' },
    ],
  },
  {
    id: 'psalm',
    title: '耶和华是我的牧者',
    titleEn: 'The Lord is my shepherd',
    artist: 'Psalm 23:1–2 · Chinese Union Version (1919)',
    source: '',
    video: '',
    about: 'The first two verses of Psalm 23, in the Chinese Union Version (和合本), the Bible most Chinese churches read. Say it slowly, a line at a time.',
    sections: [
      { name: 'Verse 1', lines: [
        { th: '耶和华是我的牧者', en: 'the Lord is my shepherd', gloss: [['the Lord', '耶和华'], ['is', '是'], ['my', '我的'], ['shepherd', '牧者']] },
        { th: '我必不致缺乏', en: 'I shall not want', gloss: [['I', '我'], ['shall', '必'], ['not', '不致'], ['want', '缺乏']] },
      ] },
      { name: 'Verse 2', lines: [
        { th: '他使我躺卧在青草地上', en: 'he makes me lie down in green pastures', gloss: [['he', '他'], ['makes', '使'], ['me', '我'], ['lie down', '躺卧'], ['in', '在'], ['green', '青'], ['pastures', '草地']] },
        { th: '领我在可安歇的水边', en: 'he leads me beside still waters', gloss: [['leads', '领'], ['me', '我'], ['still', '可安歇的'], ['waters', '水边']] },
      ] },
    ],
    words: [
      { id: 'song-yehehua', en: 'the Lord (Jehovah)', th: '耶和华' },
      { id: 'song-muzhe', en: 'a shepherd', th: '牧者' },
      { id: 'song-quefa', en: 'to lack, to be short of', th: '缺乏' },
      { id: 'song-shui', en: 'water', th: '水' },
    ],
    more: [
      { id: 'song-caodi', en: 'grass, a meadow', th: '草地' },
      { id: 'song-anxie', en: 'to rest', th: '安歇' },
    ],
  },
];

// The pinyin comes from app/pinyin.js (app/lang.js: romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
