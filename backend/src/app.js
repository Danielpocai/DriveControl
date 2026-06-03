require("./database/initDatabase");

const usuarioRoutes =
require("./routes/usuarioRoutes");

const express = require("express");
const cors = require("cors");

const corridaRoutes =
require("./routes/corridaRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/usuarios", usuarioRoutes);
app.use("/corridas", corridaRoutes);

app.get("/", (req, res) => {
  res.json({
    sistema: "DriveControl",
    status: "API funcionando"
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});