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

  protected readonly historyOpen = signal(false);
  protected readonly medicoLegal = signal(false);
  protected readonly copied = signal(false);

  constructor() {
    super();
    this.activeNav.set('Consulta');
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
