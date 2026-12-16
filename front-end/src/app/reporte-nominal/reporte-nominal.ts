import { NgOptimizedImage } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { Home } from '../home/home';
import { AppSidebar } from '../shared/sidebar/app-sidebar';

interface FilterCheckbox {
  id: string;
  label: string;
  disabled: boolean;
}

interface SelectFilter {
  id: string;
  label: string;
}

@Component({
  selector: 'app-reporte-nominal',
  imports: [NgOptimizedImage, AppSidebar],
  templateUrl: './reporte-nominal.html',
  styleUrls: ['../home/home.scss', './reporte-nominal.scss'],
})
export class ReporteNominal extends Home {
  protected readonly checkboxes: FilterCheckbox[] = [
    { id: 'fecha', label: 'Fecha', disabled: false },
    { id: 'silais', label: 'Silais', disabled: false },
    { id: 'sexo', label: 'Sexo', disabled: true },
    { id: 'identificacion', label: 'Identificación', disabled: false },
    { id: 'expediente', label: 'Expediente', disabled: false },
    { id: 'nombres', label: 'Nombres', disabled: false },
  ];

  protected readonly nacionalidad: SelectFilter = { id: 'nacionalidad', label: 'Nacionalidad' };
  protected readonly estado: SelectFilter = { id: 'estado', label: 'Estado de admisión' };
  protected readonly especialidad: SelectFilter = { id: 'especialidad', label: 'Especialidad' };

  protected readonly columns = ['N HOJA', 'FECHA', 'PACIENTE', 'EXPEDIENTE UNICO', 'DIRECCION', 'EDAD'];

  protected readonly pageSizes = [5, 10, 25];
  protected readonly pageSize = signal(5);
  protected readonly page = signal(0);
  protected readonly total = 10;
  protected readonly checked = signal<ReadonlySet<string>>(new Set());
  protected readonly personal = signal('');

  protected readonly rows = computed(() =>
    Array.from({ length: Math.min(this.pageSize(), this.total) }, (_, i) => i),
  );
  protected readonly rangeLabel = computed(() => {
    const start = this.page() * this.pageSize() + 1;
    const end = Math.min(start + this.pageSize() - 1, this.total);
    return `${start}-${end} de ${this.total}`;
  });
  protected readonly hasPrev = computed(() => this.page() > 0);
  protected readonly hasNext = computed(() => (this.page() + 1) * this.pageSize() < this.total);

  constructor() {
    super();
    this.activeNav.set('Reporte Nominal');
  }

  protected toggle(id: string): void {
    this.checked.update((set) => {
      const next = new Set(set);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  protected setPageSize(event: Event): void {
    this.pageSize.set(Number((event.target as HTMLSelectElement).value));
    this.page.set(0);
  }

  protected prev(): void {
    if (this.hasPrev()) this.page.update((p) => p - 1);
  }

  protected next(): void {
    if (this.hasNext()) this.page.update((p) => p + 1);
  }
}
