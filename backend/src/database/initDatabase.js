const Database = require("./database");

const db = Database.getInstance();

db.serialize(() => {

  db.run(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS corridas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      data TEXT,
      plataforma TEXT,
      valor REAL,
      distancia REAL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS despesas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER,
      data TEXT,
      tipo TEXT,
      valor REAL,
      FOREIGN KEY(usuario_id) REFERENCES usuarios(id)
    )
  `);

  console.log("Tabelas criadas!");
});