const CorridaRepository =
require("../repositories/CorridaRepository");

class CorridaService {

  constructor() {
    this.repository =
      new CorridaRepository();
  }

  async criarCorrida(
    data,
    plataforma,
    valor,
    distancia
  ) {

    return await this.repository.criar(
      data,
      plataforma,
      valor,
      distancia
    );

  }

  async listarCorridas() {

    return await this.repository.listar();

  }

  async atualizarCorrida(
  id,
  data,
  plataforma,
  valor,
  distancia
) {

  return await this.repository.atualizar(
    id,
    data,
    plataforma,
    valor,
    distancia
  );

}

async deletarCorrida(id) {

  return await this.repository.deletar(id);

}

async dashboard() {

  return await this.repository.dashboard();

}
}

module.exports = CorridaService;