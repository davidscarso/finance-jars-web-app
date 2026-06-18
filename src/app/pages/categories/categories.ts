// src/app/pages/categories/categories.component.ts
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [MatCardModule, MatIconModule],
  template: `
    <div style="padding: 20px;">
      <mat-card style="padding: 20px; max-width: 600px; margin: 0 auto;">
        <mat-card-header>
          <mat-icon mat-card-avatar color="primary">category</mat-icon>
          <mat-card-title>Gestión de Categorías</mat-card-title>
          <mat-card-subtitle>Administra tus frascos de finanzas</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content style="margin-top: 15px;">
          <p>Aquí podrás configurar tus categorías para la app Finance Jars.</p>
        </mat-card-content>
      </mat-card>
    </div>
  `
})
export class Categories {}