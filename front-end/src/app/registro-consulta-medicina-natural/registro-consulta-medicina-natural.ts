import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Esquema } from '../esquema/esquema';
import { RegistroConsulta } from '../registro-consulta/registro-consulta';
import { AppSidebar } from '../shared/sidebar/app-sidebar';

const REGISTRATION_OPTIONS = [
  'Consulta primera vez en el año / por episodio',
  'Medicina Natural',
  'Discapacidades',
  'Enfermedades Crónicas',
] as const;

type RegistrationOption = (typeof REGISTRATION_OPTIONS)[number];

@Component({
  selector: 'app-registro-consulta-medicina-natural',
  imports: [NgOptimizedImage, AppSidebar, Esquema],
  templateUrl: './registro-consulta-medicina-natural.html',
  styleUrls: [
    '../consulta/consulta.scss',
    '../registro-consulta/registro-consulta.scss',
    './registro-consulta-medicina-natural.scss',
  ],
})
export class RegistroConsultaMedicinaNatural extends RegistroConsulta {
  protected readonly options = REGISTRATION_OPTIONS;
  protected readonly activeOption = signal<RegistrationOption | null>(null);

  protected selectOption(option: RegistrationOption): void {
    this.activeOption.set(option);
  }
}
