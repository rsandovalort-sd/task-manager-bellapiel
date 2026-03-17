# Task Manager - Prueba Tecnica Full Stack Application - BellaPiel 

Aplicación web de gestión de tareas desarrollada como prueba técnica para un rol de **Desarrollador Full Stack Junior**.
El proyecto demuestra habilidades en desarrollo frontend y backend, consumo de APIs, manejo de base de datos y buenas prácticas de arquitectura.

---

## Descripción

Este sistema permite gestionar tareas mediante un CRUD completo (Crear, Leer, Actualizar y Eliminar), con persistencia en base de datos MySQL y una interfaz moderna construida con Angular Material.

Además, incluye consumo de una API pública para demostrar integración con servicios externos.

---

## Tecnologías

### Frontend

* Angular v 21.2.2.
* Angular Material v 21.2.2
* TypeScript v 5.9.2

### Backend

* Node.js v 24.11.0
* Express

### Base de datos

* MySQL

### DevOps

* Docker v 3.8
* Docker Compose

---

## Características principales

* CRUD completo de tareas
* Filtro por estado y texto
* Indicadores visuales con chips (Angular Material)
* Contador de tareas por estado
* Eliminación lógica (soft delete)
* Consumo de API externa (JSONPlaceholder)
* Arquitectura por capas en backend

---

## Arquitectura del proyecto

### Backend

Estructura basada en separación de responsabilidades:

* **Routes:** Definición de endpoints
* **Controllers:** Manejo de requests/responses
* **Services:** Lógica de negocio
* **Config:** Conexión a base de datos

### Frontend

Organización modular:

* **Core:** Servicios globales
* **Shared:** Componentes reutilizables
* **Features:** Funcionalidades principales (tareas)

---

## Estructura del proyecto

```
task-manager/
├── backend/
│   ├── database/
│   │   └── database.sql
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/app/
│   │   ├── core/
│   │   ├── shared/
│   │   └── features/
│   └── package.json
└── docker-compose.yml
```

---

## Instalación y ejecución

### Opción 1: Con Docker (Recomendado)

```bash
git clone <URL_DEL_REPOSITORIO>
cd task-manager
docker-compose up --build
```

Abrir en navegador:

```
http://localhost:4200
```

> La primera ejecución puede tardar algunos minutos.

---

### Opción 2: Sin Docker

#### 1. Clonar repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd task-manager
```

#### 2. Configurar base de datos

* Crear base de datos:

```sql
CREATE DATABASE task_manager;
```

* Ejecutar script:

```
backend/database/database.sql
```

---

#### 3. Configurar backend

```bash
cd backend
npm install
```

Crear archivo `.env` basado en `.env.example`

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=task_manager
```

Ejecutar:

```bash
node src/server.js
```

---

#### 4. Configurar frontend

```bash
cd frontend
npm install
ng serve
```

Abrir:

```
http://localhost:4200
```

---

## Variables de entorno

Archivo: `backend/.env`

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=password
DB_NAME=task_manager
```

### Nota Docker

Cuando se usa Docker:

```
DB_HOST=mysql
```

---

## API REST

| Método | Endpoint   | Descripción          |
| ------ | ---------- | -------------------- |
| GET    | /tasks     | Listar tareas        |
| GET    | /tasks/:id | Obtener tarea por ID |
| POST   | /tasks     | Crear tarea          |
| PUT    | /tasks/:id | Actualizar tarea     |
| DELETE | /tasks/:id | Eliminar tarea       |

---

## Ejemplo de request

### Crear tarea

```json
{
  "titulo": "Nueva tarea",
  "descripcion": "Descripción de prueba",
  "estado": "pendiente"
}
```

---

## Modelo de datos

```json
{
  "id": 1,
  "titulo": "Comprar insumos",
  "descripcion": "Comprar productos",
  "estado": "pendiente",
  "fecha_creacion": "2026-03-17T00:00:00"
}
```

---

## Estados disponibles

* pendiente
* en progreso
* completada

---

## Consumo de API externa

Se utiliza:
https://jsonplaceholder.typicode.com/

* Método: GET
* Uso: visualización de datos en componente independiente

---

## Funcionalidades implementadas

* Listado de tareas en tabla
* Creación de tareas mediante formulario modal
* Edición de tareas
* Eliminación de tareas
* Filtros por estado y texto
* Indicadores visuales con Angular Material

---

## Decisiones técnicas

* Uso de arquitectura por capas para escalabilidad
* Docker para facilitar ejecución del proyecto
* Angular Material para UI consistente y rápida implementación
* Separación modular en frontend para mantenibilidad

---

## Mejoras futuras

* Autenticación de usuarios (JWT)
* Paginación en backend
* Tests unitarios
* Deploy en la nube (AWS / Vercel / Railway)
* Validaciones más robustas

---

## Requisitos previos

* Node.js (v16 o superior)
* Angular CLI
* MySQL
* Docker (opcional)

---

## Autor

Ricardo Sandoval

---

## Licencia

Este proyecto es de uso académico y como parte de un portafolio profesional.
