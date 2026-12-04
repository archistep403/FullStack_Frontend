# Estampados Simon - Frontend

Requiere Node.js 22 y el backend Spring Boot iniciado en localhost:8080.

```sh
npm ci
npm run dev
```

Abrir http://localhost:5173. Vite redirige /api al backend. Para otro puerto, copiar .env.example a .env y modificar API_PORT.

Para generar dist: npm run build. En producción configurar el servidor web para redirigir /api al backend y las rutas React a index.html.
