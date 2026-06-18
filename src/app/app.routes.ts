// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
    // ... tus otras rutas como /dashboard o /quick-input
    {
        path: 'categories',
        // Usamos lazy loading (carga perezosa) que es lo ideal en Angular moderno
        loadComponent: () => import('./pages/categories/categories').then(m => m.Categories)
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard)
    },
    {
        path: 'quick-input',
        loadComponent: () => import('./pages/quick-input/quick-input').then(m => m.QuickInput)
    },
    {
        path: 'categories',
        // Mantiene tu configuración exacta apuntando a tu archivo y clase actual
        loadComponent: () => import('./pages/categories/categories').then(m => m.Categories)
    },
    // Ruta por defecto: si la URL está vacía, te lleva automáticamente al Dashboard
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    // Ruta comodín (Catch-all): si escriben cualquier cosa rara en la URL, los redirige al Dashboard
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];
