//Archivo: tasksRoutes.js

// Importanción de express
const router = require('express').Router(); //.Router es un objeto para administrar las rutas
// Importación del objeto controlador
const TasksController = require('../controllers/tasksController');

// Ruta para obtener todas las tareas
router.get('/', TasksController.getAll);
// Ruta para obtener una tarea específica    
router.get('/:id', TasksController.getById);
// Ruta para crear una tarea
router.post('/', TasksController.create);
// Ruta para crear editar una tarea   
router.put('/:id', TasksController.update);
// Ruta para eliminar una tarea 
router.delete('/:id', TasksController.remove);

// Exportación de router
module.exports = router;