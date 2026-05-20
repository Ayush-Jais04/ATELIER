const initSqlJs = require('sql.js');
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, 'atelier.db');
let _db = null;
let _initPromise = null;

function saveDb() {
  if (_db) {
    const data = _db.export();
    fs.writeFileSync(dbPath, Buffer.from(data));
  }
}

function createStmt(sqliteDb, sql) {
  return {
    run(...params) {
      const stmt = sqliteDb.prepare(sql);
      const vals = params.length === 1 && params[0] && typeof params[0] === 'object' && !Array.isArray(params[0])
        ? Object.values(params[0]) : params;
      stmt.bind(vals);
      stmt.step();
      stmt.free();
      const lastId = sqliteDb.exec('SELECT last_insert_rowid() as id');
      const changes = sqliteDb.getRowsModified();
      saveDb();
      return {
        lastInsertRowid: lastId[0]?.values[0]?.[0] ?? 0,
        changes,
      };
    },
    get(...params) {
      const stmt = sqliteDb.prepare(sql);
      stmt.bind(params.length === 1 && typeof params[0] === 'object' && !Array.isArray(params[0])
        ? Object.values(params[0]) : params);
      const row = stmt.step() ? stmt.getAsObject() : undefined;
      stmt.free();
      return row;
    },
    all(...params) {
      const stmt = sqliteDb.prepare(sql);
      stmt.bind(params.length === 1 && typeof params[0] === 'object' && !Array.isArray(params[0])
        ? Object.values(params[0]) : params);
      const rows = [];
      while (stmt.step()) rows.push(stmt.getAsObject());
      stmt.free();
      return rows;
    },
  };
}

async function init() {
  if (_db) return;
  if (_initPromise) return _initPromise;
  _initPromise = (async () => {
    const SQL = await initSqlJs();
    if (fs.existsSync(dbPath)) {
      _db = new SQL.Database(fs.readFileSync(dbPath));
    } else {
      _db = new SQL.Database();
    }
  })();
  return _initPromise;
}

const db = {
  async init() {
    await init();
    return this;
  },
  exec(sql) {
    if (!_db) throw new Error('Database not initialized. Call db.init() first.');
    _db.exec(sql);
    saveDb();
  },
  prepare(sql) {
    if (!_db) throw new Error('Database not initialized. Call db.init() first.');
    return createStmt(_db, sql);
  },
  transaction(fn) {
    if (!_db) throw new Error('Database not initialized.');
    try {
      const result = fn();
      saveDb();
      return result;
    } catch (e) {
      _db.exec('ROLLBACK');
      throw e;
    }
  },
};

module.exports = db;
