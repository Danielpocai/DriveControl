const Database = require("../database/database");

class CorridaRepository {
  constructor() {
    this.db = Database.getInstance();
  }

  criar(data, plataforma, valor, distancia) {
    return new Promise((resolve, reject) => {

      this.db.run(
        `INSERT INTO corridas
        (data, plataforma, valor, distancia)
        VALUES (?, ?, ?, ?)`,
        [data, plataforma, valor, distancia],

        function(err) {

          if(err) reject(err);

          else resolve({
            id: this.lastID,
            data,
            plataforma,
            valor,
            distancia
          });

        }
      );

    });
  }

  listar() {

    return new Promise((resolve, reject) => {

      this.db.all(
        `SELECT * FROM corridas`,
        [],
        (err, rows) => {

          if(err) reject(err);

          else resolve(rows);

        }
      );

    });

  }
  atualizar(id, data, plataforma, valor, distancia) {
  
    return new Promise((resolve, reject) => {

      this.db.run(
        `UPDATE corridas
         SET data = ?, plataforma = ?, valor = ?, distancia = ?
         WHERE id = ?`,
        [data, plataforma, valor, distancia, id],

        function(err) {

          if(err) reject(err);

          else resolve({
            id,
            data,
            plataforma,
            valor,
            distancia
          });

        }
      );

    });
  }

  deletar(id) {

    return new Promise((resolve, reject) => {

      this.db.run(
        `DELETE FROM corridas WHERE id = ?`,
        [id],

        function(err) {

          if(err) reject(err);

          else resolve({
            mensagem: "Corrida removida"
          });

        }
      );

    });

  }

  dashboard() {

  return new Promise((resolve, reject) => {

    this.db.get(
      `
      SELECT
        COUNT(*) as totalCorridas,
        SUM(valor) as faturamentoTotal,
        SUM(distancia) as quilometragemTotal,
        AVG(valor) as ticketMedio
      FROM corridas
      `,
      [],
      (err, row) => {

        if(err) reject(err);
        else resolve(row);

      }
    );

  });

}
}

module.exports = CorridaRepository;