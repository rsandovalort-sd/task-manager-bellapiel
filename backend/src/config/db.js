//Archivo: db.js

// Configuración base de datos
const mysql = require('mysql2/promise');
require('dotenv').config();

//Creación de objeto para hacer la configuraicón
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'task_manager',
    charset: 'utf8mb4',
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0
};

// Creación de pool para el manejo de multiples solicitudes
const pool = mysql.createPool(dbConfig);

//Verificación de conexión de inicio para control de errores
pool.getConnection()
    .then((connection) => {
        console.log('Base de datos conectada.');
        connection.release();
    })
    .catch((err) => {
        console.error('Error de conexión:', err.message);
    });

module.exports = pool;