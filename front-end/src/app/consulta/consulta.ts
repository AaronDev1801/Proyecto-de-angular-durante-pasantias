import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Home } from '../home/home';
import { AppSidebar } from '../shared/sidebar/app-sidebar';

interface SelectField {
  id: string;
  label: string;
  floating: boolean;
  options: string[];
  value: string;
}

@Component({
  selector: 'app-consulta',
  imports: [NgOptimizedImage, AppSidebar],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss',
})
export class Consulta extends Home {
  protected readonly admissionFields = signal<SelectField[]>([
    {
      id: 'estado-1',
      label: 'Estado de admisión',
      floating: true,
      options: ['ADMISIONADO', 'EN CONSULTA', 'ATENDIDO'],
      value: 'ADMISIONADO',
    },
    {
      id: 'estado-2',
      label: 'Estado de admisión',
      floating: true,
      options: ['ADMISIONADO', 'EN CONSULTA', 'ATENDIDO'],
      value: '',
    },
  ]);

  protected readonly yesNoFields: SelectField[] = [
    { id: 'signos', label: '¿Signos vitales?', floating: false, options: ['SÍ', 'NO'], value: '' },
    { id: 'cie', label: '¿Códificador CIE?', floating: false, options: ['SÍ', 'NO'], value: '' },
  ];

  protected readonly sexField: SelectField = {
    id: 'sexo',
    label: 'Sexo',
    floating: false,
    options: ['Hombre', 'Mujer'],
    value: '',
  };

  protected readonly searchText = signal('');

  constructor() {
    super();
    this.activeNav.set('Consulta');
  }

  protected setEstado(index: number, value: string): void {
    this.admissionFields.update((fields) =>
      fields.map((field, i) => (i === index ? { ...field, value } : field)),
    );
  }

  protected clear(): void {
    this.admissionFields.update((fields) => fields.map((field) => ({ ...field, value: '' })));
    this.searchText.set('');
  }
}
