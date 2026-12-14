"""Write app/pinyin.js: the pinyin, with tone marks, of every Chinese text in the course.

    pip install pypinyin
    python tools/make_pinyin.py

One syllable per character, separated by spaces; punctuation is kept (as , . ! ?) after its syllable.
pypinyin chooses the reading of a character from the words around it (行 in 银行 is háng, in 不行
xíng). Where it is wrong, or a syllable is light (neutral tone) in everyday speech, FIX below says
what it should be: the longest word that matches wins. Keep FIX up to date when a review finds a
wrong reading (docs/REVIEW.md).

The tones are written the way the words are said, with one exception:
  - 一 and 不 are written with the tone they are said with: 不是 bú shì, 一个 yí gè, 一天 yì tiān.
    Learners' books do the same, because the change is easy to hear and to predict.
  - Two third tones in a row are written as third tones (你好 nǐ hǎo) though the first is said as a
    second (ní hǎo), the way pinyin is always written. The Tones page explains it.
Spoken words that the voices treat as one (app/audio-timing.js) are added too, so every tapped word
has its pinyin.
"""
import hashlib
import json
import pathlib
import re
import subprocess

from pypinyin import Style, lazy_pinyin, load_phrases_dict

ROOT = pathlib.Path(__file__).resolve().parent.parent
HAN = re.compile(r'[㐀-鿿]')

