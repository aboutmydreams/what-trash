# What Trash?

**English** · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

[Open the live guide](https://what-trash-guide.agentic-soci-0677.chatgpt.site/) · [API inspector](https://what-trash-guide.agentic-soci-0677.chatgpt.site/?view=backend)

![English screenshot of the live guide showing a Yokohama beverage-can result](docs/screenshots/en.jpg)

A household waste-sorting guide that answers for the municipality **where you will discard the item**. An empty PET bottle is a good test: Sapporo says not to crush it, while Sendai asks residents to flatten it. Neither instruction is a rule for all of Japan.

## Try it locally

Use Node.js 22.12+ (22.x) or 24+ and npm. From the repository root:

```sh
npm ci
npm run dev
```

Open **http://localhost:3000**. This builds and runs the full site, including its API; Flask is not required. Select a jurisdiction, then type an item or choose an example. Use `/?area=jp-yokohama` to open Yokohama directly. In `/?view=backend`, run the same query to inspect the actual HTTP status, matching steps, source and JSON.

The interface supports English, Simplified Chinese and Japanese. On the first visit, the browser's preferred supported language is used, falling back to English. A manual selection is remembered in that browser. Interface language does **not** select a disposal location or change the municipal rule. Source documents and imported municipal terms retain their original language.

## Coverage and sources

The guide currently covers 29 jurisdictions, including 16 in Japan, with 62 curated household examples and 339 additional exact-name entries from Yokohama. See `/api/regions` for the current list and counts. These are samples, not complete municipal dictionaries. There is no address lookup or predicted pickup date. An unknown item points to the selected municipality, never to a neighboring city's rule.

- [Regional catalogue](src/guide/catalogue.mjs) and [additional jurisdictions](src/guide/expansion.mjs): aliases, item-specific instructions, local exceptions and official links. Add new examples with a municipal source and a test demonstrating the correct jurisdiction.
- [Matcher](src/guide/lookup.mjs) and [HTTP handler](src/guide/api.mjs): shared by the worker and automated tests. Keep item classification separate from collection schedules.
- [Yokohama snapshot](src/guide/data/yokohama-feb2026.json): a filtered February 2026 extract from the [Yokohama Resource Circulation Bureau's official dataset](https://data.city.yokohama.lg.jp/dataset/shigen_dashikata), credited under Creative Commons Attribution. The JSON records the source, snapshot, license and input checksum. To rebuild from the matching official CSV, use distinct input and output paths:

```sh
python scripts/import-yokohama.py 0141_20260209.csv src/guide/data/yokohama-feb2026.json
```

## Read-only API

| Request | What it returns |
| --- | --- |
| `GET /api/regions` | Jurisdictions, examples, official guide links and coverage counts |
| `GET /api/lookup?area=jp-yokohama&q=厚紙` | Local match or fallback, official source and trace |
| `GET /api/health` | Service status |
| `GET /trash?name=碎陶瓷` | Historical Mainland response in the original `{status, content}` format |

URL-encode user input. For example:

```sh
curl -G http://localhost:3000/api/lookup --data-urlencode area=jp-yokohama --data-urlencode 'q=厚紙'
```

A valid search with no entry is not a server error. Generic can queries such as `can` or `缶` return `needs_clarification` and no sorting rule. The inspector shows translated labels around the original, unmodified JSON. Malformed parameters return 400; unsupported regions return 404.

## Build and verify

```sh
npm test
npm run build:edge
node scripts/smoke-edge.mjs
```

The edge build produces a standalone ES-module Worker at `dist/server/index.js` with frontend assets embedded. For a local production check, use `node scripts/serve-edge.mjs`; set `PORT` if 3000 is in use. `npm run build` alone produces frontend files in `build/`, not a standalone API.

### Original Mainland lookup

Open `/?area=cn-legacy` for the historical Chinese lookup. Its [mixed-source dictionary](ansdata/good_data.json) is retained for reference, not as current nationwide guidance. The Worker uses only the bundled dictionary for this route. To run the original Flask backend and its tests separately (Python 3.12+):

```sh
python -m venv .venv
. .venv/bin/activate
python -m pip install --require-hashes -r requirements.txt
python -m unittest discover -s tests -p 'test_*.py'
python run.py
```

In a second terminal, `npm start` launches Vite (usually port 5173) and proxies `/trash` to Flask on port 1028. Do not expose Flask's development server publicly.

## License

The repository's [LICENSE](LICENSE) contains the GNU General Public License v3. Municipal source data retains its stated attribution and license.
