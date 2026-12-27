# Learn Mandarin by Ear

*用耳朵学中文*

A free, audio-first course in **Mandarin Chinese** (普通话, as spoken in mainland China, written in
simplified characters) for English speakers. It works like Pimsleur and Anki combined: **you learn by
listening and speaking, with no reading required at the start**. And because Mandarin lives or dies by
its tones, **the tones are trained from the first day**.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear: the same method and engine, adapted for Mandarin. Thai is a tonal language too, and
the Thai course's tone tools (the tone chart, the tone drills, tone colours) have been rebuilt for
Mandarin's four tones.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **Every day, a few minutes: Listen › Hear the tone.** Name the tone you hear.
4. **From the first week: Letters.** Pinyin, the spelling of Chinese sounds, and the tone chart.

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## The tones

Every syllable of Mandarin has one of four tones, or is light: *mā* 妈 mother, *má* 麻 hemp, *mǎ* 马
horse, *mà* 骂 to scold. The course treats the tone as part of every word:

- **Colour.** Every pinyin syllable, everywhere in the app, is in its tone's colour, the colours many
  Chinese dictionaries use: 1st red, 2nd green, 3rd blue, 4th purple, light grey. In the tone tools the
  characters are coloured too. Each tone also has a little drawing of its pitch.
- **Listen › Hear the tone** (the main tone drill): name the tone of a word; name both tones of a
  two-syllable word (the 20 tone pairs are where tones really live); or pick which of two to four words
  you heard, when only the tone is different (*mǎi* to buy / *mài* to sell; *shuì jiào* to sleep / *shuǐ
  jiǎo* dumplings). Get it wrong and you hear your answer and the right one side by side. Scores are
  kept per tone, so the tone you miss comes up more.
- **Letters › Tones**: the four tones, a tone chart (*ma*, *ba*, *shi*, *tang* in every tone), twelve
  sets of words that differ only in tone, and the tone changes: two third tones (*nǐ hǎo* is said *ní
  hǎo*), the half third tone, 不 *bù / bú*, 一 *yī / yí / yì*, and light syllables. Plus a drill for
  reading the tone marks.
- **Tap any word** in the follow-along text: the word card takes it apart syllable by syllable (initial
  + final + tone) and says how the tone moves.

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (Chinese → English, trains the ear) and *How do you say…?* (English →
  Chinese, trains the mouth). Due cards come back just before you'd forget them.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Li Ming and
  Wang Fang ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up
  from its end, saying the line before you hear it, lines coming back at growing intervals, and the
  conversation again at the end.
- **Letters** teaches pinyin ([app/letters.js](app/letters.js)): the four tones, the initials (*b p m f
  … zh ch sh r, z c s, j q x*), the buzzing *i* of *zi* and *shi*, and the finals (*ai*, *ang*, *iao*,
  *üe*…), each with a key word and what to do with your mouth. **Read** shows phrases you already know
  by ear, in characters only, to read aloud.
- **Listen** is practice the app marks for you, nothing self-rated: the tones (above), sound pairs (*zh*
  / *z*, *q* / *ch*, *x* / *sh*, *u* / *ü*, *-n* / *-ng*, *b* / *p*) and new sentences made only of words
  you know.
- **Word families** (Words › Families): words that share a character. 电 electric: 电话 a phone
  (electric speech), 电影 a film (electric shadows), 电视 television. Tapping a word also shows how its
  characters are built: 好 good is a woman and a child, 妈 mother is a woman plus 马 *mǎ* for the sound.
- **Songs:** a tone chant (*mā má mǎ mà*), 两只老虎 (Two tigers, the traditional children's song), a
  counting chant, and Psalm 23:1–2 in the Chinese Union Version (1919).
- **Follow along:** while Chinese plays, the characters and the pinyin are shown with the word being
  spoken lit up. Tap a word to hear it on its own and see what it means.

### Pinyin

The pinyin of every text is made by `tools/make_pinyin.py` (with
[pypinyin](https://github.com/mozillazg/python-pinyin), which reads each character from the words around
it), checked by hand, and stored in `app/pinyin.js`. One syllable per character, separated by spaces, so
each syllable lines up with its character. Readings that were wrong, and syllables that are light in
everyday speech (*xiè xie*, *péng you*, *dōng xi*), are fixed in the `FIX` table in that tool. 一 and 不
are written with the tone they are said with (*bú shì*, *yí gè*, *yì qǐ*), as learners' books do; two
third tones in a row are written as they always are in pinyin (*nǐ hǎo*), and the Tones page teaches the
change.

### The voices

The computer voices are Microsoft's Mandarin neural voices, Yunyang (called Li Ming here) and Xiaoxiao
(Wang Fang), made with [edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). They
say the tones well. Recordings by native speakers are better still, and the app is built for them: see
below.

### Native speaker audio

Wherever a native speaker has recorded a phrase, the app plays their recording instead of the computer
voice (learners can turn this off under More › Settings). Record on [record.html](record.html); the
steps are in [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **The engine** works for Mandarin: tones in colour everywhere, tone drills, computer voices (Li Ming
  and Wang Fang), follow-along characters and pinyin, native speaker audio, sync between devices.
- **A1, Units 1 to 30:** hello, getting by, numbers, money, want / have / can, question words, the café,
  food, the market, directions, getting around, arriving, the hotel, about you, family, free time, days,
  telling the time, weather, feelings, health, the phone (and WeChat), the city, faith, reactions, home,
  problems, opinions, work, describing things.
- **A2, Units 31 to 36:** what happened (了 and 过), what will happen, doing it now (在), comparing (比),
  and / but / because, telling a story.
- **Letters:** pinyin in 8 groups (59 cards), the Tones page, Sounds and Read, a printable pinyin chart.
  **Listen:** Hear the tone, 14 sound pairs, new sentences in 36 sets. 9 word families and 50 character
  stories; four songs.

Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Mandarin the engine needs: codes, voices, pinyin
app/pinyin.js           the pinyin of every text (made by tools/make_pinyin.py)
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          pinyin and the four tones, for the Letters tab
app/tones.js            the tone chart, tone sets, tone changes and sound pairs
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        how characters are built, and the word families (Words › Families)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions and the tone tools (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`, in characters, with Chinese punctuation:

```js
I('want-tea', 'I want tea', '我要茶。'),
```

Then:

```sh
pip install edge-tts pypinyin
python tools/make_pinyin.py         # pinyin for the new phrase: check it, fix it in FIX if wrong
node tools/check_course.js          # catch mistakes: one syllable per character, real pinyin, duplicates
python tools/generate_audio.py      # computer voices for every new phrase
python tools/make_pinyin.py         # again: pinyin for the single words the voices said
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
