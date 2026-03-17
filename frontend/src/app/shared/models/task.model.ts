//Archivo: task.model.ts

// Define los datos que comparte frontend y backend

export type EstadoTarea = 'pendiente' | 'en progreso' | 'completada';

// Definición de la forma de los objetos task
export interface Task {
    id?: number;
    titulo: string;
    descripcion: string;
    estado: EstadoTarea;
    fecha_creacion?: string;
    fecha_eliminacion?: string;
}

// Visualizacion del estado: etiquetas, colores e íconos
export const ESTADO_CONFIG: Record<EstadoTarea, { label: string; color: string; icon: string }> = {
    'pendiente': { label: 'Pendiente', color: 'pendiente', icon: 'schedule' },
    'en progreso': { label: 'En Progreso', color: 'progreso', icon: 'play_circle' },
    'completada': { label: 'Completada', color: 'completada', icon: 'check_circle' },
};