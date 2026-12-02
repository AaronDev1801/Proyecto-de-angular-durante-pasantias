import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Home } from '../home/home';

interface InfoField {
  label: string;
  value: string;
}

interface SummaryItem {
  label: string;
  value: string;
}

interface ExamRow {
  descripcion: string;
  confirma: string;
  detalle: string;
}

interface ExamSection {
  id: string;
  title: string;
  viewBox: string;
  width: number;
  height: number;
  path: string;
  descriptions: string[];
  confirmations: string[];
}

interface ExamTab {
  label: string;
  width: number;
  height: number;
  viewBox: string;
  path: string;
}

const CONFIRMATIONS = ['NORMAL', 'ANORMAL', 'NO EVALUADO'];

@Component({
  selector: 'app-registro-consulta',
  imports: [NgOptimizedImage],
  templateUrl: './registro-consulta.html',
  styleUrls: ['../consulta/consulta.scss', './registro-consulta.scss'],
})
export class RegistroConsulta extends Home {
  protected readonly sheetNumber = '12804';
  protected readonly expediente = '001JESZM28099701';
  protected readonly sexo = 'HOMBRE';
  protected readonly chronicDiseases = 'NO';
  protected readonly disability = 'NO';

  protected readonly personalFields: InfoField[] = [
    { label: 'Identificación', value: '0012809970013Y' },
    { label: 'Tipo De Sangre', value: 'No definido' },
    { label: 'Estado', value: 'Activo' },
    { label: 'Nombre Completo', value: 'JOHARDY ELIEZER SILVA ZAMORA' },
    { label: 'Edad', value: '048 años, 10 meses, 03 días' },
    { label: 'Fecha de Nacimiento', value: '28/11/1977' },
    { label: 'Teléfono', value: '-' },
  ];

  protected readonly addressFields: InfoField[] = [
    { label: 'País', value: 'NICARAGUA' },
    { label: 'Departamento', value: 'MANAGUA' },
    { label: 'Municipio', value: 'MANAGUA' },
    { label: 'Comunidad', value: '10 DE MAYO' },
    { label: 'Dirección/Domicilio', value: 'BO. EL RIGUERO, IGLESIA MARIA DE LOS ANGELES 150MTS. S.' },
    { label: 'Sector Reside', value: '' },
    { label: 'Unidad Reside', value: '' },
    { label: 'Distrito', value: 'UNO' },
  ];

  protected readonly summary: SummaryItem[] = [
    { label: 'Código', value: '13168' },
    { label: 'Nombre Completo', value: 'GIRADO PAEZ RODRIGUEZ' },
    { label: 'Especialidad', value: 'FISIATRÍA' },
  ];

