//Archivo: tasksService.js

const db = require('../config/db');

// Creación de un objeto de servicio para tener las tareas ordenadas en en solo lugar
const TasksService = {

    // Servicio para la reuta: GET /tasks - Devuelve todas las tareas ordenadas por fecha
    getAll: async () => {
        const [rows] = await db.query(
            'SELECT * FROM tasks WHERE fecha_eliminacion IS NULL ORDER BY fecha_creacion DESC'
        );
        return rows;
    },

    // Servicio para la ruta: GET /tasks/:id — Devuelve una tarea específica
    getById: async (id) => {
        const [rows] = await db.query(
            'SELECT * FROM tasks WHERE id = ?',
            [id]
        );
        return rows[0] || null;
    },

    // Servicio para la ruta: POST /tasks — Crea una nueva tarea
    create: async ({ titulo, descripcion, estado }) => {
        const estadoFinal = estado || 'pendiente';
        const [result] = await db.query(
            `INSERT INTO tasks (titulo, descripcion, estado, fecha_creacion)
       VALUES (?, ?, ?, NOW())`,
            [titulo, descripcion, estadoFinal]
        );
        // Retorna la tarea recién creada
        return TasksService.getById(result.insertId);
    },

    // Servicio para la ruta: PUT /tasks/:id — Actualiza una tarea existente
    update: async (id, { titulo, descripcion, estado }) => {
        const [result] = await db.query(
            `UPDATE tasks
       SET titulo = ?, descripcion = ?, estado = ?
       WHERE id = ?`,
            [titulo, descripcion, estado, id]
        );
        if (result.affectedRows === 0) return null;
        return TasksService.getById(id);
    },

    //Servicio para la ruta: DELETE /tasks/:id — Elimina una tarea
    remove: async (id) => {
        const task = await TasksService.getById(id);
        if (!task) return null;
        // Aquí en vez de borrar la tarea la actualizamos para no borrar el registro completo (Soft-delete)
        await db.query('UPDATE tasks SET fecha_eliminacion = NOW() WHERE id = ?', [id]);
        // Se retorna la tarea que se borró para confirmar su eliminación
        return task;
    },
};

module.exports = TasksService;