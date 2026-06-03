const UsuarioService = require("../services/UsuarioService");

class UsuarioController {
  constructor() {
    this.usuarioService = new UsuarioService();
  }

  async criar(req, res) {
    try {
      const { nome, email } = req.body;

      const usuario =
        await this.usuarioService.criarUsuario(
          nome,
          email
        );

      res.status(201).json(usuario);

    } catch (error) {
      res.status(400).json({
        erro: error.message
      });
    }
  }

  async listar(req, res) {
    try {
      const usuarios =
        await this.usuarioService.listarUsuarios();

      res.json(usuarios);

    } catch (error) {
      res.status(500).json({
        erro: error.message
      });
    }
  }
  async atualizar(req, res) {
  try {

    const { id } = req.params;
    const { nome, email } = req.body;

    const usuario =
      await this.usuarioService.atualizarUsuario(
        id,
        nome,
        email
      );

    res.json(usuario);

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
        await this.usuarioService.deletarUsuario(id);

      res.json(resultado);

    } catch(error) {

      res.status(500).json({
        erro: error.message
      });
    }
   }
}

module.exports = UsuarioController;