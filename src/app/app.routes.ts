import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./features/pokemon/components/pokemon-list/pokemon-list.component')
      .then(c => c.PokemonListComponent)
  },
  { 
    path: 'pokemon/:id',  
    loadComponent: () => import('./features/pokemon/components/pokemon-detail/pokemon-detail.component')
      .then(c => c.PokemonDetailComponent)
  },
  { 
    path: '**', 
    redirectTo: '' 
  }
];