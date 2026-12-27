// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Mandarin, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["营业中", null, "Open"],
    ["今天休息", null, "Closed today"],
    ["出口", null, "Exit"],
    ["洗手间", null, "Toilet"],
    ["药店", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Anna introduces herself", kind: "An introduction", lines: [
    ["你好！我叫安娜。", null, "Hello! My name is Anna."],
    ["我住在北京。", null, "I live in Beijing."],
    ["我三十岁，我是老师。", null, "I'm thirty, and I'm a teacher."],
    ["我结婚了，有两个孩子。", null, "I'm married and I have two children."],
    ["我喜欢音乐。", null, "I like music."],
  ], questions: [
    ["How old is Anna?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["你好！对不起，我迟到了。", null, "Hi! Sorry, I'm late."],
    ["雨下得很大。", null, "It's raining a lot."],
    ["我在公交车上。", null, "I'm on the bus."],
    ["我十分钟后到咖啡馆。", null, "I'll be at the café in ten minutes."],
    ["我很饿！回头见！", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["请去市场。", null, "Please go to the market."],
    ["我们需要面包、牛奶和鸡蛋。", null, "We need bread, milk and eggs."],
    ["还要两斤西红柿。", null, "And a kilo of tomatoes."],
    ["不要买鱼，太贵了。", null, "Don't buy fish: it's too expensive."],
    ["谢谢！晚上见。", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Shanghai", kind: "A message", lines: [
    ["你好！我现在在上海。", null, "Hi! I'm in Shanghai now."],
    ["我第一次来这里，很漂亮。", null, "This is my first time here, and it's very beautiful."],
    ["昨天我去了博物馆。", null, "Yesterday I went to the museum."],
    ["菜很好吃，也很便宜。", null, "The food is very good, and it's cheap."],
    ["明天下雨，所以我在酒店。", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["我想你！", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["你好，宝贝！你今天怎么样？", null, "Hello, my dear! How are you today?"],
    ["妈妈说你发烧了。", null, "Your mum says you have a fever."],
    ["多喝茶，多睡觉。", null, "Drink tea and sleep a lot."],
    ["明天不要去上班。", null, "Don't go to work tomorrow."],
    ["我为你祷告。", null, "I'm praying for you."],
    ["祝你早日康复！愿上帝祝福你！", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["有一天，丽丽去市场。", null, "One day Li Li went to the market."],
    ["突然，她说：\"我的钱包在哪里？\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["她很担心。", null, "She was very worried."],
    ["一个男人说：\"这是你的钱包吗？\"", null, "A man said: “Is this your wallet?”"],
    ["\"是的！谢谢！\"丽丽说。", null, "“Yes! Thank you!” said Li Li."],
    ["最后她很开心。\"感谢上帝！\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Li Li go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
