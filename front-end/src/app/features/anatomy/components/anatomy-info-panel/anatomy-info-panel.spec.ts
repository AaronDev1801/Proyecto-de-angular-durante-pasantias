import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcupuncturePointInfo } from '../../models/anatomy-point.model';
import { AnatomySelectionHit } from '../../models/anatomy-selection.model';
import { AnatomyInfoPanel } from './anatomy-info-panel';

describe('AnatomyInfoPanel', () => {
  let fixture: ComponentFixture<AnatomyInfoPanel>;
  let component: AnatomyInfoPanel;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnatomyInfoPanel]
    }).compileComponents();

    fixture = TestBed.createComponent(AnatomyInfoPanel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('muestra estado vacío cuando no hay selección ni punto', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Ningún punto seleccionado');
  });

  it('muestra estructura en preparación y coordenadas al recibir selección 3D sin punto clínico', () => {
    const hit: AnatomySelectionHit = {
      meshName: 'skin_male',
      localPoint: { x: 0.123, y: 1.456, z: -0.05 },
      worldPoint: { x: 0.123, y: 0.456, z: -0.05 },
      distance: 2.5,
      faceIndex: 10
    };

    fixture.componentRef.setInput('selectedHit', hit);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Sin punto clínico asociado');
    expect(el.textContent).toContain('skin_male');
    expect(el.textContent).toContain('Pendiente de datos validados');
  });

  it('muestra ficha completa cuando recibe un punto de acupuntura', () => {
    const point: AcupuncturePointInfo = {
      code: 'LI4',
      name: 'Hegu',
      meridian: 'Intestino Grueso',
      anatomicalLocation: 'Dorso de la mano, entre el 1.º y 2.º metacarpiano.',
      description: 'Punto Yuan del meridiano.',
      indications: ['Cefalea', 'Dolor dental'],
      source: 'Referencia anatómica validada',
      validationStatus: 'validated'
    };

    fixture.componentRef.setInput('pointInfo', point);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('LI4');
    expect(el.textContent).toContain('Hegu');
    expect(el.textContent).toContain('Intestino Grueso');
    expect(el.textContent).toContain('Validado');
    expect(el.textContent).toContain('Cefalea');
  });

  it('emite clearSelection y closePanel al pulsar botones', () => {
    const hit: AnatomySelectionHit = {
      meshName: 'skin_male',
      localPoint: { x: 0, y: 0, z: 0 },
      worldPoint: { x: 0, y: 0, z: 0 },
      distance: 1,
      faceIndex: null
    };
    fixture.componentRef.setInput('selectedHit', hit);
    fixture.detectChanges();

    let cleared = false;
    let closed = false;
    component.clearSelection.subscribe(() => (cleared = true));
    component.closePanel.subscribe(() => (closed = true));

    const el = fixture.nativeElement as HTMLElement;
    (el.querySelector('.clear-btn') as HTMLButtonElement).click();
    (el.querySelector('.icon-btn') as HTMLButtonElement).click();

    expect(cleared).toBe(true);
    expect(closed).toBe(true);
  });
});
