import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="page">
      <div class="card">
        <h1>404 - Página no encontrada</h1>
        <p class="muted">La página que buscas no existe.</p>
        <a routerLink="/dashboard">Volver al inicio</a>
      </div>
    </section>
  `,
  styles: [
    `
      .page {
        min-height: 70vh;
        display: grid;
        place-items: center;
      }
    `
  ]
})
export class NotFoundComponent {}
