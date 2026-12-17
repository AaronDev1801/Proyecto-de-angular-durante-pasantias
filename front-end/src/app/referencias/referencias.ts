import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Home } from '../home/home';
import { AppSidebar } from '../shared/sidebar/app-sidebar';

interface SelectField {
  id: string;
  label: string;
  options: string[];
}

interface ReferenceRow {
  sheet: string;
  record: string;
  name: string;
  date: string;
  reason: string;
  specialty: string;
  origin: string;
  urgency: string;
  reference: string;
  sender: string;
  status: string;
}

@Component({
  selector: 'app-referencias',
  imports: [NgOptimizedImage, AppSidebar],
  templateUrl: './referencias.html',
  styleUrls: ['../consulta/consulta.scss', './referencias.scss'],
})
export class Referencias extends Home {
  private readonly router = inject(Router);

  protected readonly columns = [
    'No. hoja origen',
    'Expediente clínico',
    'Nombre completo',
    'Fecha envío',
    'Motivo',
    'Especialidad',
    'Origen',
    'Tipo urgencia',
    'Referencia',
    'Personal envía',
    '¿Estado referencia?',
    'Opciones',
  ];

  protected readonly statusOptions = ['NO ADMISIONADO', 'ADMISIONADO'];
  protected readonly conditionOptions = ['RECIBIDAS', 'ENVIADAS'];

  protected readonly specialtyField: SelectField = {
    id: 'especialidad',
    label: 'Especialidad',
    options: ['FISIOTERAPIA'],
  };
  protected readonly counterField: SelectField = {
    id: 'contrareferencia',
    label: '¿Es contrareferencia?',
    options: ['SÍ', 'NO'],
  };
  protected readonly sexField: SelectField = {
    id: 'sexo',
    label: 'Sexo',
    options: ['Hombre', 'Mujer'],
  };

  protected readonly pageSizes = [5, 10, 25];
  protected readonly pageSize = signal(5);
  protected readonly pageIndex = signal(0);
  protected readonly searchText = signal('');
  protected readonly status = signal('NO ADMISIONADO');
  protected readonly condition = signal('RECIBIDAS');
  protected readonly openMenuIndex = signal<number | null>(null);

  protected readonly rows = signal<ReferenceRow[]>([
    {
      sheet: '21550',
      record: '001JESZM28099701',
      name: 'JOHARDY ELIEZER SILVA ZAMORA',
      date: '01/06/2026',
      reason: 'LOREM IPSUM',
      specialty: 'FISIOTERAPIA',
      origin: 'HOSPITAL ANTONIO LENIN FOSECA',
      urgency: 'NO URGENTE',
      reference: 'REFERENCIA',
      sender: 'GIRALDO PAEZ RODRIGUEZ',
      status: 'NO ADMISIONADO',
    },
  ]);

  protected readonly total = signal(10);

  protected readonly visibleRows = computed<(ReferenceRow | null)[]>(() => {
    const term = this.searchText().trim().toLowerCase();
    const filtered = this.rows().filter(
      (row) => !term || Object.values(row).some((v) => v.toLowerCase().includes(term)),
    );
    const size = this.pageSize();
    const start = this.pageIndex() * size;
    const page: (ReferenceRow | null)[] = filtered.slice(start, start + size);
    while (page.length < size) {
      page.push(null);
    }
    return page;
  });

  protected readonly rangeLabel = computed(() => {
    const size = this.pageSize();
    const start = this.pageIndex() * size + 1;
    const end = Math.min(start + size - 1, this.total());
    return `${start}-${end} de ${this.total()}`;
  });

  protected readonly hasPrev = computed(() => this.pageIndex() > 0);
  protected readonly hasNext = computed(() => (this.pageIndex() + 1) * this.pageSize() < this.total());

  constructor() {
    super();
    this.activeNav.set('Referencias');
  }

  protected setPageSize(value: string): void {
    this.pageSize.set(Number(value));
    this.pageIndex.set(0);
  }

  protected prev(): void {
    if (this.hasPrev()) {
      this.pageIndex.update((i) => i - 1);
    }
  }

  protected next(): void {
    if (this.hasNext()) {
      this.pageIndex.update((i) => i + 1);
    }
  }

  protected toggleMenu(index: number): void {
    this.openMenuIndex.update((openIndex) => (openIndex === index ? null : index));
  }

  protected closeMenu(): void {
    this.openMenuIndex.set(null);
  }

  protected newAdmission(): void {
    this.closeMenu();
    void this.router.navigateByUrl('/admision-modal');
  }

  protected printSheet(): void {
    this.closeMenu();
    window.print();
  }

  protected clear(): void {
    this.status.set('NO ADMISIONADO');
    this.condition.set('RECIBIDAS');
    this.searchText.set('');
  }
}
