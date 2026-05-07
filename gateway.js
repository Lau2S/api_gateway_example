const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

// Middleware de logging
app.use((req, res, next) => {
  console.log("Petición:", req.method, req.url);
  next();
});

// Autenticación 
app.use((req, res, next) => {
  const token = req.headers["authorization"];
  if (token !== "mitoken") {
    return res.status(401).json({ error: "No autorizado" });
  }
  next();
});

// Rutas del api gateway
app.use("/productos", createProxyMiddleware({
  target: "http://localhost:3001",
  changeOrigin: true
}));

app.use("/ordenes", createProxyMiddleware({
  target: "http://localhost:3002",
  changeOrigin: true
}));

app.listen(3000, () => console.log("Gateway en http://localhost:3000"));