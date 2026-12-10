import json
from pathlib import Path
import random
import re

import requests

unknow_answer = [
    '我现在还不太明白这种垃圾呢！',
    '我有点看不懂你的意思呀，或许你可以问问小家园？',
    '其实我不太明白你的意思……',
    '抱歉哦，我现在的能力还不能够明白你在说什么垃圾，但我会加油的～'
]

with (Path(__file__).resolve().parent / 'ansdata/good_data.json').open(encoding='utf-8') as ans_list_json:
    all_datas = json.load(ans_list_json)

def trash(trash_name):

    if not trash_name:
        return random.choice(unknow_answer)

    trash_name1 = trash_name.replace("是什么垃圾", "").replace("是什么垃圾", "").replace("?", "").replace("？", "").replace(' ', '')

    trash_name2 = re.sub(u"([^\u4e00-\u9fa5\u0030-\u0039\u0041-\u005a\u0061-\u007a])", "", trash_name1)
    if not re.search(r'[\u4e00-\u9fa5]', trash_name2):
        return random.choice(unknow_answer)

    if trash_name in ["你", "浩浩", "你们", "那你"]:
        inter_answer = [
            '我这么聪明，怎么会是垃圾呢？',
            '我就是除了尬聊什么都不会的小垃圾，唉。',
            '好了，那你又是什么垃圾？',
            '你都这样问了，我无可奉告',
            '为啥又有人问我这个问题...',
            '我还能和你聊天，看来我也不是一无是处qwq',
            '嗯？我是垃圾？嘿嘿 那你装得下我嘛？',
            '我是不可回收垃圾呜呜呜，不要卖了我',
            '我这么机智，要说是也是高智商垃圾吧'
        ]
        return random.choice(inter_answer)
    if trash_name2 in ["我", "我们", "那我"]:
        inter_answer = [
            '你这么聪明，怎么会是垃圾呢？',
            '你看起来不像来自地球，不会是太空垃圾吧？',
            '你这么机智，要说是也是高智商垃圾吧',
            '你这么瘦，看起来被啃过一样~ 不会是厨余垃圾八~',
            '没想到这个世界上居然会有人像我一样承认自己是垃圾',
            '我不想告诉你真相，怕你伤心'
        ]
        return random.choice(inter_answer)
    if trash_name2 in ["群主", "楼上", "欣芝"]:
        inter_answer = [
            '{}这么聪明，怎么会是垃圾呢？'.format(trash_name),
            '{}看起来不像来自地球，不会是太空垃圾吧？'.format(trash_name),
            '{}这么机智，要说是也是高智商垃圾吧'.format(trash_name)
        ]
        return random.choice(inter_answer)
    if trash_name2 in ["老汪头", "郑宇杰"]:
        inter_answer = [
            '为啥又有人问我这个问题...',
            '{}这么笨，被归属于垃圾，垃圾家族应该不会满意吧！！'.format(trash_name),
            '{}看起来不像来自地球，不会是太空垃圾吧？'.format(trash_name),
            '{}这么搞笑，或许是娱乐垃圾吧'.format(trash_name)
        ]
        return random.choice(inter_answer)

    if trash_name2 in all_datas:
        # print('='*100)
        trash_is = all_datas[trash_name2]
        ans = '{}属于{}{}'.format(trash_name, str(trash_is), random.choice(['哦~', '呢！', '的啦！', '哟~']))
        return ans

    matches = lookup_keywords(trash_name2)
    if trash_name2 in matches:
        return f'{trash_name}属于{matches[trash_name2]}哦~'
    if matches:
        return f'你问的是{"、".join(list(matches)[:5])}中的哪一个呢？请输入全名哦~'

    suggestions = cut_find_more_word(trash_name2)
    if suggestions:
        return f'我还不太明白这种垃圾呢！或许你想问的是{"、".join(suggestions)}？'
    return random.choice(unknow_answer)


SEARCH_URL = 'https://trash.lhsr.cn/sites/feiguan/trashTypes_3/Handler/Handler.ashx'


def lookup_keywords(name):
    try:
        response = requests.get(
            SEARCH_URL,
            params={'a': 'GET_KEYWORDS', 'kw': name},
            timeout=(2, 2),
            allow_redirects=False,
        )
        if response.status_code != 200:
            return {}
        payload = response.json()
    except (requests.RequestException, ValueError):
        return {}
    if not isinstance(payload, dict):
        return {}
    words, metadata = payload.get('kw_list'), payload.get('kw_arr')
    if not isinstance(words, list) or not isinstance(metadata, list):
        return {}
    matches = {}
    for word, item in zip(words, metadata):
        kind = item.get('TypeKey') if isinstance(item, dict) else None
        if isinstance(word, str) and word and isinstance(kind, (str, int)):
            matches[word] = kind
    return matches


def other_trash(name):
    return list(lookup_keywords(name))


def cut_find_more_word(word):
    if not word:
        return []
    return [
        name for name in all_datas
        if name != word and (word in name or name in word)
    ][:5]


def sort_list(trash_list_str: str or list) -> str:
    if type(trash_list_str) is list:
        trash_list = list(set(trash_list_str))
    else:
        trash_list = trash_list_str.replace('，','、').replace('等','').split('、')
    # print(trash_list)
    for i in trash_list:
        ans = trash(i)
        print(ans)
