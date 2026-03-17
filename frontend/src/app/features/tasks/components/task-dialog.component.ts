// Archivo: task-dialog.component.ts
// Componente: ventaja emergente para capturar datos de las tareas

// Importanciones
import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ReactiveFormsModule, FormBuilder, FormGroup,Validators } from '@angular/forms';
// Forma dinamica de administrar un formulario para edicar o crear tareas
import {MatDialogModule, MAT_DIALOG_DATA,MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Task } from '../../../shared/models/task.model';

@Component({
    selector: 'app-task-dialog',
    standalone: true,
    imports: [
        CommonModule, ReactiveFormsModule,
        MatDialogModule, MatFormFieldModule, MatInputModule,
        MatSelectModule, MatButtonModule, MatIconModule,
    ],
    template: `
    <div class="dialog-container">
      <!-- Header del diálogo -->
      <div class="dialog-header">
        <mat-icon class="dialog-icon">{{ isEdit ? 'edit_note' : 'add_task' }}</mat-icon>
        <h2 mat-dialog-title>{{ isEdit ? 'Editar Tarea' : 'Nueva Tarea' }}</h2>
      </div>

      <mat-dialog-content>
        <form [formGroup]="form" class="task-form">
          <!-- Campo título -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Título</mat-label>
            <input matInput formControlName="titulo" placeholder="Ej: Revisar documentación">
            <mat-icon matPrefix>title</mat-icon>
            <mat-error *ngIf="form.get('titulo')?.hasError('required')">
              El título es obligatorio
            </mat-error>
            <mat-error *ngIf="form.get('titulo')?.hasError('maxlength')">
              Máximo 255 caracteres
            </mat-error>
          </mat-form-field>

          <!-- Campo descripción -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Descripción</mat-label>
            <textarea matInput formControlName="descripcion"
                      placeholder="Describe en qué consiste la tarea..."
                      rows="4"></textarea>
            <mat-icon matPrefix>description</mat-icon>
          </mat-form-field>

          <!-- Campo estado -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Estado</mat-label>
            <mat-select formControlName="estado">
              <mat-option value="pendiente">
                <mat-icon style="color:#f57f17">schedule</mat-icon>
                Pendiente
              </mat-option>
              <mat-option value="en progreso">
                <mat-icon style="color:#1565c0">play_circle</mat-icon>
                En Progreso
              </mat-option>
              <mat-option value="completada">
                <mat-icon style="color:#2e7d32">check_circle</mat-icon>
                Completada
              </mat-option>
            </mat-select>
            <mat-icon matPrefix>flag</mat-icon>
          </mat-form-field>
        </form>
      </mat-dialog-content>

      <!-- Botones de acción -->
      <mat-dialog-actions align="end">
        <button mat-button mat-dialog-close class="btn-cancel">
          <mat-icon>close</mat-icon> Cancelar
        </button>
        <button mat-flat-button color="primary"
                [disabled]="form.invalid"
                (click)="submit()"
                class="btn-submit">
          <mat-icon>{{ isEdit ? 'save' : 'add' }}</mat-icon>
          {{ isEdit ? 'Guardar cambios' : 'Crear tarea' }}
        </button>
      </mat-dialog-actions>
    </div>
  `,
    styles: [`
    .dialog-container { padding: 8px; min-width: 480px; }
    .dialog-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 24px 8px;
      border-bottom: 1px solid var(--tm-border);
      margin-bottom: 16px;
    }
    .dialog-icon {
      font-size: 28px;
      width: 28px;
      height: 28px;
      color: var(--tm-primary);
    }
    h2[mat-dialog-title] {
      margin: 0;
      font-size: 1.3rem;
      font-weight: 600;
      color: var(--tm-text);
    }
    .task-form { display: flex; flex-direction: column; gap: 4px; padding: 0 8px; }
    .full-width { width: 100%; }
    mat-dialog-actions {
      padding: 16px 24px;
      gap: 12px;
      border-top: 1px solid var(--tm-border);
    }
    .btn-cancel { color: var(--tm-text-muted); }
    .btn-submit { border-radius: 8px; padding: 0 20px; }
  `],
})
export class TaskDialogComponent {
    form: FormGroup;
    isEdit: boolean;

    constructor(
        // FormBuilder: herramienta para construir el formulario
        private fb: FormBuilder,
        private dialogRef: MatDialogRef<TaskDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: { task?: Task },
    ) {
        // Conversión del objeto en booleano para cambio del html 
        this.isEdit = !!data?.task;
        // Definición de la estructura del formulario
        this.form = this.fb.group({
            // Validators definen que el titulo es obligatorio y que tiene un máximo de letras
            titulo: [data?.task?.titulo ?? '', [Validators.required, Validators.maxLength(255)]],
            descripcion: [data?.task?.descripcion ?? ''],
            estado: [data?.task?.estado ?? 'pendiente', Validators.required],
        });
    }

    // Envio de la información consignada en el formulario validadando los requisitos en el constructor
    submit(): void {
        if (this.form.valid) {
            this.dialogRef.close(this.form.value);
        }
    }
}