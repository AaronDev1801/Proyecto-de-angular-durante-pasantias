import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Home } from '../home/home';
import { AppSidebar } from '../shared/sidebar/app-sidebar';

type PersonType = 'identificada' | 'recien-nacido';

@Component({
  selector: 'app-admision',
  imports: [NgOptimizedImage, AppSidebar],
  templateUrl: './admision.html',
  styleUrl: './admision.scss',
})
export class Admision extends Home {
  protected readonly personType = signal<PersonType>('identificada');
  protected readonly searchText = signal('');

  constructor() {
    super();
    this.select('Admisión');
  }

  protected setPersonType(type: PersonType): void {
    this.personType.set(type);
  }
}
