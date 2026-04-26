// SQLite setup: opens the database, creates the schema if missing,
// and seeds it from data/knowledge.js the first time only.
//
// After first seed, the DB is the source of truth — edits to
// data/knowledge.js will NOT be reflected unless you delete the
// .db file or call reseed() explicitly.

const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

const DB_PATH = path.join(__dirname, "agrobest.db");

function open() {
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  return db;
}

function initSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS crops (
      key        TEXT PRIMARY KEY,
      name       TEXT NOT NULL,
      summary    TEXT,
      data_json  TEXT NOT NULL,
      created_at INTEGER NOT NULL DEFAULT (strftime('%s','now')),
      updated_at INTEGER NOT NULL DEFAULT (strftime('%s','now'))
    );

    CREATE TABLE IF NOT EXISTS livestock (
      key        TEXT PRIMARY KEY,
      name       TEXT NOT NULL,
      summary    TEXT,
      data_json  TEXT NOT NULL,
      created_at INTEGER NOT NULL DEFAULT (strftime('%s','now')),
      updated_at INTEGER NOT NULL DEFAULT (strftime('%s','now'))
    );

    CREATE INDEX IF NOT EXISTS idx_crops_name ON crops(name);
    CREATE INDEX IF NOT EXISTS idx_livestock_name ON livestock(name);
  `);
}

function seed(db, { force = false } = {}) {
  const cropCount = db.prepare("SELECT COUNT(*) AS c FROM crops").get().c;
  const lsCount = db.prepare("SELECT COUNT(*) AS c FROM livestock").get().c;

  if (!force && cropCount > 0 && lsCount > 0) return { seeded: false, cropCount, lsCount };

  const seedData = require("../data/knowledge");
  const insertCrop = db.prepare(
    "INSERT OR REPLACE INTO crops (key, name, summary, data_json, updated_at) VALUES (?, ?, ?, ?, strftime('%s','now'))"
  );
  const insertLs = db.prepare(
    "INSERT OR REPLACE INTO livestock (key, name, summary, data_json, updated_at) VALUES (?, ?, ?, ?, strftime('%s','now'))"
  );

  let seededCrops = 0;
  let seededLs = 0;
  db.transaction(() => {
    if (force || cropCount === 0) {
      for (const [key, data] of Object.entries(seedData.crops)) {
        insertCrop.run(key, data.name, data.summary || "", JSON.stringify(data));
        seededCrops++;
      }
    }
    if (force || lsCount === 0) {
      for (const [key, data] of Object.entries(seedData.livestock)) {
        insertLs.run(key, data.name, data.summary || "", JSON.stringify(data));
        seededLs++;
      }
    }
  })();

  return { seeded: true, seededCrops, seededLs };
}

function init() {
  const fresh = !fs.existsSync(DB_PATH);
  const db = open();
  initSchema(db);
  const result = seed(db);
  if (fresh || result.seeded) {
    console.log(`💾 SQLite DB at ${DB_PATH}`);
    if (result.seeded) {
      console.log(`   seeded ${result.seededCrops} crops, ${result.seededLs} livestock`);
    }
  }
  return db;
}

module.exports = { init, open, seed, DB_PATH };
