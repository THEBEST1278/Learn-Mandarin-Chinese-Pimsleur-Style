# Checking the Mandarin: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in mainland China actually say it this way?** The course teaches everyday spoken
   Mandarin, not textbook Chinese. If people would say it differently, change it.
2. **The pinyin and the tones** in [app/pinyin.js](../app/pinyin.js). Tones matter most: learners copy
   them. Light (neutral) syllables too: is it *xiū xi* or *xiū xī*?
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a tone wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `python tools/make_pinyin.py`, `node tools/check_course.js` and
`python tools/generate_audio.py`. A wrong pinyin reading is fixed in the `FIX` table of
`tools/make_pinyin.py`.

Also worth a look:

- **Pinyin and the tones** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **The tone page** in [app/tones.js](../app/tones.js): the tone chart, the words that differ only in
  tone, the tone changes, and the sound pairs.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Character stories and families** in [app/etymology.js](../app/etymology.js): how characters are built.
- **Songs** in [app/songs.js](../app/songs.js): two chants written for the course, 两只老虎 and Psalm 23.
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `pay-bill` | 买单: or 结账? Which do people say in a café? |
| `to-drink-here` | 在这里喝: natural for "to have here"? |
| `cheaper` | 便宜一点，可以吗: what people say when bargaining? |
| `have-wifi`, `wifi-password` | 无线网: or do people just say WiFi? |
| `key` | 房卡 for a hotel key card? |
| `restaurant` | 饭店: or 餐厅 / 饭馆? |
| `bus` | 公交车: or 公共汽车? |
| `email` | 电子邮件: or 邮件 / 邮箱? |
| `thanks-host` | 谢谢你的招待: natural after a visit? |
| `the-end` | 完了 for "the end" of a story: or 讲完了? |
| `bored` | 我很无聊: natural for "I'm bored"? |
| `see-later` | 回头见: natural in mainland China? |
| `pinyin` | 一个 written yí gè, not yí ge: which do you prefer to see? |
| `tones` | The tone chart uses 拔 bá and 使 shǐ: are there more everyday words for those squares? |
| `psalm` | Psalm 23:1–2 as in the Chinese Union Version: please check against your Bible. |
