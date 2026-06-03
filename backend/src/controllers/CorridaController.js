const CorridaService =
require("../services/CorridaService");

class CorridaController {

  constructor() {
    this.service =
      new CorridaService();
  }

  async criar(req, res) {

    try {

      const {
        data,
        plataforma,
        valor,
        distancia
      } = req.body;

      const corrida =
        await this.service.criarCorrida(
          data,
          plataforma,
          valor,
          distancia
        );

      res.status(201).json(corrida);

    } catch(error) {

      res.status(500).json({
        erro: error.message
      });

    }

  }

  async listar(req, res) {

    try {

      const corridas =
        await this.service.listarCorridas();

      res.json(corridas);

    } catch(error) {

      res.status(500).json({
        erro: error.message
      });

    }

  }

  async atualizar(req, res) {

  try {

    const { id } = req.params;

    const {
      data,
      plataforma,
      valor,
      distancia
    } = req.body;

    const corrida =
      await this.service.atualizarCorrida(
        id,
        data,
        plataforma,
        valor,
        distancia
      );

    res.json(corrida);

  } catch(error) {

    res.status(500).json({
      erro: error.message
    });

  }

}

async deletar(req, res) {

  try {

    const { id } = req.params;

    const resultado =
      await this.service.deletarCorrida(id);

    res.json(resultado);

  } catch(error) {

    res.status(500).json({
      erro: error.message
    });

  }

}

async dashboard(req, res) {

  try {

    const dados =
      await this.service.dashboard();

    res.json(dados);

  } catch(error) {

    res.status(500).json({
      erro: error.message
    });

  }

}

}

module.exports = CorridaController;