const express = require("express");

const router = express.Router();

const CorridaController =
require("../controllers/CorridaController");

const controller =
new CorridaController();

router.post(
  "/",
  (req, res) =>
    controller.criar(req, res)
);

router.get(
  "/",
  (req, res) =>
    controller.listar(req, res)
);

router.get(
  "/dashboard",
  (req, res) =>
    controller.dashboard(req, res)
);

router.put(
  "/:id",
  (req, res) =>
    controller.atualizar(req, res)
);

router.delete(
  "/:id",
  (req, res) =>
    controller.deletar(req, res)
);



module.exports = router;