# Readings pypinyin gets wrong, or that are light (neutral tone) in everyday Mandarin.
FIX = {
    '地方': 'dì fang', '东西': 'dōng xi', '朋友': 'péng you', '喜欢': 'xǐ huan', '认识': 'rèn shi',
    '什么': 'shén me', '时候': 'shí hou', '怎么': 'zěn me', '衣服': 'yī fu', '先生': 'xiān sheng',
    '太太': 'tài tai', '便宜': 'pián yi', '漂亮': 'piào liang', '舒服': 'shū fu', '告诉': 'gào su',
    '名字': 'míng zi', '谢谢': 'xiè xie', '客气': 'kè qi', '觉得': 'jué de', '休息': 'xiū xi',
    '知道': 'zhī dao', '事情': 'shì qing', '麻烦': 'má fan', '清楚': 'qīng chu', '暖和': 'nuǎn huo',
    '凉快': 'liáng kuai', '舒服': 'shū fu', '明白': 'míng bai', '意思': 'yì si', '东边': 'dōng bian',
    '西边': 'xī bian', '南边': 'nán bian', '北边': 'běi bian', '里边': 'lǐ bian', '外边': 'wài bian',
    '前边': 'qián bian', '后边': 'hòu bian', '左边': 'zuǒ bian', '右边': 'yòu bian', '旁边': 'páng biān',
    '这边': 'zhè bian', '那边': 'nà bian', '哪边': 'nǎ bian', '早上': 'zǎo shang', '晚上': 'wǎn shang',
    '一下': 'yí xià', '看看': 'kàn kan', '试试': 'shì shi', '想想': 'xiǎng xiang', '听听': 'tīng ting',
    '等等': 'děng deng', '爸爸': 'bà ba', '妈妈': 'mā ma', '哥哥': 'gē ge', '姐姐': 'jiě jie',
    '弟弟': 'dì di', '妹妹': 'mèi mei', '爷爷': 'yé ye', '奶奶': 'nǎi nai', '孩子': 'hái zi',
    '儿子': 'ér zi', '桌子': 'zhuō zi', '椅子': 'yǐ zi', '杯子': 'bēi zi', '筷子': 'kuài zi',
    '包子': 'bāo zi', '饺子': 'jiǎo zi', '房子': 'fáng zi', '鞋子': 'xié zi', '帽子': 'mào zi',
    '个子': 'gè zi', '日子': 'rì zi', '本子': 'běn zi', '盘子': 'pán zi', '肚子': 'dù zi',
    '头发': 'tóu fa', '眼睛': 'yǎn jing', '耳朵': 'ěr duo', '鼻子': 'bí zi', '嘴巴': 'zuǐ ba',
    '舌头': 'shé tou', '石头': 'shí tou', '馒头': 'mán tou', '里头': 'lǐ tou', '外头': 'wài tou',
    '萝卜': 'luó bo', '豆腐': 'dòu fu', '葡萄': 'pú tao', '月亮': 'yuè liang', '太阳': 'tài yáng',
    '学生': 'xué sheng', '医生': 'yī shēng', '丈夫': 'zhàng fu', '大夫': 'dài fu', '师傅': 'shī fu',
    '生意': 'shēng yi', '关系': 'guān xi', '已经': 'yǐ jīng', '打扰': 'dǎ rǎo', '对不起': 'duì bu qǐ',
    '没关系': 'méi guān xi', '起来': 'qǐ lai', '回来': 'huí lai', '出来': 'chū lai', '进来': 'jìn lai',
    '过来': 'guò lai', '回去': 'huí qu', '出去': 'chū qu', '进去': 'jìn qu', '上去': 'shàng qu',
    '下来': 'xià lai', '看见': 'kàn jiàn', '听见': 'tīng jiàn', '不客气': 'bú kè qi', '别客气': 'bié kè qi',
    '吃饭': 'chī fàn', '银行': 'yín háng', '不行': 'bù xíng', '行李': 'xíng li', '还是': 'hái shi',
    '还有': 'hái yǒu', '还没': 'hái méi', '都是': 'dōu shì', '长城': 'cháng chéng', '长大': 'zhǎng dà',
    '音乐': 'yīn yuè', '快乐': 'kuài lè', '可乐': 'kě lè', '睡觉': 'shuì jiào', '觉得': 'jué de',
    '得到': 'dé dào', '应该': 'yīng gāi', '一样': 'yí yàng', '一起': 'yì qǐ', '一点': 'yì diǎn',
    '一些': 'yì xiē', '一直': 'yì zhí', '一共': 'yí gòng', '一定': 'yí dìng', '一会': 'yí huì',
    '星期一': 'xīng qī yī', '第一': 'dì yī', '十一': 'shí yī', '一月': 'yī yuè', '一号': 'yī hào',
    '唯一': 'wéi yī', '统一': 'tǒng yī', '看一看': 'kàn yi kàn', '想一想': 'xiǎng yi xiǎng',
    '试一试': 'shì yi shì', '听一听': 'tīng yi tīng', '等一等': 'děng yi děng', '好不好': 'hǎo bu hǎo',
    '是不是': 'shì bu shì', '要不要': 'yào bu yào', '有没有': 'yǒu méi yǒu', '对不对': 'duì bu duì',
    '去不去': 'qù bu qù', '能不能': 'néng bu néng', '可不可以': 'kě bu kě yǐ', '喝不喝': 'hē bu hē',
    '会不会': 'huì bu huì', '来不来': 'lái bu lái', '忙不忙': 'máng bu máng', '贵不贵': 'guì bu guì',
    '累不累': 'lèi bu lèi', '饿不饿': 'è bu è', '冷不冷': 'lěng bu lěng', '热不热': 'rè bu rè',
    '好吃': 'hǎo chī', '好看': 'hǎo kàn', '好听': 'hǎo tīng', '好玩': 'hǎo wán', '爱好': 'ài hào',
    '中文': 'zhōng wén', '为什么': 'wèi shén me', '因为': 'yīn wèi', '为了': 'wèi le', '成为': 'chéng wéi',
    '作为': 'zuò wéi', '认为': 'rèn wéi', '以为': 'yǐ wéi', '了解': 'liǎo jiě', '多少': 'duō shao',
    '厉害': 'lì hai', '聪明': 'cōng ming', '漂亮': 'piào liang', '高兴': 'gāo xìng', '兴趣': 'xìng qù',
    '大家': 'dà jiā', '人家': 'rén jia', '工夫': 'gōng fu', '功夫': 'gōng fu', '豆浆': 'dòu jiāng',
    '咖啡': 'kā fēi', '一会儿': 'yí huìr', '这儿': 'zhèr', '那儿': 'nàr', '哪儿': 'nǎr',
    '的话': 'de huà', '的时候': 'de shí hou', '得很': 'de hěn', '了吗': 'le ma', '着呢': 'zhe ne',
    '睡着': 'shuì zháo', '喝着': 'hē zhe', '看着': 'kàn zhe', '坐着': 'zuò zhe', '站着': 'zhàn zhe',
    '和平': 'hé píng', '暖和': 'nuǎn huo', '暗': 'àn', '参加': 'cān jiā', '差不多': 'chà bu duō',
    '出差': 'chū chāi', '相信': 'xiāng xìn', '照相': 'zhào xiàng', '头疼': 'tóu téng', '头痛': 'tóu tòng',
    '重要': 'zhòng yào', '重新': 'chóng xīn', '数学': 'shù xué', '少年': 'shào nián', '教书': 'jiāo shū',
    '老师': 'lǎo shī', '上帝': 'shàng dì', '弥赛亚': 'mí sài yà', '耶和华': 'yē hé huá', '耶稣': 'yē sū',
    '喜乐': 'xǐ lè', '平安': 'píng ān', '祷告': 'dǎo gào', '教会': 'jiào huì', '教堂': 'jiào táng',
    '圣经': 'shèng jīng', '阿们': 'ā men', '哈利路亚': 'hā lì lù yà', '牧者': 'mù zhě',
    '多长': 'duō cháng', '妻子': 'qī zi', '哇': 'wā', '窗户': 'chuāng hu', '电子': 'diàn zǐ',
    '怪不得': 'guài bu de', '马马虎虎': 'mǎ mǎ hū hū', '去过': 'qù guo', '下个': 'xià ge', '谁': 'shéi',
    '加个': 'jiā ge', '两个': 'liǎng gè', '两只': 'liǎng zhī', '跑得': 'pǎo de', '说得': 'shuō de',
    '数一数': 'shǔ yi shǔ',
}
# Readings for a character said on its own (in a longer word it may read differently).
ALONE = {'子': 'zǐ', '兴': 'xìng', '数': 'shǔ', '长': 'cháng', '了': 'le', '还': 'hái', '得': 'de', '地': 'dì', '的': 'de'}

