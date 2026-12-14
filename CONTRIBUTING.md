# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Mandarin:** standard Mandarin (普通话) as people say it in mainland China today, in
  everyday situations, written in simplified characters. Avoid erhua (哪儿, 一点儿) in the main course: it
  makes two characters one syllable, and the pinyin no longer lines up with the characters. Use 哪里 and
  一点 instead.
- **Characters and punctuation:** no spaces between characters; Chinese punctuation (，。？！). Write
  numbers in characters (三十, not 30), so every one has its pinyin and tone.
- **Pinyin:** leave `rom` out; run `python tools/make_pinyin.py`, then read the new lines in
  `app/pinyin.js`. Wrong readings, and syllables that are light in everyday speech, go in its `FIX`
  table. Tones must be right: they are the hardest part of Mandarin, and learners copy what they see.
- **Notes:** a note can have Chinese in it; the Chinese voice says it. Don't write pinyin in a note (the
  English voice can't say it).
- **Check your work:** `node tools/check_course.js` catches duplicates, a syllable count that does not
  match the characters, pinyin that is not real pinyin and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
