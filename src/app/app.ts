import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PokemonListComponent } from './features/pokemon/components/pokemon-list/pokemon-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PokemonListComponent],  // ← Agregar PokemonListComponent
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'pokemon-app';
}