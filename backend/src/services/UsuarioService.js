const UsuarioRepository = require("../repositories/UsuarioRepository");

class UsuarioService {
  constructor() {
    this.usuarioRepository = new UsuarioRepository();
  }

  async criarUsuario(nome, email) {
    if (!nome || !email) {
      throw new Error("Nome e email são obrigatórios");
    }

    return await this.usuarioRepository.criar(nome, email);
  }

  async listarUsuarios() {
    return await this.usuarioRepository.listar();
  }

  async atualizarUsuario(id, nome, email) {
  return await this.usuarioRepository.atualizar(id, nome, email);
  }

  async deletarUsuario(id) {
    return await this.usuarioRepository.deletar(id);
  }
}

module.exports = UsuarioService;