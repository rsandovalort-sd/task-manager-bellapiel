//Archivo: tasksController.js

// Importación del servicio para llamar a los métodos para manejar las tareas
const TasksService = require('../services/tasksService');

// Creación del objeto TaskController para agrupar los métodos que darán respuesta
const TasksController = {

    // Listar todas las tareas
    getAll: async (req, res) => {
        try {
            const tasks = await TasksService.getAll();
            //Envío de la lista de tareas en formato JSON
            res.json(tasks);
        // Captura del error
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener las tareas', detail: error.message });
        }
    },

    // Obtener tarea por id
    getById: async (req, res) => {
        try {
            // Parametro de la URL para buscar la tarea: ID
            const task = await TasksService.getById(req.params.id);
            // Si la tarea no existe devolvemos un mensaje de error (404)
            if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });
            // De lo contrario envía la tarea al cliente
            res.json(task);
            // Envío de mensaje de error al cliente por no encontrar la tarea
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener la tarea', detail: error.message });
        }
    },

    // Crear una tarea
    create: async (req, res) => {
        try {
            // Obtención de los datos que el usuario envío en el cuerpo del menaje
            const { titulo, descripcion, estado } = req.body;
            // La tarea debe tener título, sino lo tiene arrojará error al cliente
            if (!titulo) return res.status(400).json({ error: 'El campo "titulo" es obligatorio' });
            // Si todo esta bien crea la tarea con los tres campos requeridos
            const newTask = await TasksService.create({ titulo, descripcion, estado });
            res.status(201).json(newTask);
        // De lo contrario arrojara un error 500
        } catch (error) {
            res.status(500).json({ error: 'Error al crear la tarea', detail: error.message });
        }
    },

    // Actualizar una tarea
    update: async (req, res) => {
        try {
            // Obtención de los datos que el usuario envío en el cuerpo del menaje
            const { titulo, descripcion, estado } = req.body;
            if (!titulo) return res.status(400).json({ error: 'El campo "titulo" es obligatorio' });
            // Aquí al diferencia del crear necesitamos el id de la tarea para saber cuál es la que queremos editar
            const updatedTask = await TasksService.update(req.params.id, { titulo, descripcion, estado });
            // Envío de mensaje de error al no encontrar la tarea
            if (!updatedTask) return res.status(404).json({ error: 'Tarea no encontrada' });
            res.json(updatedTask);
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar la tarea', detail: error.message });
        }
    },

    remove: async (req, res) => {
        try {
            // Llamamos al servicio para hacer el Soft Delete y retorna la tarea
            const deletedTask = await TasksService.remove(req.params.id);

            // Si el servicio devuelve null la tarea no existía o ya estaba borrada
            if (!deletedTask) {
                return res.status(404).json({ error: 'Tarea no encontrada' });
            }

            //Mensaje de éxito al borrar la tarea
            res.json({
                message: 'Tarea eliminada correctamente',
                task: deletedTask
            });
            //Mensaje de error al borrar la tarea
        } catch (error) {
            res.status(500).json({
                error: 'Error al eliminar la tarea',
                detail: error.message
            });
        }
    },
};

// Exportación del objeto para que el archivo de rutas pueda usarlo
module.exports = TasksController;