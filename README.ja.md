# What Trash? 地域別ごみ分別ガイド

[English](README.md) · [简体中文](README.zh-CN.md) · **日本語**

[公開版を開く](https://what-trash-guide.agentic-soci-0677.chatgpt.site/) · [API 確認](https://what-trash-guide.agentic-soci-0677.chatgpt.site/?view=backend)

![公開版の日本語画面：横浜市の空の飲料缶の分別結果](docs/screenshots/ja.jpg)

家庭ごみを**実際に出す自治体・収集区域**を選んで、品目ごとの出し方を調べます。たとえば空のペットボトルは、札幌市ではつぶさず、仙台市ではつぶして出します。どちらも全国共通のルールではありません。

## ローカルで試す

Node.js 22 系（22.12 以降）または 24 以降と npm を使い、リポジトリのルートで実行します。

```sh
npm ci
npm run dev
```

**http://localhost:3000** を開いてください。このコマンドで画面と API の両方が起動します。Flask は不要です。地域を選び、品目名を入力するか、表示された例を選んでください。`/?area=jp-yokohama` は横浜市への直接リンクです。`/?view=backend` で同じ品目を検索すると、実際の HTTP ステータス、照合の過程、出典、JSON を確認できます。

画面の言語は英語・簡体字中国語・日本語に対応しています。初回はブラウザーの優先言語から選び、該当する言語がなければ英語で表示します。手動で選んだ言語は同じブラウザーで記憶されます。表示言語を変えても、ごみを出す地域や分別ルールは変わりません。公式資料および取り込んだ自治体データの品目名は原文を保持します。

## 収録範囲と出典

日本の 16 市区を含む 29 地域を収録しています。確認済みの家庭ごみの例は 62 件で、横浜市には日本語の正式な品目名で照合できる 339 件もあります。最新の件数と地域一覧は `/api/regions` で確認できます。すべての品目を網羅する辞典ではありません。住所から収集日を推定する機能はなく、未収録の品目には他の地域のルールを流用せず、選択した自治体の公式案内を表示します。

- [地域カタログ](src/guide/catalogue.mjs)と[追加地域](src/guide/expansion.mjs)：品目の別名、出し方、地域固有の例外、公式リンクを管理します。追加する際は自治体の出典を示し、対象地域を検証するテストを添えてください。
- [照合処理](src/guide/lookup.mjs)と [HTTP ハンドラー](src/guide/api.mjs)：Worker と自動テストで共有します。分別方法と収集カレンダーは別々に扱います。
- [横浜市のデータ](src/guide/data/yokohama-feb2026.json)：[横浜市資源循環局の公式データセット](https://data.city.yokohama.lg.jp/dataset/shigen_dashikata)の 2026 年 2 月版から対象品目を抽出し、Creative Commons Attribution に基づいて出典を明記しています。JSON には出典、対象年月、ライセンス、入力ファイルのチェックサムを記録しています。同版の公式 CSV から再生成するには、入出力に異なるパスを指定してください。

```sh
python scripts/import-yokohama.py 0141_20260209.csv src/guide/data/yokohama-feb2026.json
```

## 読み取り専用 API

| リクエスト | 取得できる内容 |
| --- | --- |
| `GET /api/regions` | 対応地域、品目例、公式案内へのリンク、収録件数 |
| `GET /api/lookup?area=jp-yokohama&q=厚紙` | 地域別の照合結果または公式案内、出典、照合履歴 |
| `GET /api/health` | サービスの状態 |
| `GET /trash?name=碎陶瓷` | 中国本土向け旧版の `{status, content}` 形式の結果 |

入力値は URL エンコードします。実行例：

```sh
curl -G http://localhost:3000/api/lookup --data-urlencode area=jp-yokohama --data-urlencode 'q=厚紙'
```

有効な検索で該当品目がない場合はサーバーエラーではありません。不正なパラメーターは 400、未対応の地域は 404 を返します。

`can` や `缶` など種類が不明な検索には `needs_clarification` を返し、分別先を指定しません。API 確認画面の表示言語を切り替えても、生の JSON は原文のままです。

## ビルドと検証

```sh
npm test
npm run build:edge
node scripts/smoke-edge.mjs
```

`dist/server/index.js` に画面用のファイルを内包した単体の ES モジュール Worker が生成されます。`node scripts/serve-edge.mjs` で本番ビルドをローカルで確認できます。3000 番ポートが使用中なら `PORT` を設定してください。`npm run build` だけでは `build/` にフロントエンドのみが出力され、API は含まれません。

### 中国本土向けの旧版

`/?area=cn-legacy` で従来の中国語検索を利用できます。[旧辞書](ansdata/good_data.json)は複数の過去資料をまとめた参考情報で、現行の全国共通ルールではありません。Worker の互換エンドポイントは同梱の辞書のみを参照します。元の Flask サービスとテストを個別に実行する場合は Python 3.12 以降を使います。

```sh
python -m venv .venv
. .venv/bin/activate
python -m pip install --require-hashes -r requirements.txt
python -m unittest discover -s tests -p 'test_*.py'
python run.py
```

別のターミナルで `npm start` を実行すると Vite（通常は 5173 番ポート）が起動し、`/trash` はローカルの 1028 番ポートの Flask に転送されます。Flask の開発サーバーをインターネットに直接公開しないでください。

## ライセンス

リポジトリの [LICENSE](LICENSE) は GNU General Public License v3 です。自治体のデータには、それぞれの出典表示要件とライセンスが適用されます。