  protected readonly tabs: ExamTab[] = [
    {
      label: 'Consulta primera vez en el año / por episodio',
      width: 18,
      height: 20,
      viewBox: '0 0 18 20',
      path: 'M2 20C1.45 20 0.98 19.8 0.59 19.41C0.2 19.02 0 18.55 0 18V4C0 3.45 0.2 2.98 0.59 2.59C0.98 2.2 1.45 2 2 2H3V0H5V2H13V0H15V2H16C16.55 2 17.02 2.2 17.41 2.59C17.8 2.98 18 3.45 18 4V18C18 18.55 17.8 19.02 17.41 19.41C17.02 19.8 16.55 20 16 20H2ZM2 18H16V8H2V18ZM2 6H16V4H2V6Z',
    },
    {
      label: 'Medicina Natural',
      width: 20,
      height: 19,
      viewBox: '0 0 20 19',
      path: 'M2.82 16.32C1.94 15.48 1.25 14.51 0.75 13.41C0.25 12.31 0 11.17 0 10C0 8.82 0.24 7.66 0.71 6.52C1.18 5.37 1.94 4.3 3 3.29C3.69 2.64 4.54 2.08 5.55 1.61C6.56 1.15 7.75 0.78 9.13 0.51C10.52 0.24 12.1 0.08 13.87 0.02C15.65 -0.04 17.63 0.03 19.83 0.22C19.99 2.19 20.03 4.01 19.98 5.67C19.92 7.32 19.76 8.82 19.49 10.15C19.23 11.49 18.85 12.65 18.37 13.65C17.89 14.64 17.3 15.48 16.59 16.15C15.55 17.14 14.45 17.86 13.28 18.32C12.12 18.77 10.92 19 9.71 19C8.43 19 7.19 18.76 5.97 18.29C4.76 17.81 3.71 17.16 2.82 16.32Z',
    },
    {
      label: 'Discapacidades',
      width: 14,
      height: 20,
      viewBox: '0 0 14 20',
      path: 'M5.59 3.41C5.2 3.02 5 2.55 5 2C5 1.45 5.2 0.98 5.59 0.59C5.98 0.2 6.45 0 7 0C7.55 0 8.02 0.2 8.41 0.59C8.8 0.98 9 1.45 9 2C9 2.55 8.8 3.02 8.41 3.41C8.02 3.8 7.55 4 7 4C6.45 4 5.98 3.8 5.59 3.41ZM12 20V15H7C6.45 15 5.98 14.8 5.59 14.41C5.2 14.02 5 13.55 5 13V7C5 6.45 5.2 5.98 5.59 5.59C5.98 5.2 6.45 5 7 5C7.4 5 7.75 5.09 8.04 5.26C8.33 5.44 8.64 5.72 8.98 6.1C9.89 7.2 10.72 7.95 11.46 8.36C12.2 8.77 13.05 8.98 14 9V11C13.12 11 12.23 10.81 11.33 10.43C10.43 10.04 9.65 9.58 9 9.05V12.5H12C12.55 12.5 13.02 12.7 13.41 13.09C13.8 13.48 14 13.95 14 14.5V20H12Z',
    },
    {
      label: 'Enfermedades Crónicas',
      width: 22,
      height: 20,
      viewBox: '0 0 22 20',
      path: 'M7.59 3.41C7.2 3.02 7 2.55 7 2C7 1.45 7.2 0.98 7.59 0.59C7.98 0.2 8.45 0 9 0C9.55 0 10.02 0.2 10.41 0.59C10.8 0.98 11 1.45 11 2C11 2.55 10.8 3.02 10.41 3.41C10.02 3.8 9.55 4 9 4C8.45 4 7.98 3.8 7.59 3.41ZM20.6 20L17.9 17.3C17.53 17.53 17.15 17.71 16.75 17.83C16.35 17.94 15.93 18 15.5 18C14.25 18 13.19 17.56 12.31 16.69C11.44 15.81 11 14.75 11 13.5C11 12.25 11.44 11.19 12.31 10.31C13.19 9.44 14.25 9 15.5 9C16.75 9 17.81 9.44 18.69 10.31C19.56 11.19 20 12.25 20 13.5C20 13.93 19.94 14.35 19.83 14.75C19.71 15.15 19.53 15.53 19.3 15.9L22 18.6L20.6 20ZM6 20V7C4.98 6.92 3.98 6.8 2.98 6.64C1.98 6.48 0.98 6.27 0 6L0.5 4C1.9 4.38 3.3 4.65 4.71 4.79C6.12 4.93 7.55 5 9 5C10.45 5 11.88 4.93 13.29 4.79C14.7 4.65 16.1 4.38 17.5 4L18 6C17.02 6.27 16.03 6.48 15.03 6.64C14.03 6.8 13.02 6.92 12 7V8.03C11.1 8.61 10.38 9.38 9.83 10.34C9.28 11.3 9 12.35 9 13.5V14H8V20H6Z',
    },
  ];

  protected readonly activeTab = signal('Medicina Natural');

  protected readonly examsEnabled = signal(true);

