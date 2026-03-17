//Archivo: task-list.component.ts
// Componente para listar, filtrar, editar y eliminar tareas
// Importaciones
import { Component, OnInit, ViewChild, AfterViewInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../core/services/task.service';
import { Task, ESTADO_CONFIG, EstadoTarea } from '../../shared/models/task.model';
import { TaskDialogComponent } from './components/task-dialog.component';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
    selector: 'app-task-list',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule, FormsModule, RouterLink,
        MatTableModule, MatSortModule, MatPaginatorModule,
        MatDialogModule, MatButtonModule, MatIconModule,
        MatCardModule, MatChipsModule, MatTooltipModule,
        MatSnackBarModule, MatProgressSpinnerModule,
        MatFormFieldModule, MatInputModule, MatSelectModule,
    ],
    template: `
    <!-- Cabecera -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">
          <mat-icon>checklist_rtl</mat-icon> Gestión de Tareas
        </h1>
        <!-- Solo cuenta las activas, las que no tienes fecha de eliminación -->
        <p class="page-subtitle">{{ activeTasks.length }} tareas activas</p>
      </div>
      <div class="header-actions">
        <!-- Boton ir a Posts -->
        <button mat-stroked-button routerLink="/posts" class="btn-posts">
          <mat-icon>article</mat-icon> Ver Posts
        </button>

        <!-- Boton nueva tarea -->
        <button mat-flat-button color="primary" (click)="openDialog()" class="btn-new">
          <mat-icon>add</mat-icon> Nueva Tarea
        </button>
      </div>
    </div>

    <!-- Tarjetas de resumen -->
    <div class="stats-grid">
      <div class="stat-card stat-pending">
        <mat-icon>schedule</mat-icon>
        <div class="stat-info">
          <span class="stat-number">{{ countByStatus('pendiente') }}</span>
          <span class="stat-label">Pendientes</span>
        </div>
      </div>
      <div class="stat-card stat-progress">
        <mat-icon>play_circle</mat-icon>
        <div class="stat-info">
          <span class="stat-number">{{ countByStatus('en progreso') }}</span>
          <span class="stat-label">En Progreso</span>
        </div>
      </div>
      <div class="stat-card stat-done">
        <mat-icon>check_circle</mat-icon>
        <div class="stat-info">
          <span class="stat-number">{{ countByStatus('completada') }}</span>
          <span class="stat-label">Completadas</span>
        </div>
      </div>
    </div>

    <!-- Filtros -->
    <mat-card class="filters-card">
      <mat-card-content>
        <div class="filters-row">
          <mat-form-field appearance="outline" class="filter-search">
            <mat-label>Buscar tareas...</mat-label>
            <mat-icon matPrefix>search</mat-icon>
            <input matInput [(ngModel)]="searchText" (ngModelChange)="applyFilter()"
                   placeholder="Título o descripción">
          </mat-form-field>
          <mat-form-field appearance="outline" class="filter-status">
            <mat-label>Estado</mat-label>
            <mat-select [(ngModel)]="filterStatus" (ngModelChange)="applyFilter()">
              <mat-option value="">Todos</mat-option>
              <mat-option value="pendiente">Pendiente</mat-option>
              <mat-option value="en progreso">En Progreso</mat-option>
              <mat-option value="completada">Completada</mat-option>
            </mat-select>
          </mat-form-field>
          <button mat-stroked-button (click)="clearFilters()" *ngIf="searchText || filterStatus">
            <mat-icon>clear</mat-icon> Limpiar
          </button>
        </div>
      </mat-card-content>
    </mat-card>

    <!-- Spinner de carga -->
    <div *ngIf="loading" class="loading-container">
      <mat-spinner diameter="48"></mat-spinner>
      <p>Cargando tareas...</p>
    </div>

    <!-- Tabla de tareas -->
    <mat-card class="table-card" *ngIf="!loading">
      <mat-card-content>
        <div class="table-wrapper">
          <table mat-table [dataSource]="dataSource" matSort class="tasks-table">

            <!-- Id -->
            <ng-container matColumnDef="id">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>#</th>
              <td mat-cell *matCellDef="let t">
                <span class="id-badge">{{ t.id }}</span>
              </td>
            </ng-container>

            <!-- Título -->
            <ng-container matColumnDef="titulo">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Título</th>
              <td mat-cell *matCellDef="let t">
                <div class="task-title">{{ t.titulo }}</div>
                <div class="task-desc" *ngIf="t.descripcion">{{ t.descripcion }}</div>
              </td>
            </ng-container>

            <!-- Estado -->
            <ng-container matColumnDef="estado">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Estado</th>
              <td mat-cell *matCellDef="let t">
                <span class="estado-chip" [class]="'chip-' + getEstadoClass(t.estado)">
                  <mat-icon>{{ getEstadoIcon(t.estado) }}</mat-icon>
                  {{ getEstadoLabel(t.estado) }}
                </span>
              </td>
            </ng-container>

            <!-- Fecha creación -->
            <ng-container matColumnDef="fecha_creacion">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Creada</th>
              <td mat-cell *matCellDef="let t" class="date-cell">
                {{ t.fecha_creacion | date:'dd/MM/yyyy HH:mm' }}
              </td>
            </ng-container>

            <!-- Columna Acciones -->
            <ng-container matColumnDef="acciones">
              <th mat-header-cell *matHeaderCellDef>Acciones</th>
              <td mat-cell *matCellDef="let t">
                <div class="actions-cell">
                  <button mat-icon-button color="primary"
                          matTooltip="Editar tarea"
                          (click)="openDialog(t)">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <!-- Botón de soft delete con ícono -->
                  <button mat-icon-button color="warn"
                          matTooltip="Eliminar tarea (soft delete)"
                          (click)="deleteTask(t)">
                    <mat-icon>delete_outline</mat-icon>
                  </button>
                </div>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="columns"></tr>
            <tr mat-row *matRowDef="let row; columns: columns;" class="task-row"></tr>

            <tr class="mat-row" *matNoDataRow>
              <td class="mat-cell empty-state" colspan="5">
                <mat-icon>search_off</mat-icon>
                <p>No se encontraron tareas</p>
              </td>
            </tr>
          </table>
        </div>

        <mat-paginator [pageSizeOptions]="[5, 10, 25]"
                       pageSize="10"
                       showFirstLastButtons>
        </mat-paginator>
      </mat-card-content>
    </mat-card>
  `,
    styles: [`
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
    }
    .page-title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.8rem;
      font-weight: 700;
      color: var(--tm-text);
    }
    .page-title mat-icon { font-size: 2rem; width: 2rem; height: 2rem; color: var(--tm-primary); }
    .page-subtitle { color: var(--tm-text-muted); margin-top: 4px; }
    .btn-new { border-radius: 10px; padding: 0 20px; height: 44px; font-weight: 600; }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }
    .stat-card {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 20px;
      border-radius: var(--tm-radius);
      background: var(--tm-surface);
      box-shadow: var(--tm-shadow);
    }
    .stat-card mat-icon { font-size: 2.5rem; width: 2.5rem; height: 2.5rem; }
    .stat-pending mat-icon  { color: #f57f17; }
    .stat-progress mat-icon { color: #1565c0; }
    .stat-done mat-icon     { color: #2e7d32; }
    .stat-info { display: flex; flex-direction: column; }
    .stat-number { font-size: 2rem; font-weight: 700; line-height: 1; color: var(--tm-text); }
    .stat-label  { font-size: 0.85rem; color: var(--tm-text-muted); margin-top: 4px; }

    .filters-card { margin-bottom: 20px; border-radius: var(--tm-radius); }
    .filters-row { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
    .filter-search { flex: 1; min-width: 240px; }
    .filter-status { width: 180px; }

    .loading-container {
      display: flex; flex-direction: column;
      align-items: center; gap: 16px; padding: 60px;
      color: var(--tm-text-muted);
    }

    .table-card { border-radius: var(--tm-radius); }
    .table-wrapper { overflow-x: auto; }
    .tasks-table { width: 100%; }

    .id-badge {
      display: inline-block;
      background: #f0f2f5;
      color: var(--tm-text-muted);
      border-radius: 6px;
      padding: 2px 8px;
      font-size: 0.8rem;
      font-weight: 600;
    }
    .task-title { font-weight: 600; color: var(--tm-text); }
    .task-desc  {
      font-size: 0.82rem; color: var(--tm-text-muted); margin-top: 2px;
      max-width: 320px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }

    .estado-chip {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 4px 12px; border-radius: 20px;
      font-size: 0.78rem; font-weight: 600;
    }
    .estado-chip mat-icon { font-size: 14px; width: 14px; height: 14px; }
    .chip-pendiente  { background: var(--chip-pendiente);  color: var(--chip-pendiente-t); }
    .chip-progreso   { background: var(--chip-progreso);   color: var(--chip-progreso-t);  }
    .chip-completada { background: var(--chip-completada); color: var(--chip-completada-t); }

    .date-cell { font-size: 0.82rem; color: var(--tm-text-muted); white-space: nowrap; }
    .actions-cell { display: flex; gap: 4px; }
    .task-row:hover { background: rgba(57, 73, 171, 0.04); }

    .empty-state {
      text-align: center; padding: 40px; color: var(--tm-text-muted);
    }
    .empty-state mat-icon {
      font-size: 3rem; width: 3rem; height: 3rem; display: block; margin: 0 auto 8px;
    }
    th.mat-header-cell { font-weight: 700; color: var(--tm-text); font-size: 0.85rem; }
    .header-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .btn-posts {
      border-radius: 10px;
      padding: 0 20px;
      height: 44px;
      color: var(--tm-primary);
      border-color: var(--tm-primary);
    }
  `],
})
export class TaskListComponent implements OnInit, AfterViewInit {
    @ViewChild(MatSort) sort!: MatSort;
    @ViewChild(MatPaginator) paginator!: MatPaginator;