load_phrases_dict({w: [[s] for s in p.split()] for w, p in FIX.items() if len(w) == len(p.split())})

TONE_OF = {c: t for t, cs in enumerate(['', 'āēīōūǖ', 'áéíóúǘ', 'ǎěǐǒǔǚ', 'àèìòùǜ']) for c in cs}
PUNCT = {'，': ',', '。': '.', '！': '!', '？': '?', '、': ',', '：': ':', '；': ';', '…': '…', '“': '"', '”': '"', '「': '"', '」': '"', '《': '"', '》': '"'}


def tone(s):
    for c in s:
        if c in TONE_OF:
            return TONE_OF[c]
    return 0


def sandhi(chars, syl):
    """一 and 不, written with the tone they are said with (see the top of this file)."""
    han = [i for i, c in enumerate(chars) if HAN.match(c)]
    for k, i in enumerate(han):
        c = chars[i]
        if c not in '一不' or syl[k] in ('yi', 'bu'):  # light, as in 看一看, 好不好: keep
            continue
        nxt = syl[k + 1] if k + 1 < len(han) and han[k + 1] == i + 1 else None
        prev = chars[i - 1] if i else ''
        if c == '不':
            syl[k] = 'bú' if nxt and tone(nxt) == 4 else 'bù'
        else:
            nchar = chars[i + 1] if i + 1 < len(chars) else ''
            if not nxt or (prev and prev in '第十期') or (nchar and nchar in '月号零一二三四五六七八九十'):
                syl[k] = 'yī'
            elif tone(nxt) in (4, 0):
                syl[k] = 'yí'
            else:
                syl[k] = 'yì'
    return syl


def pinyin_of(text):
    chars = list(text)
    han = ''.join(c for c in chars if HAN.match(c))
    # pypinyin reads runs of Chinese, so the words around each character count.
    syl = []
    for run in re.findall(r'[㐀-鿿]+', text):
        got = lazy_pinyin(run, style=Style.TONE, neutral_tone_with_five=False)
        # a reading of several characters at once (erhua in FIX: 哪儿 nǎr): split back per character
        out = []
        for s in got:
            out.extend(s.split())
        syl.extend(out)
    # FIX words that pypinyin does not take as phrases (and erhua: one syllable for two characters)
    done = [False] * len(han)
    for w, p in sorted(FIX.items(), key=lambda x: -len(x[0])):
        parts = p.split()
        if len(parts) != len(w):
            continue
        start = 0
        while True:
            at = han.find(w, start)
            if at < 0:
                break
            if not any(done[at:at + len(w)]):  # a longer word already fixed these: it wins
                syl[at:at + len(w)] = parts
                done[at:at + len(w)] = [True] * len(w)
            start = at + 1
    if han in ALONE:
        syl = [ALONE[han]]
    syl = sandhi(chars, syl)
    out, k = [], 0
    for c in chars:
        if HAN.match(c):
            out.append(syl[k])
            k += 1
        elif c in PUNCT or c in ',.!?:;':
            if out:
                out[-1] += PUNCT.get(c, c)
        elif c.isdigit() or c.isalpha():
            out.append(c)
    return ' '.join(out)


def main():
    texts = json.loads(subprocess.check_output(['node', str(ROOT / 'tools' / 'han-strings.js')], encoding='utf-8'))
    timing = ROOT / 'app' / 'audio-timing.js'
    if timing.exists():  # the single words the voices say (generate_audio.py: spoken_words)
        src = timing.read_text(encoding='utf-8')
        data = json.loads(src[src.index('{'):src.rindex('}') + 1])
        for t in list(texts):
            for flat in data.get(hashlib.sha1(t.encode('utf-8')).hexdigest()[:10], {}).values():
                ends, prev = flat[2::4], 0
                if not ends or any(e <= 0 for e in ends):
                    continue
                for i, end in enumerate(ends):
                    w = ''.join(HAN.findall(t[prev:len(t) if i == len(ends) - 1 else end]))
                    prev = end
                    if w:
                        texts.append(w)
    table = {t: pinyin_of(t) for t in sorted(set(texts))}
    src = ('// Generated by tools/make_pinyin.py: the pinyin of every Chinese text in the course.\n'
           '(function () {\n  const P = {\n'
           + ''.join(f'    {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False)},\n' for k, v in table.items())
           + '  };\n'
           "  if (typeof window !== 'undefined') window.PINYIN = P;\n"
           "  if (typeof module !== 'undefined') module.exports = P;\n})();\n")
    (ROOT / 'app' / 'pinyin.js').write_text(src, encoding='utf-8')
    print(f'{len(table)} texts')


if __name__ == '__main__':
    main()
