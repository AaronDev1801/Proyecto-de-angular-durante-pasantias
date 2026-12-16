import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Acupuntura } from '../features/anatomy/pages/acupuntura/acupuntura';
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

type ExamTab = 'Exámenes' | 'Acupuntura';

const NORMAL_ANORMAL = ['NORMAL', 'ANORMAL'];
const CANTIDAD_OPTIONS = ['BASTANTE', 'REGULAR', 'POCO'];
const FRECUENCIA_OPTIONS = ['1 VEZ AL DÍA', '2 VECES AL DÍA', '3 VECES AL DÍA', 'MÁS DE 3 VECES AL DÍA'];

@Component({
  selector: 'app-registro-consulta',
  imports: [NgOptimizedImage, AppSidebar, Acupuntura],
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

  protected readonly tabs: readonly ExamTab[] = ['Exámenes', 'Acupuntura'];
  protected readonly activeTab = signal<ExamTab>('Exámenes');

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
