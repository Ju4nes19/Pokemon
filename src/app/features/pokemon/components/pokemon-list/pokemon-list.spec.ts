import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Component } from '@angular/core';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  template: ''
})
export class PokemonListComponent {}

describe('PokemonList', () => {
  let component: PokemonListComponent;
  let fixture: ComponentFixture<PokemonListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PokemonListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
