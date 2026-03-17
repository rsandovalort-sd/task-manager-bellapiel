//Archivo: app.js

// Importación de express para manipular APIS
const express = require('express');
// Importación de cors - filtro de seguridad
const cors = require('cors');
// Importación de las rutas
const tasksRouter = require('./routes/tasksRoutes');
// Instalación del servidor
const app = express();

// Middlewares 
// Seguridad para el origen y las acciones de las peticiones
app.use(cors({
  origin: 'http://localhost:4200',  // Solo acepta peticiones del frontend Angular
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
// Convertir el body en JSON
app.use(express.json()); 

// Manejo de de la url que empiecen por tasks por tasksRouter
app.use('/tasks', tasksRouter);

// Cualquier ruta que no este definida previamente pasa por acá y devuelve error al usuario
app.use((req, res) => res.status(404).json({ error: `Ruta ${req.path} no existe` }));

module.exports = app;