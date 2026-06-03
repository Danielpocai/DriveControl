const sqlite3 = require("sqlite3").verbose();
const path = require("path");

class Database {
  static instance = null;

  static getInstance() {
    if (!Database.instance) {
      const dbPath = path.resolve(__dirname, "drivecontrol.db");

      Database.instance = new sqlite3.Database(dbPath, (err) => {
        if (err) {
          console.error("Erro ao conectar no banco:", err.message);
        } else {
          console.log("Banco conectado com sucesso!");
        }
      });
    }

    return Database.instance;
  }
}

module.exports = Database;