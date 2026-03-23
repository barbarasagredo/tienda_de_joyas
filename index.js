const express = require("express");
const fs = require("fs");
const app = express();

const reporte = async (req, res, next) => {
  const log = `${req.method} ${req.url} En la fecha ${new Date().toLocaleString()}\n`;
  let previusLogs = fs.readFileSync("logs.log", "Utf-8");
  fs.writeFileSync("logs.log", previusLogs + log);
  next();
};

app.use(reporte);
app.listen(3001, console.log("Servidor encendido"));
app.use(express.json());

const { getJoyas, mostrarJoya, getJoyasFiltradas } = require("./consultas");

app.get("/joyas", async (req, res) => {
  try {
    const joyas = await getJoyas(req.query);
    res.json(joyas);
  } catch (error) {
    console.log("Error en /joyas:", error);
    res.status(500).json({ error: "Error al obtener joyas" });
  }
});

app.get("/joyas/filter", async (req, res) => {
  try {
    const joyas = await getJoyasFiltradas(req.query);
    res.json(joyas);
  } catch (error) {
    console.log("Error al obtener joyas por filtro", error);
    throw error;
  }
});

app.get("/joyas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const joya = await mostrarJoya(id);
    if (!joya) {
      return res.status(404).json({ error: "Joya no encontrada" });
    }
    res.json(joya);
  } catch (error) {
    console.log("Error en /joyas/:id:", error);
    res.status(500).json({ error: "Error al obtener la joya" });
  }
});