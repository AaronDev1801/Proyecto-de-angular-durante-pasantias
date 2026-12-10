import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { AcupuncturePointInfo, PointValidationStatus } from '../../models/anatomy-point.model';
import { AnatomySelectionHit } from '../../models/anatomy-selection.model';

const VALIDATION_STATUS_LABELS: Record<PointValidationStatus, string> = {
  validated: 'Validado',
  pending_review: 'Pendiente de revisión',
  unverified: 'Sin verificar'
};

@Component({
  selector: 'app-anatomy-info-panel',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './anatomy-info-panel.html',
  styleUrl: './anatomy-info-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AnatomyInfoPanel {
  readonly selectedHit = input<AnatomySelectionHit | null>(null);
  readonly pointInfo = input<AcupuncturePointInfo | null>(null);

  readonly clearSelection = output<void>();
  readonly closePanel = output<void>();

  readonly validationLabel = computed(() => {
    const point = this.pointInfo();
    return point ? VALIDATION_STATUS_LABELS[point.validationStatus] : null;
  });

  onClearSelection(): void {
    this.clearSelection.emit();
  }

  onClosePanel(): void {
    this.closePanel.emit();
  }
}
