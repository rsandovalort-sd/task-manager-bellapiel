// Archivo: app.routes.ts
// Definición de renderización de componentes
import { Routes } from '@angular/router';
import { PostsComponent } from './features/posts/posts.component';

export const routes: Routes = [
    {
        // Enviar directamente a task en el inicio
        path: '',
        redirectTo: 'tasks',
        pathMatch: 'full',
    },
    {
        // Carga de componente de tareas
        path: 'tasks',
        //Carga de componente solo cuando se necesitan: loadComponent
        loadComponent: () =>
            import('./features/tasks/task-list.component')
                .then(m => m.TaskListComponent),
    },
    {
        // Carga de componente de posts de API pública
        path: 'posts',
        loadComponent: () =>
            import('./features/posts/posts.component')
        .then(m => m.PostsComponent),
    },
];