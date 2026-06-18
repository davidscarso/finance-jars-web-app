import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
    <mat-toolbar color="primary">
      <span>Finance Jars</span>
      <span class="spacer"></span>
      <button mat-button routerLink="/dashboard" routerLinkActive="active">
        <mat-icon>dashboard</mat-icon>
        Dashboard
      </button>
      <button mat-button routerLink="/quick-input" routerLinkActive="active">
        <mat-icon>flash_on</mat-icon>
        Quick Input
      </button>
      <button mat-button routerLink="/categories" routerLinkActive="active">
        <mat-icon>category</mat-icon>
        Categorías
      </button>
    </mat-toolbar>
    <router-outlet></router-outlet>
  `,
  styles: [`
    .spacer {
      flex: 1 1 auto;
    }
    ::ng-deep .mat-toolbar button.active {
      background-color: rgba(255, 255, 255, 0.1);
      border-radius: 4px;
    }
  `]
})
export class App {
  protected readonly title = signal('finance-jars-web-app');
}