    columns = ['id', 'titulo', 'estado', 'fecha_creacion', 'acciones'];
    // dataSource es quien recibe la lista de tareas y define cómo se muestran
    dataSource = new MatTableDataSource<Task>([]);
    // Mensaje de carga
    loading = true;
    searchText = '';
    filterStatus = '';

    // Filtra solo las tareas activas, sin fecha de elimianción
    get activeTasks(): Task[] {
        return this.dataSource.data.filter(t => !t.fecha_eliminacion);
    }

    constructor(
        private taskService: TaskService,
        private dialog: MatDialog,
        private snackBar: MatSnackBar,
    ) { }

    // Cargar los datos al inicio
    ngOnInit(): void { this.loadTasks(); }

    // Comparación de datos del formulario con la data
    ngAfterViewInit(): void {
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
        this.dataSource.filterPredicate = (t: Task, filter: string) => {
            const [text, status] = filter.split('||');
            const matchText = !text || t.titulo.toLowerCase().includes(text) || (t.descripcion || '').toLowerCase().includes(text);
            const matchStatus = !status || t.estado === status;
            return matchText && matchStatus;
        };
    }

    // Función para carga de tareas 
    loadTasks(): void {
        this.loading = true;
        // Llama al servicio de tareas para obtener las tareas del servidos quedando en espera de la respuesta
        this.taskService.getAll().subscribe({
            // Si la respuesta es 200 entrega la data a la tabla
            next: (tasks) => { this.dataSource.data = tasks; this.loading = false; },
            // Si no es exitosa la respuesta arroja error
            error: () => { this.showSnack('Error al cargar las tareas', 'error'); this.loading = false; },
        });
    }