  protected readonly sections: ExamSection[] = [
    {
      id: 'piel',
      title: 'PIEL Y TEGUMENTOS',
      viewBox: '0 0 18 20',
      width: 18,
      height: 20,
      path: 'M7.59 3.41C7.2 3.02 7 2.55 7 2C7 1.45 7.2 0.98 7.59 0.59C7.98 0.2 8.45 0 9 0C9.55 0 10.02 0.2 10.41 0.59C10.8 0.98 11 1.45 11 2C11 2.55 10.8 3.02 10.41 3.41C10.02 3.8 9.55 4 9 4C8.45 4 7.98 3.8 7.59 3.41ZM6 20V7H0V5H18V7H12V20H10V14H8V20H6Z',
      descriptions: ['INTEGRIDAD', 'HUMEDAD', 'TEMPERATURA'],
      confirmations: CONFIRMATIONS,
    },
    {
      id: 'cabello',
      title: 'CABELLO',
      viewBox: '0 0 20 21',
      width: 20,
      height: 21,
      path: 'M14 21C13.72 21 13.48 20.9 13.29 20.71C13.1 20.52 13 20.28 13 20C13 19.72 13.1 19.48 13.29 19.29C13.48 19.1 13.72 19 14 19H17V18H14C13.72 18 13.48 17.9 13.29 17.71C13.1 17.52 13 17.28 13 17C13 16.72 13.1 16.48 13.29 16.29C13.48 16.1 13.72 16 14 16H17V15H14C13.72 15 13.48 14.9 13.29 14.71C13.1 14.52 13 14.28 13 14C13 13.72 13.1 13.48 13.29 13.29C13.48 13.1 13.72 13 14 13H17V12H14C13.72 12 13.48 11.9 13.29 11.71C13.1 11.52 13 11.28 13 11C13 10.72 13.1 10.48 13.29 10.29C13.48 10.1 13.72 10 14 10H17V9H14C13.72 9 13.48 8.9 13.29 8.71C13.1 8.52 13 8.28 13 8C13 7.72 13.1 7.48 13.29 7.29C13.48 7.1 13.72 7 14 7H17V6H14C13.72 6 13.48 5.9 13.29 5.71C13.1 5.52 13 5.28 13 5C13 4.72 13.1 4.48 13.29 4.29C13.48 4.1 13.72 4 14 4H18C18.55 4 19.02 4.2 19.41 4.59C19.8 4.98 20 5.45 20 6V19C20 19.55 19.8 20.02 19.41 20.41C19.02 20.8 18.55 21 18 21H14ZM8.83 11.38C9.61 10.29 10 9 10 7.5C10 6 9.61 4.71 8.83 3.63C8.04 2.54 7.1 2 6 2C4.9 2 3.96 2.54 3.18 3.63C2.39 4.71 2 6 2 7.5C2 9 2.39 10.29 3.18 11.38C3.96 12.46 4.9 13 6 13C7.1 13 8.04 12.46 8.83 11.38ZM6 21C5.2 21 4.54 20.7 4.03 20.11C3.51 19.52 3.31 18.83 3.43 18.03L3.83 14.5C2.69 13.95 1.77 13.05 1.06 11.79C0.35 10.53 0 9.1 0 7.5C0 5.42 0.58 3.65 1.75 2.19C2.92 0.73 4.33 0 6 0C7.67 0 9.08 0.73 10.25 2.19C11.42 3.65 12 5.42 12 7.5C12 9.1 11.65 10.53 10.94 11.79C10.23 13.05 9.31 13.95 8.18 14.5L8.58 18.03C8.69 18.83 8.49 19.52 7.98 20.11C7.46 20.7 6.8 21 6 21Z',
      descriptions: ['ASPECTO', 'IMPLANTACIÓN', 'DISTRIBUCIÓN'],
      confirmations: CONFIRMATIONS,
    },
    {
      id: 'lengua',
      title: 'LENGUA',
      viewBox: '0 0 22 14',
      width: 22,
      height: 14,
      path: 'M10.35 12H11.65C13.45 12 14.92 11.61 16.06 10.83C17.2 10.04 18.23 9 19.13 7.7C18.13 8 16.91 8.29 15.48 8.58C14.04 8.86 12.55 9 11 9C9.45 9 7.96 8.85 6.54 8.56C5.11 8.27 3.9 7.98 2.9 7.7C3.8 9 4.82 10.04 5.95 10.83C7.08 11.61 8.55 12 10.35 12ZM10.35 14C7.9 14 5.72 13.26 3.8 11.78C1.88 10.29 0.62 8.37 0 6L5.05 0.95C5.33 0.67 5.65 0.44 6.01 0.26C6.37 0.09 6.75 0 7.15 0C7.45 0 7.75 0.05 8.04 0.16C8.33 0.27 8.6 0.41 8.85 0.58L11 2L13.15 0.58C13.4 0.41 13.67 0.27 13.96 0.16C14.25 0.05 14.55 0 14.85 0C15.25 0 15.63 0.09 15.99 0.26C16.35 0.44 16.67 0.67 16.95 0.95L22 6C21.38 8.37 20.12 10.29 18.2 11.78C16.28 13.26 14.1 14 11.65 14H10.35Z',
      descriptions: ['COLOR', 'TEXTURA', 'HUMEDAD'],
      confirmations: ['ROSADO NORMAL Y SALUDABLE', 'PÁLIDA', 'SABURRAL'],
    },
  ];

