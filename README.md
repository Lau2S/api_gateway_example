# API Gateway Example with Node.js

Ejemplo simple de arquitectura con API Gateway y microservicios utilizando Node.js, Express y http-proxy-middleware.

---

# Descripción

Este ejemplo demuestra cómo un API Gateway puede actuar como punto de entrada único para múltiples microservicios.


---

# Arquitectura

```text
Cliente
   ↓
API Gateway (3000)
   ↓
 ┌───────────────┬───────────────┐
 ↓                               ↓
Products Service          Orders Service
(3001)                    (3002)
```


---

# Instalación

## 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd api_gateway_example
```

---

## 2. Instalar dependencias

```bash
npm install
```

---

# Cómo ejecutar el proyecto

Abrir 3 terminales diferentes.

---

## Terminal 1 — Products Service

```bash
node products-service.js
```

---

## Terminal 2 — Orders Service

```bash
node orders-service.js
```

---

## Terminal 3 — API Gateway

```bash
node gateway.js
```

---

# Autenticación

El API Gateway valida un token simple mediante el header:

```text
Authorization: mitoken
```

---

# Pruebas

---

## 1. Obtener productos

```bash
curl -H "Authorization: mitoken" http://localhost:3000/productos
```


---

## 2. Ver órdenes

```bash
curl -H "Authorization: mi-token" http://localhost:3000/ordenes
```

---

## 3. Crear orden

```bash
curl -X POST http://localhost:3000/ordenes \
-H "Authorization: mitoken" \
-H "Content-Type: application/json" \
-d '{"usuario":"Stefania","producto":"Jean"}'
```

---

## 4. Probar acceso sin autenticación

```bash
curl http://localhost:3000/productos
```
