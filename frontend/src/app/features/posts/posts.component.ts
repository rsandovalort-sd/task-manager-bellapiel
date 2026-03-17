// Archivo: posts.component.ts
// Componente para consumir API pública de jsonPlaceholder

import { Component, NgZone, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// Modelo del objeto Post
export interface Post {
  userId: number;
  id:     number;
  title:  string;
  body:   string;
}

@Component({
    selector: 'app-posts',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatChipsModule, MatIconModule, MatProgressSpinnerModule],
    // HTML del componente
    template: `
    <div class="page-header">
      <h1 class="page-title">
        <mat-icon>article</mat-icon> Posts Públicos
      </h1>
      <p class="page-subtitle">
        Datos obtenidos de
        <a href="https://jsonplaceholder.typicode.com" target="_blank">jsonplaceholder.typicode.com</a>
        — API pública gratuita para pruebas
      </p>
    </div>

    <div *ngIf="loading" class="loading-container">
      <mat-spinner diameter="48"></mat-spinner>
      <p>Cargando posts...</p>
    </div>

    <div *ngIf="!loading" class="posts-grid">
      <mat-card class="post-card" *ngFor="let post of posts">
        <mat-card-header>
          <div mat-card-avatar class="post-avatar">
            {{ post.id}}
          </div>
          <mat-card-title>{{ post.title | titlecase }}</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <p class="post-body">{{ post.body }}</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  // Estilos del componente
  styles: [`
    .page-header { margin-bottom: 28px; }
    .page-title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.8rem;
      font-weight: 700;
    }
    .page-title mat-icon { color: var(--tm-primary); font-size: 2rem; width: 2rem; height: 2rem; }
    .page-subtitle { color: var(--tm-text-muted); margin-top: 6px; }
    .page-subtitle a { color: var(--tm-accent); }

    .loading-container {
      display: flex; flex-direction: column;
      align-items: center; gap: 16px; padding: 60px;
      color: var(--tm-text-muted);
    }
    .posts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 20px;
      align-items: stretch; 
    }
    .post-card {
      height: 100%;
      display: flex;
      flex-direction: column;
      border-radius: var(--tm-radius) !important;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .post-card mat-card-header {
      display: flex;
      align-items: center;
      min-height: 90px;      
      margin-bottom: 15px;  
      padding: 16px;
    }
    .post-card mat-card-title {
      text-align: center;
      font-size: 1.1rem;
      line-height: 1.3;
      flex: 1;              
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .post-card:hover {
      transform: translateY(-3px);
      box-shadow: var(--tm-shadow-lg) !important;
    }
    .post-avatar {
      width: 40px; height: 40px;
      border-radius: 50%;
      background: var(--tm-primary);
      color: white;
      display: flex; align-items: center; justify-content: center;
      font-weight: 700; font-size: 1.1rem;
      flex-shrink: 0;        
    }
    .post-body { 
      color: var(--tm-text-muted); 
      font-size: 0.95rem; 
      line-height: 1.6; 
      text-align: justify; 
      padding: 0 16px 16px;
      flex-grow: 1;   
    }
  `],
})
export class PostsComponent {
  // Variable tipo lista para cargar los Posts 
  posts: Post[] = [];
  // Variable para la visualizaición de la carga
  loading = true;

    constructor(private zone: NgZone, private cdr: ChangeDetectorRef) {
      // Llamado de la API
      fetch('https://jsonplaceholder.typicode.com/posts?_limit=9')
        .then(res => res.json())
        .then((data: Post[]) => {
          // Asignar la data en la API en la lista posts
          this.posts = data;
          // Parar la carga
          this.loading = false;
          this.cdr.detectChanges();
        })
        // Captura del error
        .catch(err => {
          console.error('❌ Error:', err);
          // Parar la visualizaci[on de la carga
          this.loading = false;
          // Actualizacion del componente si algo ocurrio
          this.cdr.detectChanges();
        });
    }
}