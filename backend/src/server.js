// Archivo: server.js. Esta es el centro del backend

// Carga de variables de entorno
require('dotenv').config();
// Importación del objeto app: middlewares y las rutas
const app = require('./app');
// Uso del puerto que defina el servidor o sino por defecto sea el 3000
const PORT = process.env.PORT || 3000;

// Función que escucha las peticiones HTTP
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Rutas disponibles:`);
  console.log(`GET http://localhost:${PORT}/tasks`);
  console.log(`GET http://localhost:${PORT}/tasks/:id`);
  console.log(`POST http://localhost:${PORT}/tasks`);
  console.log(`PUT http://localhost:${PORT}/tasks/:id`);
  console.log(`DELETE http://localhost:${PORT}/tasks/:id`);
});