    // Función que abre el diálogo para crear o editar
    openDialog(task?: Task): void {
        // Llamada del servicio de diálogo
        const ref = this.dialog.open(TaskDialogComponent, {
            data: { task },
            width: '540px',
            disableClose: true,
        });

        // Evento afterClosed para saber cuando se cierra la ventana
        ref.afterClosed().subscribe(result => {
            // Verificación de no envió de datos
            if (!result) return;
            // Si esto es verdadero es una edicio´n de una tarea
            if (task?.id) {
                this.taskService.update(task.id, result).subscribe({
                    next: () => { this.loadTasks(); this.showSnack('Tarea editada ✓', 'success'); },
                    error: () => this.showSnack('Error al editar', 'error'),
                });
            } else {
                // Si no había id es una creación de tarea
                this.taskService.create(result).subscribe({
                    next: () => { this.loadTasks(); this.showSnack('Tarea creada ✓', 'success'); },
                    error: () => this.showSnack('Error al crear la tarea', 'error'),
                });
            }
        });
    }

    // Soft delete - hace UPDATE para fecha_eliminacion
    deleteTask(task: Task): void {
      Swal.fire({
        title: `¿Eliminar "${task.titulo}"?`,
        text: "La tarea se moverá a la papelera.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#7c00f8',
        cancelButtonColor: '#3949ab',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
      }).then((result) => {
        if (result.isConfirmed) {
          this.taskService.delete(task.id!).subscribe({
            next: () => { this.loadTasks(); this.showSnack('Tarea eliminada correctamente', 'success'); },
            error: () => this.showSnack('Error al elimianar la tarea', 'error'),
        });
        }
    });
    }

    // Función de filtrado de tareas a traves de propiedad filter
    applyFilter(): void {
        // El filtro se hace por el texto y el estado de la tarea
        this.dataSource.filter = `${this.searchText.toLowerCase()}||${this.filterStatus}`;
        // Mover paginador a primera página
        this.dataSource.paginator?.firstPage();
    }

    // Limpieza de filtros
    clearFilters(): void { this.searchText = ''; this.filterStatus = ''; this.applyFilter(); }

    // Solo cuenta tareas activas
    countByStatus(status: EstadoTarea): number {
        return this.activeTasks.filter(t => t.estado === status).length;
    }

    // Ayuda visual para identificar los estados de la tareas
    getEstadoLabel(estado: EstadoTarea): string { return ESTADO_CONFIG[estado]?.label ?? estado; }
    getEstadoIcon(estado: EstadoTarea): string { return ESTADO_CONFIG[estado]?.icon ?? 'circle'; }
    getEstadoClass(estado: EstadoTarea): string { return ESTADO_CONFIG[estado]?.color ?? 'pendiente'; }

    // Estandarización de mensajes showSnack
    private showSnack(msg: string, type: 'success' | 'error'): void {
        this.snackBar.open(msg, 'Cerrar', {
            duration: 3500,
            horizontalPosition: 'end',
            verticalPosition: 'top',
            panelClass: [`snack-${type}`],
        });
    }
}