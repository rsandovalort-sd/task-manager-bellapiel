//Archivo: placeholder.service.ts
// Código para hacer conectar app con API pública
// Es igual a task.service pero para traer posts de la API JSON placeholder.
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Modelo del objeto
export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

// Inyección de dependencias
@Injectable({ providedIn: 'root' })
export class PlaceholderService {

    // API pública externa
    private readonly API = 'https://jsonplaceholder.typicode.com';

    constructor(private http: HttpClient) { }

    // Metodo para obtener los posts de la API configurando la URL
    getPosts(): Observable<Post[]> {
        return this.http.get<Post[]>(`${this.API}/posts?_limit=9`);
    }
}