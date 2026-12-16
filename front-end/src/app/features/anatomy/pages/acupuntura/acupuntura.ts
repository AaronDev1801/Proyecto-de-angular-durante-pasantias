import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input, signal, viewChild } from '@angular/core';

import { AnatomyViewer } from '../../components/anatomy-viewer/anatomy-viewer';
import { AppSidebar, type SidebarItem } from '../../../../shared/sidebar/app-sidebar';

interface CatalogPoint {
  code: string;
  datasetCode: string;
  name: string;
  meridian: string;
  alt?: string;
  region?: string;
  location?: string;
  clinical?: string;
}

const CATALOG: readonly CatalogPoint[] = [
  {
    code: 'IG4',
    datasetCode: 'LI4',
    name: 'Hegu',
    meridian: 'Intestino Grueso (Shou Yangming)',
    alt: 'Unión del Valle · LI4',
    region: 'Mano — Dorso entre 1.º y 2.º metacarpiano',
    location:
      'En el dorso de la mano, entre el primer y segundo hueso metacarpiano, aproximadamente en el punto medio del borde radial del segundo metacarpiano.',
    clinical:
      'Punto fuente (Yuan). Indicado en cefalea, dolor facial, odontalgia y rigidez cervical. Punción perpendicular 0.5–1.0 cun. Precaución en embarazo.'
  },
  { code: 'E36', datasetCode: 'ST36', name: 'Zusanli', meridian: 'Estómago (Zu Yangming)' },
  { code: 'PC6', datasetCode: 'PC6', name: 'Neiguan', meridian: 'Pericardio (Shou Jueyin)' },
  { code: 'VG20', datasetCode: 'GV20', name: 'Baihui', meridian: 'Vaso Gobernador (Du Mai)' },
  { code: 'C7', datasetCode: 'HT7', name: 'Shenmen', meridian: 'Corazón (Shou Shaoyin)' },
  { code: 'B6', datasetCode: 'SP6', name: 'Sanyinjiao', meridian: 'Bazo (Zu Taiyin)' },
  { code: 'H3', datasetCode: 'LR3', name: 'Taichong', meridian: 'Hígado (Zu Jueyin)' },
  { code: 'VC4', datasetCode: 'CV4', name: 'Guanyuan', meridian: 'Vaso Concepción (Ren Mai)' },
  { code: 'VC12', datasetCode: 'CV12', name: 'Zhongwan', meridian: 'Vaso Concepción (Ren Mai)' },
  { code: 'P7', datasetCode: 'LU7', name: 'Lieque', meridian: 'Pulmón (Shou Taiyin)' },
  { code: 'VB20', datasetCode: 'GB20', name: 'Fengchi', meridian: 'Vesícula Biliar (Zu Shaoyang)' },
  { code: 'V23', datasetCode: 'BL23', name: 'Shenshu', meridian: 'Vejiga (Zu Taiyang)' },
  { code: 'V40', datasetCode: 'BL40', name: 'Weizhong', meridian: 'Vejiga (Zu Taiyang)' },
  { code: 'ID3', datasetCode: 'SI3', name: 'Houxi', meridian: 'Intestino Delgado (Shou Taiyang)' }
];

@Component({
  selector: 'app-acupuntura',
  imports: [NgOptimizedImage, AppSidebar, AnatomyViewer],
  templateUrl: './acupuntura.html',
  styleUrl: './acupuntura.scss'
})
export class Acupuntura {
  readonly embedded = input(false);
  private readonly viewer = viewChild.required(AnatomyViewer);

  protected readonly navItems: readonly SidebarItem[] = [
    { label: 'Inicio', icon: 'home', route: '/' },
    { label: 'Referencias', icon: 'taxi_alert', route: '/referencias' },
    { label: 'Admisión', icon: 'folder', route: '/admision' },
    { label: 'Consulta', icon: 'airline_seat_recline_normal', route: '/consulta' },
    { label: 'Reportes', icon: 'article_person' },
    { label: 'Reporte Nominal', icon: 'bar_chart_4_bars', route: '/reporte-nominal' },
    { label: 'Plantillas', icon: 'draft' },
    { label: 'Configuración', icon: 'settings' }
  ];

  protected readonly query = signal('');
  protected readonly selectedCode = signal('IG4');
  protected readonly consultaCodes = signal<readonly string[]>(['E36', 'PC6']);
  protected readonly panelOpen = signal(true);
  protected readonly activeView = signal<'front' | 'back'>('front');

  protected readonly filteredPoints = computed(() => {
    const term = this.normalize(this.query().trim());
    if (!term) {
      return CATALOG;
    }
    return CATALOG.filter((p) =>
      this.normalize(`${p.code} ${p.datasetCode} ${p.name} ${p.alt ?? ''} ${p.meridian}`).includes(term)
    );
  });

  protected readonly selectedPoint = computed(
    () => CATALOG.find((p) => p.code === this.selectedCode()) ?? null
  );

  protected readonly consultaPoints = computed(() =>
    this.consultaCodes()
      .map((code) => CATALOG.find((p) => p.code === code))
      .filter((p): p is CatalogPoint => p !== undefined)
  );

  protected readonly selectedInConsulta = computed(() =>
    this.consultaCodes().includes(this.selectedCode())
  );

  protected onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected selectPoint(code: string): void {
    this.selectedCode.set(code);
    const point = CATALOG.find((p) => p.code === code);
    if (point) {
      this.viewer().focusPoint(point.datasetCode);
    }
  }

  protected onPointPicked(datasetCode: string): void {
    const point = CATALOG.find((p) => p.datasetCode === datasetCode);
    if (point) {
      this.selectedCode.set(point.code);
    }
  }

  protected isInConsulta(code: string): boolean {
    return this.consultaCodes().includes(code);
  }

  protected addToConsulta(): void {
    const code = this.selectedCode();
    if (!this.isInConsulta(code)) {
      this.consultaCodes.update((list) => [...list, code]);
    }
  }

  protected removeFromConsulta(code: string): void {
    this.consultaCodes.update((list) => list.filter((c) => c !== code));
  }

  protected setView(view: 'front' | 'back'): void {
    this.activeView.set(view);
    this.viewer().setView(view);
  }

  protected resetCamera(): void {
    this.activeView.set('front');
    this.viewer().resetView();
  }

  protected zoom(factor: number): void {
    this.viewer().zoomBy(factor);
  }

  protected togglePanel(): void {
    this.panelOpen.update((open) => !open);
  }

  private normalize(value: string): string {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }
}
