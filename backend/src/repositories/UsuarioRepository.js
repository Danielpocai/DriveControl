const Database = require("../database/database");

class UsuarioRepository {
  constructor() {
    this.db = Database.getInstance();
  }

  criar(nome, email) {
    return new Promise((resolve, reject) => {
      this.db.run(
        `INSERT INTO usuarios (nome, email) VALUES (?, ?)`,
        [nome, email],
        function (err) {
          if (err) reject(err);
          else resolve({
            id: this.lastID,
            nome,
            email
          });
        }
      );
    });
  }

  listar() {
    return new Promise((resolve, reject) => {
      this.db.all(
        `SELECT * FROM usuarios`,
        [],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  }

  atualizar(id, nome, email) {
  return new Promise((resolve, reject) => {
    this.db.run(
      `UPDATE usuarios
       SET nome = ?, email = ?
       WHERE id = ?`,
      [nome, email, id],
      function(err) {
        if (err) reject(err);
        else resolve({
          id,
          nome,
          email
        });
      }
    );
  });
}

deletar(id) {
  return new Promise((resolve, reject) => {
    this.db.run(
      `DELETE FROM usuarios WHERE id = ?`,
      [id],
      function(err) {
        if (err) reject(err);
        else resolve({
          mensagem: "Usuário removido"
        });
      }
    );
  });
}
}

module.exports = UsuarioRepository;