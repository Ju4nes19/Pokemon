import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-pokemon-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="pokemon-detail">
      <h2>Detalles del Pokémon</h2>
      <p>Página de detalles - Funcionalidad por implementar</p>
      <a routerLink="/" class="back-btn">← Volver a la lista</a>
    </div>
  `,
  styles: [`
    .pokemon-detail {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      text-align: center;
    }
    .back-btn {
      display: inline-block;
      margin-top: 20px;
      padding: 10px 20px;
      background: #ff6b6b;
      color: white;
      text-decoration: none;
      border-radius: 5px;
    }
  `]
})
export class PokemonDetailComponent { }