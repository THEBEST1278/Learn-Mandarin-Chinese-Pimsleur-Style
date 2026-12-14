// Pinyin and the tones, for the Letters tab. Chinese characters do not show how they sound; pinyin, the
// official spelling in Latin letters, does. Learn its sounds and you can say any word from a dictionary,
// a sign or a phone keyboard (Chinese is typed in pinyin).
//
// A syllable is: a first sound (the initial: b, zh, x …, or none), an ending (the final: a, ang, iao …)
// and a tone. That is all there is: about 400 syllables, each in up to four tones.
//
// Each item is one tone, initial or final, and the sound it makes.
//   th      – the pinyin, shown big on screen
//   name    – a key word with that sound, in characters, said by the voice
//   rom     – the key word's pinyin (from app/pinyin.js)
//   kind    – 'tone', 'initial', 'final' or 'special'
//   tone    – for a tone card: 1–4, or 0 for light
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – another word with it {th, rom, en}
//   also    – other endings that count as the same (the part that lights up in words)
// Every key word and example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });
  const T = (tone, th, name, sound, say, example, more = {}) => S('tone', th, name, sound, say, example, { tone, ...more });

  window.LETTERS = {
    groups: [
      {
        key: 'tones', title: 'Pinyin 1 · The four tones',
        items: [
          T(1, 'ā', '妈', 'high, level', 'the first tone, ā, is high and level. Hold one high note, a little higher than you would think', ex('三', 'three')),
          T(2, 'á', '麻', 'rising', 'the second tone, á, rises, like asking what? in surprise', ex('十', 'ten')),
          T(3, 'ǎ', '马', 'low, dipping', 'the third tone, ǎ, goes down low, to the bottom of your voice. On its own it comes back up a little at the end. In the middle of a sentence it just stays low', ex('五', 'five')),
          T(4, 'à', '骂', 'falling', 'the fourth tone, à, falls fast from high to low, like a firm no! or a short command', ex('四', 'four')),
          T(0, 'a', '吗', 'light, no tone', 'a light syllable has no mark. It is short and soft, and its pitch just follows what comes before it', ex('谢谢', 'thank you'),
            { id: 'L:tone0', note: 'the tone is part of the word, as much as its sounds. 妈 is mother and 马 a horse. Say every syllable with its tone from the start' }),
        ],
      },
      {
        key: 'simple', title: 'Pinyin 2 · Simple endings',
        items: [
          S('final', 'a', '八', 'ah', 'a is ah, as in father, with the mouth wide open', ex('大', 'big')),
          S('final', 'o', '我', 'aw', 'o is aw, rounded, a little like the o in more. After b, p, m, f it slides from oo: bo is like bwaw', ex('多', 'many, much'), { also: ['uo'] }),
          S('final', 'e', '喝', 'uh', 'e on its own is not eh. It is a short uh said far back, as if starting the u of hurt. Lips spread, not round', ex('饿', 'hungry')),
          S('final', 'i', '一', 'ee', 'i is ee, as in see. But after z, c, s and zh, ch, sh, r it is different: see the special sounds', ex('你', 'you'), { after: /^(?!z|c|s|r$|zh|ch|sh)/ }),
          S('final', 'u', '五', 'oo', 'u is oo, as in food, lips well rounded', ex('不', 'not')),
          S('final', 'ü', '女', 'ü', 'ü is ee said with round lips: say ee, and push your lips into an oo without moving your tongue. After j, q, x and y the dots are left out: ju, qu, xu, yu still say ü', ex('去', 'to go'),
            { note: 'only after n and l do the dots show: nǚ, woman, and nǔ are different words' }),
          S('final', 'er', '二', 'ar', 'er is said like an American are, with the tongue curled back', ex('儿子', 'son')),
        ],
      },
      {
        key: 'lips', title: 'Pinyin 3 · b p m f, d t n l',
        items: [
          S('initial', 'b', '爸', 'p', 'b is not a real b. It is a p with no puff of air, like the p in spin', ex('不', 'not')),
          S('initial', 'p', '怕', 'p + air', 'p is a p with a strong puff of air, stronger than in English. Hold a hand in front of your mouth: you should feel it', ex('朋友', 'friend')),
          S('initial', 'm', '妈', 'm', 'm is m, as in English', ex('没有', "don't have")),
          S('initial', 'f', '饭', 'f', 'f is f, as in English', ex('飞机', 'plane')),
          S('initial', 'd', '大', 't', 'd is a t with no puff of air, like the t in stop', ex('对', 'right, correct')),
          S('initial', 't', '他', 't + air', 't is a t with a strong puff of air', ex('天', 'sky; day')),
          S('initial', 'n', '你', 'n', 'n is n, as in English', ex('男', 'man, male')),
          S('initial', 'l', '来', 'l', 'l is l, as in English', ex('老', 'old')),
        ],
      },
      {
        key: 'back', title: 'Pinyin 4 · g k h, j q x',
        items: [
          S('initial', 'g', '哥', 'k', 'g is a k with no puff of air, like the k in skip', ex('贵', 'expensive')),
          S('initial', 'k', '渴', 'k + air', 'k is a k with a strong puff of air', ex('看', 'to look')),
          S('initial', 'h', '好', 'h', 'h is rougher than English h, from the back of the mouth, a little like the ch in Bach', ex('喝', 'to drink')),
          S('initial', 'j', '鸡', 'j', 'j is like the j in jeep, but with the tip of the tongue down behind the bottom teeth and the lips spread in a smile', ex('家', 'home, family')),
          S('initial', 'q', '七', 'ch', 'q is not k! It is like the ch in cheap, with a puff of air, the tongue tip down and the lips spread', ex('钱', 'money')),
          S('initial', 'x', '西', 'sh', 'x is like a soft sh in she, smiling, with the tongue tip down behind the bottom teeth', ex('谢谢', 'thank you')),
        ],
      },
      {
        key: 'curl', title: 'Pinyin 5 · zh ch sh r, z c s',
        items: [
          S('initial', 'zh', '中', 'j', 'zh is like the j in jar, with the tongue tip curled up and back, toward the roof of the mouth', ex('这', 'this')),
          S('initial', 'ch', '吃', 'ch', 'ch is like the ch in church, tongue curled back, with a puff of air', ex('茶', 'tea')),
          S('initial', 'sh', '是', 'sh', 'sh is like the sh in shop, tongue curled back', ex('书', 'book')),
          S('initial', 'r', '人', 'r', 'r is between the r in run and the s in pleasure: tongue curled back, with a buzz', ex('热', 'hot')),
          S('initial', 'z', '在', 'dz', 'z is like the ds in beds, with no puff of air', ex('早', 'early')),
          S('initial', 'c', '菜', 'ts', 'c is not k or s! It is like the ts in cats, with a strong puff of air', ex('次', 'a time (once, twice)')),
          S('initial', 's', '四', 's', 's is s, as in English', ex('三', 'three')),
        ],
      },
      {
        key: 'special', title: 'Pinyin 6 · The buzzing i',
        items: [
          S('special', 'zi ci si', '四', 'z-buzz', 'after z, c and s, the i is not ee. It is just the buzz of the z or s held on, with the lips spread: si sounds like sss', ex('字', 'a character'), { also: ['i'], after: /^[zcs]$/ }),
          S('special', 'zhi chi shi ri', '是', 'r-buzz', 'after zh, ch, sh and r, the i is not ee either. Hold the curled-back tongue and let it buzz, like the r of an American her', ex('知道', 'to know'), { also: ['i'], after: /^(zh|ch|sh|r)$/ }),
        ],
      },
      {
        key: 'compound', title: 'Pinyin 7 · Two vowels together',
        items: [
          S('final', 'ai', '爱', 'eye', 'ai is the eye of English', ex('买', 'to buy')),
          S('final', 'ei', '北', 'ay', 'ei is the ay of say', ex('谁', 'who')),
          S('final', 'ao', '好', 'ow', 'ao is the ow of cow', ex('早', 'early')),
          S('final', 'ou', '狗', 'oh', 'ou is the oh of go', ex('都', 'all')),
          S('final', 'ia', '家', 'yah', 'ia is ya: ee sliding into ah', ex('下', 'down')),
          S('final', 'ie', '谢', 'yeh', 'ie is yeh, as in yes', ex('姐姐', 'older sister')),
          S('final', 'iao', '小', 'yow', 'iao is yow', ex('要', 'to want')),
          S('final', 'iu', '六', 'yo', 'iu is yo, as in yo-yo: really i-ou, shortened', ex('九', 'nine')),
          S('final', 'ua', '花', 'wah', 'ua is wah', ex('话', 'speech, words')),
          S('final', 'uo', '国', 'waw', 'uo is waw', ex('说', 'to speak')),
          S('final', 'uai', '快', 'why', 'uai is why', ex('块', 'yuan (in speech)')),
          S('final', 'ui', '对', 'way', 'ui is way: really u-ei, shortened', ex('贵', 'expensive')),
          S('final', 'üe', '学', 'ü-eh', 'üe is ü sliding into eh. Written ue after j, q, x and y', ex('月', 'month; moon')),
        ],
      },
      {
        key: 'nasal', title: 'Pinyin 8 · Endings in n and ng',
        items: [
          S('final', 'an', '饭', 'ahn', 'an is ahn, the n short and light', ex('三', 'three')),
          S('final', 'ang', '忙', 'ahng', 'ang is ahng, said further back, like the ang in German Angst. an and ang are different words: fàn, a meal; fàng, to put', ex('汤', 'soup')),
          S('final', 'en', '门', 'un', 'en is like the un of under, with an n', ex('人', 'person')),
          S('final', 'eng', '冷', 'ung', 'eng is like the ung of lung', ex('朋友', 'friend')),
          S('final', 'ong', '中', 'oong', 'ong is oong, the oo of book with ng', ex('红', 'red')),
          S('final', 'in', '您', 'een', 'in is een', ex('心', 'heart')),
          S('final', 'ing', '请', 'eeng', 'ing is eeng, as in sing, with an ee', ex('听', 'to listen')),
          S('final', 'ian', '天', 'yen', 'ian is not ee-ahn: it is yen, as in the Japanese money', ex('钱', 'money')),
          S('final', 'iang', '想', 'yahng', 'iang is yahng', ex('两', 'two (of something)')),
          S('final', 'iong', '熊', 'yoong', 'iong is yoong', ex('用', 'to use')),
          S('final', 'uan', '晚', 'wahn', 'uan is wahn. After j, q, x and y it is üan: yuan is yü-en', ex('关', 'to close'), { also: ['üan'] }),
          S('final', 'un', '春', 'wun', 'un is wun: really u-en. After j, q, x and y it is ün: yun', ex('问', 'to ask'), { also: ['ün'] }),
          S('final', 'uang', '黄', 'wahng', 'uang is wahng', ex('床', 'bed')),
        ],
      },
    ],
  };

  // The pinyin of the key words comes from app/pinyin.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
