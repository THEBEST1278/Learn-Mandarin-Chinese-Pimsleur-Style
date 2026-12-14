// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Chinese characters are built from pieces. Many are little pictures (人 a person, 木 a tree, 日 the
// sun); most are a meaning piece plus a sound piece (妈, mother = 女 woman + 马 mǎ for the sound); and
// most words are two characters that each mean something (电话, a phone = electric + speech).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Chinese, pinyin, meaning of the piece on its own]
//          (pinyin: null, from app/pinyin.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The stories of the characters are the ones Chinese teachers tell; for some, scholars know an older,
// more complicated history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  '好': { en: 'good', parts: [['女', null, 'a woman'], ['子', null, 'a child']], note: 'A woman with a child: good.' },
  '你好': { en: 'hello', parts: [['你', null, 'you'], ['好', null, 'good']], note: 'You good: the most common greeting. 您好 with the polite you.' },
  '您': { en: 'you (polite)', parts: [['你', null, 'you'], ['心', null, 'the heart']], note: 'You, with the heart underneath: you, said with respect.' },
  '你': { en: 'you', parts: [['人', null, 'a person (written 亻 on the left)'], ['尔', null, 'you (old)']] },
  '他': { en: 'he, him', parts: [['人', null, 'a person (亻)'], ['也', null, 'also']], note: '她, she, has 女, a woman, in place of the person. Both are said tā.' },
  '她': { en: 'she, her', parts: [['女', null, 'a woman'], ['也', null, 'also']] },
  '们': { en: '(more than one person)', parts: [['人', null, 'a person (亻)'], ['门', null, 'mén, for the sound']], note: 'After a person word: 我们 we, 你们 you all, 他们 they.' },
  '我们': { en: 'we, us', parts: [['我', null, 'I'], ['们', null, 'more than one']] },
  '妈妈': { en: 'mum', parts: [['女', null, 'a woman'], ['马', null, 'mǎ, for the sound']], note: 'Many characters are built like this: a piece for the meaning and a piece for the sound. 吗 (the question ma) has 口, a mouth; 骂 (to scold) has two mouths.' },
  '吗': { en: '(makes a question)', parts: [['口', null, 'a mouth'], ['马', null, 'mǎ, for the sound']], note: 'A mouth piece is a sign of a sound word: 吗, 吧, 呢, 喝, 吃.' },
  '吃': { en: 'to eat', parts: [['口', null, 'a mouth'], ['乞', null, 'to beg']] },
  '喝': { en: 'to drink', parts: [['口', null, 'a mouth'], ['曷', null, 'hé, for the sound']] },
  '明天': { en: 'tomorrow', parts: [['明', null, 'bright, next'], ['天', null, 'a day; the sky']], note: '明, bright, is 日 the sun next to 月 the moon. 今天, today, is this day; 昨天, yesterday, the day gone by.' },
  '今天': { en: 'today', parts: [['今', null, 'now, this'], ['天', null, 'a day']] },
  '中国': { en: 'China', parts: [['中', null, 'the middle'], ['国', null, 'a country']], note: '中 is a line through the middle of a box. 国 is jade, 玉, inside borders, 囗: a country.' },
  '中文': { en: 'Chinese (the language)', parts: [['中', null, 'middle, China'], ['文', null, 'writing, language']], note: '英文 is English, 法文 French.' },
  '中国人': { en: 'a Chinese person', parts: [['中国', null, 'China'], ['人', null, 'a person']], note: 'Country + 人: 美国人 an American (美国 the beautiful country), 英国人 a British person (英国 the brave country).' },
  '美国': { en: 'America', parts: [['美', null, 'beautiful'], ['国', null, 'a country']], note: '美 sounds like the start of America: měi.' },
  '北京': { en: 'Beijing', parts: [['北', null, 'north'], ['京', null, 'a capital']], note: 'The northern capital. 南京, Nanjing, is the southern capital.' },
  '上海': { en: 'Shanghai', parts: [['上', null, 'on, up'], ['海', null, 'the sea']], note: 'On the sea.' },
  '电话': { en: 'a phone', parts: [['电', null, 'electric'], ['话', null, 'speech, words']], note: 'Electric speech. 电影, a film, is electric shadows; 电视, television, electric seeing; 电脑, a computer, an electric brain.' },
  '手机': { en: 'a mobile phone', parts: [['手', null, 'a hand'], ['机', null, 'a machine']], note: 'A hand machine.' },
  '飞机': { en: 'a plane', parts: [['飞', null, 'to fly'], ['机', null, 'a machine']], note: 'A flying machine. 机场, an airport, is the machine field.' },
  '火车': { en: 'a train', parts: [['火', null, 'fire'], ['车', null, 'a cart, a vehicle']], note: 'A fire cart, from the days of steam.' },
  '出租车': { en: 'a taxi', parts: [['出租', null, 'to rent out'], ['车', null, 'a vehicle']] },
  '东西': { en: 'a thing, stuff', parts: [['东', null, 'east'], ['西', null, 'west']], note: 'East and west, with a light xi: a thing. With xī in the first tone it is just east and west, as in 东边 and 西边.' },
  '大家': { en: 'everyone', parts: [['大', null, 'big'], ['家', null, 'a family, a home']], note: 'The big family.' },
  '家': { en: 'home, family', parts: [['宀', 'mián', 'a roof'], ['豕', 'shǐ', 'a pig']], note: 'A pig under a roof: a home, in old China.' },
  '安': { en: 'peace, calm', parts: [['宀', 'mián', 'a roof'], ['女', null, 'a woman']], note: 'A woman safe under a roof: peace. 平安, peace; 晚安, good night (evening peace).' },
  '休息': { en: 'to rest', parts: [['休', null, 'to rest: 人 a person leaning on 木 a tree'], ['息', null, 'breath']] },
  '男': { en: 'a man, male', parts: [['田', null, 'a field'], ['力', null, 'strength']], note: 'Strength in the fields.' },
  '看': { en: 'to look, to watch, to read', parts: [['手', null, 'a hand'], ['目', null, 'an eye']], note: 'A hand over the eyes, looking into the distance.' },
  '想': { en: 'to think; would like to', parts: [['相', null, 'each other'], ['心', null, 'the heart']], note: 'Chinese thinks with the heart: 想, 您, 爱 (love) and 意思 (meaning) all have 心 in them.' },
  '休': { en: 'to rest', parts: [['人', null, 'a person (亻)'], ['木', null, 'a tree']], note: 'A person leaning on a tree.' },
  '早': { en: 'early; morning', parts: [['日', null, 'the sun'], ['十', null, 'ten (here, a plant)']], note: 'The sun just over the plants: early morning.' },
  '谢谢': { en: 'thank you', parts: [['言', null, 'words, speech (written 讠 on the left)'], ['射', null, 'shè, for the sound']], note: '讠 is the sign of words about speaking: 说 to speak, 话 speech, 请 please, 语 a language.' },
  '说': { en: 'to speak, to say', parts: [['言', null, 'speech (讠)'], ['兑', null, 'duì, for the sound']] },
  '问': { en: 'to ask', parts: [['门', null, 'a door'], ['口', null, 'a mouth']], note: 'A mouth at the door: asking.' },
  '水果': { en: 'fruit', parts: [['水', null, 'water'], ['果', null, 'a fruit (a tree with fruit on top)']], note: 'Juicy fruit.' },
  '苹果': { en: 'an apple', parts: [['苹', null, 'píng, apple (with 艹, a plant)'], ['果', null, 'a fruit']] },
  '咖啡': { en: 'coffee', parts: [['咖', null, 'kā'], ['啡', null, 'fēi']], note: 'Borrowed for its sound: kāfēi. The 口 on each shows they are there for the sound.' },
  '马马虎虎': { en: 'so-so', parts: [['马', null, 'a horse'], ['虎', null, 'a tiger']], note: 'Horse horse, tiger tiger: careless, so-so. The story goes that a painter could not decide whether to paint a horse or a tiger.' },
  '漂亮': { en: 'beautiful, pretty', parts: [['漂', null, 'to float; to bleach'], ['亮', null, 'bright']] },
  '学生': { en: 'a student', parts: [['学', null, 'to learn'], ['生', null, 'to be born; a person, a scholar']], note: '学校, a school, is the learning place.' },
  '老师': { en: 'a teacher', parts: [['老', null, 'old; respected'], ['师', null, 'a master']] },
  '高兴': { en: 'happy, glad', parts: [['高', null, 'high'], ['兴', null, 'mood, spirits']], note: 'High spirits.' },
  '没关系': { en: "it doesn't matter", parts: [['没', null, 'there is not'], ['关系', null, 'a connection']], note: 'There is no connection: nothing to worry about.' },
  '不客气': { en: "you're welcome", parts: [['不', null, 'not'], ['客气', null, 'polite, formal']], note: "Don't be polite with me." },
  '上帝': { en: 'God', parts: [['上', null, 'above, on high'], ['帝', null, 'an emperor, a ruler']], note: 'The ruler on high.' },
  '星期': { en: 'a week', parts: [['星', null, 'a star'], ['期', null, 'a period of time']], note: 'The days are numbered from it: 星期一 Monday, 星期二 Tuesday… 星期天 Sunday.' },
};

