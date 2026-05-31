// Loads crop and livestock content from the SQLite DB and exposes
// it in the same shape as the original data/knowledge.js, so the
// rest of the server code doesn't need to know it's now DB-backed.
//
// `crops` and `livestock` are live in-memory caches kept in sync with
// the DB. After any write through this module, reload() refreshes the
// caches in-place so existing references stay valid.

const { init } = require("./setup");

const db = init();

const crops = {};
const livestock = {};

function reload() {
  for (const k of Object.keys(crops)) delete crops[k];
  for (const k of Object.keys(livestock)) delete livestock[k];

  const cropRows = db.prepare("SELECT key, data_json FROM crops").all();
  for (const row of cropRows) {
    try {
      crops[row.key] = JSON.parse(row.data_json);
    } catch (e) {
      console.error(`Bad JSON for crop "${row.key}":`, e.message);
    }
  }

  const lsRows = db.prepare("SELECT key, data_json FROM livestock").all();
  for (const row of lsRows) {
    try {
      livestock[row.key] = JSON.parse(row.data_json);
    } catch (e) {
      console.error(`Bad JSON for livestock "${row.key}":`, e.message);
    }
  }
}

function listAll() {
  const cropRows = db
    .prepare("SELECT key, name, summary, image_url, updated_at FROM crops ORDER BY name")
    .all();
  const lsRows = db
    .prepare("SELECT key, name, summary, image_url, updated_at FROM livestock ORDER BY name")
    .all();
  return { crops: cropRows, livestock: lsRows };
}

function getCrop(key) {
  const row = db.prepare("SELECT data_json FROM crops WHERE key = ?").get(key);
  return row ? JSON.parse(row.data_json) : null;
}

function getLivestock(key) {
  const row = db.prepare("SELECT data_json FROM livestock WHERE key = ?").get(key);
  return row ? JSON.parse(row.data_json) : null;
}

const KEY_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;
function validateKey(key) {
  if (!key || typeof key !== "string") throw new Error("key must be a non-empty string");
  if (!KEY_RE.test(key)) throw new Error("key must be lowercase alphanumerics/hyphens (max 64 chars)");
}
function validateData(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("data must be an object");
  if (!data.name || typeof data.name !== "string") throw new Error("data.name is required");
}

function upsertCrop(key, data) {
  validateKey(key);
  validateData(data);
  db.prepare(
    `INSERT INTO crops (key, name, summary, data_json) VALUES (?, ?, ?, ?)
     ON CONFLICT(key) DO UPDATE SET
       name = excluded.name,
       summary = excluded.summary,
       data_json = excluded.data_json,
       updated_at = strftime('%s','now')`
  ).run(key, data.name, data.summary || "", JSON.stringify(data));
  reload();
}

function upsertLivestock(key, data) {
  validateKey(key);
  validateData(data);
  db.prepare(
    `INSERT INTO livestock (key, name, summary, data_json) VALUES (?, ?, ?, ?)
     ON CONFLICT(key) DO UPDATE SET
       name = excluded.name,
       summary = excluded.summary,
       data_json = excluded.data_json,
       updated_at = strftime('%s','now')`
  ).run(key, data.name, data.summary || "", JSON.stringify(data));
  reload();
}

function deleteCrop(key) {
  const info = db.prepare("DELETE FROM crops WHERE key = ?").run(key);
  reload();
  return info.changes > 0;
}

function deleteLivestock(key) {
  const info = db.prepare("DELETE FROM livestock WHERE key = ?").run(key);
  reload();
  return info.changes > 0;
}

reload();

module.exports = {
  db,
  crops,
  livestock,
  reload,
  listAll,
  getCrop,
  getLivestock,
  upsertCrop,
  upsertLivestock,
  deleteCrop,
  deleteLivestock,
};