  protected readonly rows = signal<Record<string, ExamRow[]>>({
    piel: [{ descripcion: 'INTEGRIDAD', confirma: 'NORMAL', detalle: 'Lorem ipsum' }],
    cabello: [{ descripcion: 'ASPECTO', confirma: 'NORMAL', detalle: 'Lorem ipsum' }],
    lengua: [{ descripcion: 'COLOR', confirma: 'ROSADO NORMAL Y SALUDABLE', detalle: 'Lorem ipsum' }],
  });

  protected readonly drafts = signal<Record<string, ExamRow>>({});

  protected readonly historyOpen = signal(false);
  protected readonly medicoLegal = signal(false);
  protected readonly copied = signal(false);

  constructor() {
    super();
    this.activeNav.set('Consulta');
  }

  protected sectionRows(id: string): ExamRow[] {
    return this.rows()[id] ?? [];
  }

  protected draft(id: string, field: keyof ExamRow): string {
    return this.drafts()[id]?.[field] ?? '';
  }

  protected setDraft(id: string, field: keyof ExamRow, event: Event): void {
    const value = (event.target as HTMLInputElement | HTMLSelectElement).value;
    this.drafts.update((all) => {
      const current = all[id] ?? { descripcion: '', confirma: '', detalle: '' };
      return {
        ...all,
        [id]: { ...current, [field]: value },
      };
    });
  }

  protected addRow(id: string): void {
    const row = this.drafts()[id];
    if (!row?.descripcion || !row.confirma) {
      return;
    }
    this.rows.update((all) => ({ ...all, [id]: [...(all[id] ?? []), row] }));
    this.drafts.update((all) => ({ ...all, [id]: { descripcion: '', confirma: '', detalle: '' } }));
  }

  protected removeRow(id: string, index: number): void {
    this.rows.update((all) => ({ ...all, [id]: (all[id] ?? []).filter((_, i) => i !== index) }));
  }

  protected toggleExams(): void {
    this.examsEnabled.update((value) => !value);
  }

  protected toggleHistory(): void {
    this.historyOpen.update((open) => !open);
  }

  protected toggleMedicoLegal(): void {
    this.medicoLegal.update((value) => !value);
  }

  protected async copyExpediente(): Promise<void> {
    await navigator.clipboard.writeText(this.expediente);
    this.copied.set(true);
  }
}
