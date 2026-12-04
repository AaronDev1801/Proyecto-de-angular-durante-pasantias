import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

export interface AdmisionModalData {
  paciente: string;
  expedienteUnico: string;
}

export interface AdmisionModalResult {
  medicoLegal: boolean;
  procedencia: string;
  silais: string;
  unidad: string;
  especialidadOrigen: string;
  fechaIngreso: Date;
  horaIngreso: string;
  especialidad: string;
  personalSalud: string;
  motivo: string;
  categoriaFinanciamiento: string;
  medioTransporte: string;
  lugarAtencion: string;
}

@Component({
  selector: 'app-admision-modal',
  imports: [
    ReactiveFormsModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './admision-modal.html',
  styleUrl: './admision-modal.scss',
})
export class AdmisionModal {
  private readonly dialogRef = inject<MatDialogRef<AdmisionModal, AdmisionModalResult>>(
    MatDialogRef,
    { optional: true },
  );
  protected readonly data = inject<AdmisionModalData>(MAT_DIALOG_DATA, { optional: true }) ?? {
    paciente: 'Paciente de prueba',
    expedienteUnico: '000000',
  };

  protected readonly silais = ['SILAIS MANAGUA'];
  protected readonly unidades = ['POLICLINICO IRANI'];
  protected readonly especialidadesOrigen = ['FISIATRIA'];
  protected readonly especialidades = ['MEDICINA NATURAL'];
  protected readonly personal: string[] = [];
  protected readonly categorias = ['NO ADMISIONADO'];
  protected readonly medios = ['NO ADMISIONADO'];
  protected readonly lugares = ['UNIDAD DE SALUD'];

  protected readonly form = inject(FormBuilder).nonNullable.group({
    medicoLegal: false,
    procedencia: { value: 'REFERIDO', disabled: true },
    silais: ['SILAIS MANAGUA', Validators.required],
    unidad: 'POLICLINICO IRANI',
    especialidadOrigen: ['FISIATRIA', Validators.required],
    fechaIngreso: [new Date(2026, 8, 21), Validators.required],
    horaIngreso: '10:00:23',
    especialidad: 'MEDICINA NATURAL',
    personalSalud: '',
    motivo: 'Lorem ipsum',
    categoriaFinanciamiento: '',
    medioTransporte: '',
    lugarAtencion: 'UNIDAD DE SALUD',
  });

  static open(dialog: MatDialog, data: AdmisionModalData) {
    return dialog.open<AdmisionModal, AdmisionModalData, AdmisionModalResult>(AdmisionModal, {
      data,
      width: '1100px',
      maxWidth: '95vw',
      panelClass: 'admision-modal-panel',
      autoFocus: 'first-tabbable',
    });
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.dialogRef?.close(this.form.getRawValue());
  }

  protected close(): void {
    this.dialogRef?.close();
  }
}
