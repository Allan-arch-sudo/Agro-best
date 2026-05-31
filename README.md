# 🌾 Agro Best

> Smart farming advisor built for Kenyan smallholder farmers — crop and livestock planning, costing in KES, and an AI agronomist.

Tell Agro Best what you want to grow or rear. It returns a complete plan: step-by-step procedure, itemised costs in Kenyan Shillings, expected yield and revenue, modern best practice (drip irrigation, push-pull, IPM…), locally-available alternatives, and where & how to sell.

All references are **real Kenyan suppliers** (Kenya Seed Co, KALRO, Simlaw, Royal Seed, Yara, Mavuno, MEA, Twiga, Osho…), **real markets** (Wakulima, Marikiti, Karatina, Kongowea, Twiga Foods, SokoFresh), and only **KEPHIS-certified seed** and **PCPB-registered pesticides** are recommended.

## ✨ Features

- 🌽 **Crop plans** for 8 staples (maize, beans, tomatoes, kale, potatoes, onions, cabbage, bananas) — varieties, procedure, costs, yields, market prices
- 🐄 **Livestock enterprise plans** for 6 animals (dairy cow, layers, broilers, dairy goat, pig, rabbit) — startup and recurring costs, output projections
- 🤖 **AI agronomist** (Google Gemini 2.5 Flash) with built-in Kenya knowledge-base fallback — works offline if you don't have an API key
- 💬 **Ask the agronomist** chat — pest, soil, market, breed, finance, climate-smart questions
- 🛒 **Marketing guidance** — wholesale markets, B2B aggregators, institutional supply, co-operatives, plus pricing & value-add tips
- 📊 **Real numbers in KES** — references to KEPHIS, PCPB, KALRO, Cropnuts, ACRE Africa, AMIS, M-Farm
- 🔐 **Admin UI** at `/admin` — add / edit / delete / reseed the knowledge base, token-protected, changes reflect live

## 🚀 Quick start

### Prerequisites

- Node.js ≥ 18
- (optional) A free Gemini API key

### Install & run

```bash
git clone https://github.com/Allan-arch-sudo/Agro-best.git
cd Agro-best
npm install
cp .env.example .env
# edit .env — at minimum set GEMINI_API_KEY (optional) and ADMIN_TOKEN (optional)
env $(cat .env | xargs) node server.js
```

Open <http://localhost:3000>.

The first run seeds `db/agrobest.db` from `data/knowledge.js` automatically.

## ⚙️ Configuration

All settings live in `.env` (copy from `.env.example`).

| Variable          | Required | Description |
|-------------------|----------|-------------|
| `GEMINI_API_KEY`  | optional | Free key at <https://aistudio.google.com/apikey>. Without it, the app falls back to its built-in Kenya knowledge base. |
| `GEMINI_MODEL`    | optional | Defaults to `gemini-2.5-flash`. |
| `PORT`            | optional | Defaults to `3000`. |
| `ADMIN_TOKEN`     | optional | Any random string — enables the `/admin` editor. Leave blank to disable admin entirely. Generate one with: `node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"`. |

The startup banner tells you what's enabled:

```
🌾  Agro Best running at http://localhost:3000
AI agent:  ENABLED (gemini-2.5-flash)
Admin UI:  ENABLED at /admin
```

## 📡 API

### Public endpoints

| Method | Path                  | Body                                          | Returns |
|--------|-----------------------|-----------------------------------------------|---------|
| `GET`  | `/api/catalog`        | —                                             | Available crop & livestock keys + names; `aiEnabled` flag |
| `POST` | `/api/crop-plan`      | `{ crop, area, location, season }`            | Full crop plan |
| `POST` | `/api/livestock-plan` | `{ animal, count, purpose, location }`        | Full livestock plan |
| `POST` | `/api/chat`           | `{ message }`                                 | Plain-text agronomist reply (≤ 200 words) |

Plans include a `source` field: `"ai"` when Gemini handled the request, `"knowledge-base"` when the local fallback did.

### Admin endpoints

