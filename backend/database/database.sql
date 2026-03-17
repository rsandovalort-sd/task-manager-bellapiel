-- Creación de la base de datos
CREATE DATABASE IF NOT EXISTS task_manager;

-- Usar la base de datos
USE task_manager;

-- Creación de la tabla de tareas
CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    estado VARCHAR(50) NOT NULL DEFAULT 'pendiente',
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_eliminacion DATETIME NULL DEFAULT NULL
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Datos iniciales
INSERT INTO tasks (titulo, descripcion, estado) VALUES
('Comprar insumos', 'Comprar productos para el inventario', 'pendiente'),
('Revisar pedidos', 'Verificar los pedidos del dia', 'en progreso'),
('Actualizar catalogo', 'Agregar nuevos productos al catalogo', 'pendiente'),
('Contactar proveedor', 'Llamar al proveedor de cosmeticos', 'completada'),
('Preparar informe', 'Informe mensual de ventas', 'pendiente');