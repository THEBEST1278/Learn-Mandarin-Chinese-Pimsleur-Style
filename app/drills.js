// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Chinese, pinyin, meaning]   (pinyin: null, from app/pinyin.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['晚上好！你好吗？', 'Good evening! How are you?'], ['我很好，谢谢你。', "I'm fine, thank you."], ['大家早上好！', 'Good morning, everyone!'], ['谢谢，明天见！', 'Thanks, see you tomorrow!']),
  S('getting-by', ['对不起，我不知道。', "Sorry, I don't know."], ['我听不懂中文。', "I don't understand Chinese."], ['你会说中文吗？', 'Do you speak Chinese?'], ['请再说一遍，谢谢。', 'Please say it again, thank you.']),
  S('numbers', ['我二十岁。', "I'm twenty."], ['你十岁了吗？', 'Are you ten?'], ['两个人', 'Two people.'], ['我四十五岁。', "I'm forty-five."]),
  S('money', ['三十块钱。', "It's thirty yuan."], ['这个很便宜。', 'This one is cheap.'], ['我没有现金。', "I don't have cash."], ['一百块？太贵了！', "A hundred yuan? That's too expensive!"]),
  S('want-have-can', ['我不要茶，谢谢。', "I don't want tea, thanks."], ['你有水吗？', 'Do you have water?'], ['我想喝水。', "I'd like to drink water."], ['我需要钱。', 'I need money.']),
  S('question-words', ['你去哪里？', 'Where are you going?'], ['这是谁？', 'Who is this?'], ['你为什么学中文？', 'Why are you learning Chinese?'], ['你要哪个？', 'Which one do you want?']),
  S('cafe', ['我要一杯茶。', "I'd like a cup of tea."], ['咖啡很好喝。', 'The coffee is good.'], ['我要热水。', "I'd like hot water."], ['不要牛奶，谢谢。', 'No milk, thanks.']),
  S('food', ['我喜欢吃面条。', 'I like eating noodles.'], ['我不吃鱼。', "I don't eat fish."], ['饺子很好吃！', 'The dumplings are delicious!'], ['我吃饱了，谢谢。', "I'm full, thank you."]),
  S('market', ['给我三个苹果。', 'Give me three apples.'], ['你们卖香蕉吗？', 'Do you sell bananas?'], ['我要那个大的。', 'I want that big one.'], ['水果很便宜。', 'The fruit is cheap.']),
  S('directions', ['酒店在哪里？', 'Where is the hotel?'], ['往右拐，然后一直走。', 'Turn right, then go straight on.'], ['很远吗？', 'Is it very far?'], ['银行在那里。', 'The bank is over there.']),
  S('transport', ['我坐地铁去。', "I'm going by subway."], ['我明天去上海。', "I'm going to Shanghai tomorrow."], ['两张票，谢谢。', 'Two tickets, please.'], ['我坐飞机去北京。', "I'm flying to Beijing."]),
  S('airport', ['我从英国来。', "I'm coming from Britain."], ['我住一个星期。', "I'm staying a week."], ['我的行李在这里。', 'My luggage is here.'], ['这是你的护照吗？', 'Is this your passport?']),
  S('hotel', ['我住三个晚上。', "I'm staying three nights."], ['房间很好。', 'The room is very nice.'], ['空调坏了。', 'The air conditioning is broken.'], ['我今天退房。', "I'm checking out today."]),
  S('about-you', ['我是中国人。', "I'm Chinese."], ['我住在北京。', 'I live in Beijing.'], ['你是老师吗？', 'Are you a teacher?'], ['我不是学生。', "I'm not a student."]),
  S('family', ['我有两个姐姐。', 'I have two older sisters.'], ['我妈妈是老师。', 'My mum is a teacher.'], ['你有哥哥吗？', 'Do you have an older brother?'], ['我没有孩子。', "I don't have children."]),
  S('free-time', ['我喜欢唱歌。', 'I like singing.'], ['我不喜欢打篮球。', "I don't like playing basketball."], ['我们去看电影吧。', "Let's go and see a film."], ['我周末很忙。', "I'm busy at the weekend."]),
  S('days', ['明天星期五。', 'Tomorrow is Friday.'], ['昨天星期天。', 'Yesterday was Sunday.'], ['星期六见！', 'See you on Saturday!'], ['下个星期我去北京。', "Next week I'm going to Beijing."]),
  S('telling-time', ['现在八点半。', "It's half past eight."], ['我们九点见。', "Let's meet at nine."], ['下午两点。', 'Two in the afternoon.'], ['我等你十分钟。', "I'll wait for you ten minutes."]),
  S('weather', ['今天很冷。', "It's cold today."], ['明天下雨。', 'It will rain tomorrow.'], ['夏天很热。', "Summer is hot."], ['今天是晴天。', "It's sunny today."]),
  S('feelings', ['我有点累。', "I'm a bit tired."], ['你饿了吗？', 'Are you hungry?'], ['我今天很高兴。', "I'm very happy today."], ['别担心，我没事。', "Don't worry, I'm OK."]),
  S('health', ['孩子生病了。', 'The child is ill.'], ['我要去医院。', 'I need to go to the hospital.'], ['我需要药。', 'I need medicine.'], ['我肚子很疼。', 'My stomach really hurts.']),
  S('phone', ['我没有微信。', "I don't have WeChat."], ['明天给我打电话。', 'Call me tomorrow.'], ['你的手机号码是多少？', "What's your mobile number?"], ['我给你发信息。', "I'll send you a message."]),
  S('city', ['上海很漂亮。', 'Shanghai is beautiful.'], ['公园在哪里？', 'Where is the park?'], ['我们去超市吧。', "Let's go to the supermarket."], ['这个饭店很好。', 'This restaurant is very good.']),
  S('faith', ['我相信上帝。', 'I believe in God.'], ['上帝爱我们。', 'God loves us.'], ['我们一起祷告吧。', "Let's pray together."], ['教堂在那里。', 'The church is over there.']),
  S('reactions', ['真的？太好了！', 'Really? Great!'], ['我不同意。', "I don't agree."], ['可能是。', 'Maybe it is.'], ['当然可以！', 'Of course you can!']),
  S('home', ['请喝茶。', 'Please have some tea.'], ['厨房在哪里？', 'Where is the kitchen?'], ['这是我的房子。', 'This is my house.'], ['请坐这里。', 'Please sit here.']),
  S('problems', ['我的护照丢了。', "I've lost my passport."], ['小心，很烫！', "Careful, it's very hot!"], ['我们迷路了。', "We're lost."], ['没有问题。', 'No problem.']),
  S('opinions', ['中文很有意思。', 'Chinese is very interesting.'], ['这个不太难。', "This isn't too hard."], ['我觉得很好。', 'I think it is very good.'], ['你觉得这个怎么样？', 'What do you think of this?']),
  S('work', ['我在银行工作。', 'I work at a bank.'], ['今天我要加班。', 'Today I have to work late.'], ['我的老板很好。', 'My boss is very nice.'], ['我们下午开会。', "We have a meeting in the afternoon."]),
  S('describing', ['这个太大了。', 'This one is too big.'], ['他很高。', 'He is very tall.'], ['我喜欢红色。', 'I like red.'], ['我的手机很旧。', 'My phone is very old.']),
  S('past', ['我买了一个手机。', 'I bought a phone.'], ['他没来。', "He didn't come."], ['我去过北京。', "I've been to Beijing."], ['你吃了吗？', 'Have you eaten?']),
  S('future', ['明天要下雪了。', "It's going to snow tomorrow."], ['我打算去上海。', "I'm planning to go to Shanghai."], ['我们快到了。', "We're almost there."], ['明年我要学中文。', "Next year I'm going to learn Chinese."]),
  S('doing-now', ['他在睡觉。', 'He is sleeping.'], ['我在看书。', "I'm reading."], ['你在等谁？', 'Who are you waiting for?'], ['妈妈在做饭。', 'Mum is cooking.']),
  S('comparing', ['北京比上海冷。', 'Beijing is colder than Shanghai.'], ['我最喜欢饺子。', 'I like dumplings best.'], ['这个跟那个一样。', 'This one is the same as that one.'], ['中文比英语难。', 'Chinese is harder than English.']),
  S('connectors', ['我和你一起去。', "I'll go with you."], ['他也是老师。', 'He is a teacher too.'], ['你要水还是茶？', 'Do you want water or tea?'], ['我很累，但是很高兴。', "I'm tired, but happy."]),
  S('story', ['去年我去了北京。', 'Last year I went to Beijing.'], ['我们爬了山。', 'We climbed a mountain.'], ['然后我们吃了饭。', 'Then we ate.'], ['我交了一个朋友。', 'I made a friend.']),
];

// The pinyin comes from app/pinyin.js (app/lang.js: romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