All require `Authorization: Bearer $ADMIN_TOKEN`. They return `503` if `ADMIN_TOKEN` is unset.

| Method   | Path                                       | Description |
|----------|--------------------------------------------|-------------|
| `GET`    | `/api/admin/list`                          | List crops + livestock (key, name, summary, updated_at) |
| `GET`    | `/api/admin/{crop\|livestock}/:key`        | Get full JSON for one entry |
| `PUT`    | `/api/admin/{crop\|livestock}/:key`        | Create or update an entry |
| `DELETE` | `/api/admin/{crop\|livestock}/:key`        | Delete an entry |
| `POST`   | `/api/admin/reseed`                        | Reseed the DB from `data/knowledge.js` (**overwrites everything**) |

After any write, the in-memory cache is reloaded — changes apply immediately, no server restart needed.

## 🔐 Admin UI

Set `ADMIN_TOKEN` in `.env`, restart, then visit <http://localhost:3000/admin>. Paste the token (stored in `localStorage`, so once per device), and:

- ➕ Add a new crop or livestock (starter JSON template prefilled)
- ✏️ Edit any entry in a full-screen JSON editor (validates JSON, key shape, required `name`)
- 🗑️ Delete entries
- ♻️ Reseed from `data/knowledge.js` (red "danger zone" — overwrites everything in the DB)

## 📚 Knowledge base

The seed data lives in [`data/knowledge.js`](data/knowledge.js) — a single JS module exporting two objects: `crops` and `livestock`. Each entry has:

- `name`, `summary`
- `varieties` / `breeds` (with zone, maturity, supplier)
- `procedure` (numbered steps with timing and details)
- `costsPerAcre` for crops, or `costsStartup*` + `costsMonthly*` / `costsPerCycle*` for livestock
- `yield`, `marketPrice`, projected revenue & profit
- `modernTips`, `localAlternatives`, `farmerAdvice`
- `marketing` (channels + tips)

The file is the **source-of-truth seed**. After first run, the SQLite DB at `db/agrobest.db` is authoritative — edits to `knowledge.js` won't take effect unless you delete the DB or hit `/api/admin/reseed`.

## 🗂️ Project structure

```
agro-best/
├── server.js              Single-file HTTP server (no framework)
├── data/
│   └── knowledge.js       Source-of-truth seed: 8 crops + 6 livestock
├── db/
│   ├── setup.js           SQLite open / migrate / seed
│   ├── index.js           Live in-memory cache + CRUD helpers
│   └── agrobest.db*       Runtime DB (gitignored)
├── public/
│   ├── index.html         Main UI
│   ├── styles.css         Theme
│   ├── app.js             Frontend logic
│   ├── admin.html         Admin dashboard
│   └── admin.js           Admin frontend
├── .env / .env.example
├── package.json
└── README.md
```

## 🧰 Tech stack

- **Server** — Node.js built-in `http` module, zero web framework
- **DB** — [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) (the only npm runtime dep)
- **AI** — Google Gemini 2.5 Flash via REST
- **Frontend** — Vanilla HTML / CSS / JS, no build step
- **Auth** — Bearer token with `crypto.timingSafeEqual` comparison

## 🛣️ Roadmap

- [ ] More crops & livestock (sorghum, sweet potato, cassava, fish, more goat varieties)
- [ ] PDF export of plans
- [ ] Save & share plans by URL
- [ ] SMS interface for non-smartphone farmers
- [ ] Swahili translations

## ⚠️ Disclaimer

Prices, yields and recommendations are **indicative**. Always:

- Verify current prices with your local agrovet.
- Use **KEPHIS-certified** seed only — counterfeit / recycled seed is the #1 cause of poor yields.
- Use **PCPB-registered** pesticides only.
- Consult your sub-county agricultural or livestock officer for region-specific advice.
- Run a soil test (Cropnuts ~KSh 2,500 or KALRO) before each season.

## 📄 License

MIT — see [`package.json`](package.json).

---

Built for Kenyan farmers. 🇰🇪
