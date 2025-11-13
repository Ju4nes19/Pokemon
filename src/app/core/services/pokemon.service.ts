import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private baseUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) { }

  getPokemonList(limit: number = 20, offset: number = 0): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`)
      .pipe(
        map(response => ({
          ...response,
          results: response.results.map((pokemon: any) => ({
            ...pokemon,
            id: this.extractPokemonId(pokemon.url),
            image: this.getPokemonImage(this.extractPokemonId(pokemon.url))
          }))
        }))
      );
  }

  getPokemonById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/pokemon/${id}`);
  }

  private extractPokemonId(url: string): number {
    const matches = url.match(/\/(\d+)\/$/);
    return matches ? parseInt(matches[1], 10) : 0;
  }

  private getPokemonImage(id: number): string {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  }
}