// Archivo: app.ts
// Componente principal: barra de tareas superior
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, RouterLink, RouterLinkActive,
    MatToolbarModule, MatButtonModule, MatIconModule,
  ],
  template: `
    <mat-toolbar class="app-toolbar">
      <div class="toolbar-brand">
        <mat-icon>task_alt</mat-icon>
        <span>Task Manager</span>
      </div>
      <div class="toolbar-nav">
        <a mat-button routerLink="/tasks" routerLinkActive="active-link">
          <mat-icon>checklist</mat-icon> Tareas
        </a>
        <a mat-button routerLink="/posts" routerLinkActive="active-link">
          <mat-icon>article</mat-icon> Posts
        </a>
      </div>
    </mat-toolbar>

    <main class="app-content">
      <router-outlet />
    </main>
  `,
  // Estilos de toolbar
  styles: [`
    .app-toolbar {
      background: var(--tm-primary);
      color: white;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: var(--tm-shadow-lg);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .toolbar-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.2rem;
      font-weight: 600;
    }
    .toolbar-nav { display: flex; gap: 4px; }
    .toolbar-nav a {
      color: rgba(255,255,255,0.85);
      display: flex;
      align-items: center;
      gap: 6px;
      border-radius: 8px;
      transition: background 0.2s;
    }
    .toolbar-nav a:hover,
    .toolbar-nav a.active-link {
      background: rgba(255,255,255,0.15);
      color: white;
    }
    .app-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 32px 24px;
    }
  `],
})
export class App {}