// Families of words that share a character: once you know it, you can guess the word.
window.ROOTS = [
  { root: '人', en: 'a person', note: 'Country + 人: someone from there.', words: [['中国人', null, 'a Chinese person'], ['美国人', null, 'an American'], ['英国人', null, 'a British person']] },
  { root: '天', en: 'a day; the sky', words: [['今天', null, 'today'], ['明天', null, 'tomorrow'], ['昨天', null, 'yesterday'], ['天气', null, 'the weather'], ['星期天', null, 'Sunday'], ['春天', null, 'spring']] },
  { root: '电', en: 'electric', words: [['电话', null, 'a phone'], ['电影', null, 'a film'], ['电视', null, 'a television'], ['电子邮件', null, 'an email']] },
  { root: '车', en: 'a vehicle', words: [['火车', null, 'a train'], ['出租车', null, 'a taxi'], ['公交车', null, 'a bus']] },
  { root: '机', en: 'a machine', words: [['手机', null, 'a mobile phone'], ['飞机', null, 'a plane'], ['机场', null, 'an airport']] },
  { root: '好', en: 'good; nice to…', note: '好 + a verb: nice to do. 好吃, nice to eat; 好喝, nice to drink.', words: [['你好', null, 'hello'], ['好吃', null, 'tasty'], ['好喝', null, 'nice to drink'], ['好的', null, 'OK']] },
  { root: '学', en: 'to learn', words: [['学生', null, 'a student'], ['学校', null, 'a school'], ['学习', null, 'to study']] },
  { root: '中', en: 'the middle', words: [['中国', null, 'China'], ['中文', null, 'Chinese'], ['中国人', null, 'a Chinese person']] },
  { root: '星期', en: 'the days of the week', note: 'Numbered from Monday. Only Sunday is different: 星期天, the sky day.', words: [['星期一', null, 'Monday: day one'], ['星期二', null, 'Tuesday: day two'], ['星期三', null, 'Wednesday: day three'], ['星期六', null, 'Saturday: day six'], ['星期天', null, 'Sunday']] },
];

// The pinyin comes from app/pinyin.js (app/lang.js: romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
