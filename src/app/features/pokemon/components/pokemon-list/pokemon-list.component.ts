import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PokemonService } from './pokemon.service';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pokemon-list.component.html',
  styleUrls: ['./pokemon-list.component.css'],
  providers: [PokemonService]
})
export class PokemonListComponent implements OnInit {
  pokemons: any[] = [];
  loading = false;
  error = '';

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.loadPokemons();
  }

  loadPokemons(): void {
    this.loading = true;
    this.error = '';

    this.pokemonService.getPokemonList(20).subscribe({
      next: (response: any) => {
        this.pokemons = response.results;
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Error loading Pokémon: ' + err.message;
        this.loading = false;
        console.error('Error loading Pokémon:', err);
      }
    });
  }
}