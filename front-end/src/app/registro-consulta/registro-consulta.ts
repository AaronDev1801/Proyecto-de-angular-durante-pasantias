import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Home } from '../home/home';
import { AppSidebar } from '../shared/sidebar/app-sidebar';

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
  confirmations: Record<string, string[]>;
}

interface ExamTab {
  label: string;
  width: number;
  height: number;
  viewBox: string;
  path: string;
}

const NORMAL_ANORMAL = ['NORMAL', 'ANORMAL'];
const CANTIDAD_OPTIONS = ['BASTANTE', 'REGULAR', 'POCO'];
const FRECUENCIA_OPTIONS = ['1 VEZ AL DÍA', '2 VECES AL DÍA', '3 VECES AL DÍA', 'MÁS DE 3 VECES AL DÍA'];

@Component({
  selector: 'app-registro-consulta',
  imports: [NgOptimizedImage, AppSidebar],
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
      confirmations: {
        'COLOR, TEXTURA, HIDRATACIÓN': NORMAL_ANORMAL,
        INTEGRIDAD: NORMAL_ANORMAL,
        UÑAS: NORMAL_ANORMAL,
      },
    },
    {
      id: 'cabello',
      title: 'CABELLO',
      confirmations: {
        COLOR: NORMAL_ANORMAL,
        ASPECTO: NORMAL_ANORMAL,
      },
    },
    {
      id: 'lengua',
      title: 'LENGUA',
      confirmations: {
        COLOR: [
          'ROSADO NORMAL Y SALUDABLE',
          'ROJO INTENSO',
          'ROJO BRILLANTE',
          'PÁLIDO',
          'BLANCO',
          'AMARILLO',
          'MARRÓN',
        ],
        CAPAS: ['FINA Y BLANQUECINA NORMAL', 'GRUESA Y BLANCA', 'AMARILLENTA', 'MARRÓN O NEGRA', 'AUSENTE'],
        'PARTES AFECTADAS': ['PUNTA', 'PORCIÓN ORAL', 'BASE', 'DORSO', 'CARA INFERIOR', 'BORDES LATERALES'],
        CAUSAS: [
          'HIGIENE BUCAL',
          'CONSUMO DE TABACO',
          'INGESTA DE CAFÉ, TÉ, ALCOHOL',
          'HIDRATACIÓN',
          'USO DE ANTIBIÓTICOS',
          'INFECCIÓN POR HONGOS',
          'ENFERMEDADES SISTÉMICAS',
        ],
      },
    },
    {
      id: 'heces',
      title: 'HECES',
      confirmations: {
        COLOR: ['MARRÓN', 'VERDE', 'AMARILLO', 'NEGRO', 'ROJO BRILLANTE'],
        OLOR: ['OLOR CARACTERÍSTICO NORMAL', 'OLOR MUY FUERTE'],
        CONSISTENCIA: ['BLANDAS', 'COMPLETAMENTE LÍQUIDAS', 'BOLITAS DURAS Y SEPARADAS'],
        CANTIDAD: CANTIDAD_OPTIONS,
        FRECUENCIA: FRECUENCIA_OPTIONS,
      },
    },
    {
      id: 'orina',
      title: 'ORINA',
      confirmations: {
        COLOR: ['TRANSPARENTE O INCOLORA', 'AMARILLO PÁLIDO', 'ROJO', 'NARANJA', 'MARRÓN OSCURO'],
        OLOR: ['SIN MAL OLOR', 'MAL OLOR LEVE', 'MAL OLOR INTENSO', 'FÉTIDO'],
        CANTIDAD: CANTIDAD_OPTIONS,
        FRECUENCIA: FRECUENCIA_OPTIONS,
      },
    },
    {
      id: 'sudoración',
      title: 'SUDORACIÓN',
      confirmations: {
        'PARTE DEL CUERPO': [
          'MUSLO',
          'PIERNA',
          'PIES',
          'BRAZO',
          'ANTEBRAZO',
          'PALMA DE LA MANO',
          'ESPALDA',
          'FRENTE',
          'CUERO CABELLUDO',
          'CARA',
          'NARIZ',
          'LABIOS',
          'MEJILLAS',
          'PLANTAS DE LOS PIES',
          'PECHO',
          'ABDOMEN',
          'INGLE',
          'REGIÓN GENITAL',
          'CUELLO',
        ],
        'HORA DEL DÍA': ['MAÑANA', 'TARDE', 'NOCHE'],
        OLOR: ['MAL OLOR', 'SIN MAL OLOR'],
        CANTIDAD: CANTIDAD_OPTIONS,
      },
    },
    {
      id: 'color_favorito',
      title: 'COLOR FAVORITO',
      confirmations: {
        COLOR: [
          'BLANCO',
          'NEGRO',
          'GRIS',
          'ROJO',
          'NARANJA',
          'AMARILLO',
          'VERDE',
          'AZUL',
          'VIOLETA',
          'ROSA',
          'MARRÓN',
        ],
      },
    },
    {
      id: 'sabor_favorito',
      title: 'SABOR FAVORITO',
      confirmations: {
        SABOR: ['DULCE', 'SALADO', 'AMARGO', 'ÁCIDO', 'NINGUNO'],
      },
    },
    {
      id: 'emocion_prevaleciente',
      title: 'EMOCIÓN PREVALECIENTE',
      confirmations: {
        EMOCIÓN: ['ALEGRÍA', 'TRISTEZA', 'MIEDO', 'IRA', 'PREOCUPACIÓN'],
      },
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

  protected descriptionsFor(section: ExamSection): string[] {
    return Object.keys(section.confirmations);
  }

  protected confirmationsFor(section: ExamSection): string[] {
    const selected = this.draft(section.id, 'descripcion');
    return selected ? (section.confirmations[selected] ?? []) : [];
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
        [id]: {
          ...current,
          [field]: value,
          ...(field === 'descripcion' ? { confirma: '' } : {}),
        },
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
