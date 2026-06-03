const express = require("express");

const router = express.Router();

const UsuarioController =
  require("../controllers/UsuarioController");

const usuarioController =
  new UsuarioController();

router.post(
  "/",
  (req, res) =>
    usuarioController.criar(req, res)
);

router.get(
  "/",
  (req, res) =>
    usuarioController.listar(req, res)
);

router.put(
  "/:id",
  (req, res) =>
    usuarioController.atualizar(req, res)
);

router.delete(
  "/:id",
  (req, res) =>
    usuarioController.deletar(req, res)
);

module.exports = router;