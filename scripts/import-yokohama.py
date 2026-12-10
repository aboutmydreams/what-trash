"""Extract a conservative exact-match subset of Yokohama's February 2026 CSV."""

import argparse
from collections import defaultdict
import csv
import hashlib
import json
from pathlib import Path
import re
import unicodedata

FIELDS = ['ID', '頭文字', '品目名', '小型家電回収対象', '出し方', '出し方のポイント']
CATEGORIES = {
    'プラスチック資源',
    '古紙(雑誌・その他の紙）',
    '古紙（紙パック）',
    '古紙（段ボール）',
    '古布',
}
EXCLUDED = re.compile(r'電池|充電|バッテリ|スプレー|ライター|処方|医療|薬品|農薬|注射|石綿|ガス|危険|中身')


def key(name):
    name = unicodedata.normalize('NFKC', name).lower().strip()
    return re.sub(r'\s+', '', re.sub(r'[?？。！!]', '', name))


def extract(path):
    by_name = defaultdict(list)
    with path.open(encoding='cp932', newline='') as file:
        reader = csv.DictReader(file)
        if reader.fieldnames != FIELDS:
            raise SystemExit('Unexpected CSV columns. Review the official resource before importing.')
        for record in reader:
            by_name[key(record['品目名'])].append(record)
    entries = {}
    for name, records in sorted(by_name.items()):
        if not name or len(records) != 1:
            continue
        row = records[0]
        if (row['出し方'] in CATEGORIES and not row['出し方のポイント'].strip()
                and not row['小型家電回収対象'].strip() and not EXCLUDED.search(row['品目名'])):
            entries[name] = [row['品目名'], row['出し方']]
    if not entries:
        raise SystemExit('No eligible entries. Review the source before publishing.')
    return {
        'authority': '横浜市 資源循環局',
        'dataset': 'ごみの分別を調べる',
        'snapshot': '2026-02',
        'license': 'Creative Commons Attribution',
        'licenseUrl': 'https://opendefinition.org/licenses/cc-by/',
        'url': 'https://data.city.yokohama.lg.jp/dataset/shigen_dashikata',
        'sourceSha256': hashlib.sha256(path.read_bytes()).hexdigest(),
        'entries': entries,
    }


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('csv', type=Path, help='Official February 2026 CP932 CSV')
    parser.add_argument('output', type=Path, help='Output JSON file')
    args = parser.parse_args()
    data = extract(args.csv)
    args.output.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f"Exported {len(data['entries'])} ordinary, unconditional, unambiguous exact matches.")
