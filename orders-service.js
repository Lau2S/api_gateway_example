const express = require("express");
const app = express();
app.use(express.json());

let ordenes = [];

app.get("/", (req, res) => {
  console.log("Orders Service recibió una petición");
  res.json(ordenes);
});

app.post("/", (req, res) => {
  const nueva_orden = { id: ordenes.length + 1, ...req.body };
  ordenes.push(nueva_orden);
  res.json(nueva_orden);
});

app.listen(3002, () => console.log("Orders Service en http://localhost:3002"));