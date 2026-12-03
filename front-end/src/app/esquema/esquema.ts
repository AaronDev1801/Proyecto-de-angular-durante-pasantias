import { Component, computed, signal } from '@angular/core';

interface Servicio {
  id: string;
  title: string;
  shortLabel: string;
  enabled: boolean;
}

interface Configuracion {
  id: string;
  label: string;
}

const FRECUENCIA_OPTIONS = ['1 vez al día', '2 veces al día', '3 veces al día', 'Semanal'];

@Component({
  selector: 'app-esquema',
  templateUrl: './esquema.html',
  styleUrl: './esquema.scss',
})
export class Esquema {
  protected readonly frecuencias = FRECUENCIA_OPTIONS;

  protected readonly configuraciones: Configuracion[] = [
    { id: 'partes', label: 'Partes del cuerpo a tratar...' },
    { id: 'tecnicas', label: 'Técnicas a aplicar...' },
    { id: 'instrumentos', label: 'Instrumentación a usar...' },
  ];

  protected readonly servicios = signal<Servicio[]>([
    { id: 'fisioterapia', title: 'Fisioterapia', shortLabel: 'Fisioterapia', enabled: true },
    { id: 'medicina-natural', title: 'Medicina Natural', shortLabel: 'Medicina natural', enabled: true },
    { id: 'clinica-dolor', title: 'Clínica del dolor', shortLabel: 'Clínica del dolor', enabled: true },
  ]);

  protected readonly activos = computed(() => this.servicios().filter((s) => s.enabled));

  protected toggle(id: string, event: Event): void {
    const enabled = (event.target as HTMLInputElement).checked;
    this.servicios.update((list) => list.map((s) => (s.id === id ? { ...s, enabled } : s)));
  }
}
