// Archivo: task.service.ts

//Comunicación HTTP con el backend
import { Injectable } from '@angular/core';
// hacer peticiones http
import { HttpClient } from '@angular/common/http';
// Promesa de envio de datos del servidor
import { Observable } from 'rxjs';
import { Task } from '../../shared/models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {

  //Conexión con http://localhost:3000/tasks
  private readonly API = '/tasks';

  constructor(private http: HttpClient) {}

//   Listar
  getAll(): Observable<Task[]> {
    return this.http.get<Task[]>(this.API);
  }
// Obtener una tarea específica
  getById(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.API}/${id}`);
  }

// Crear una tarea
  create(task: Omit<Task, 'id' | 'fecha_creacion' | 'fecha_eliminacion'>): Observable<Task> {
    return this.http.post<Task>(this.API, task);
  }
// Editar una tarea
  update(id: number, task: Omit<Task, 'id' | 'fecha_creacion' | 'fecha_eliminacion'>): Observable<Task> {
    return this.http.put<Task>(`${this.API}/${id}`, task);
  }
// Borrar una tarea
  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.API}/${id}`);
  }
}