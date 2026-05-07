const express = require("express");
const app = express();

const productos = [
  { id: 1, nombre: "Camiseta", precio: 40000 },
  { id: 2, nombre: "Jean", precio: 80000 }
];

app.get("/", (req, res) => {
  console.log("Products Service recibió una petición");  
  res.json(productos);
});

app.listen(3001, () => console.log("Products Service en http://localhost:3001"));