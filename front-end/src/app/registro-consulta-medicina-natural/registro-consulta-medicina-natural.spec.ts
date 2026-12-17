import { Component, input, model } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Esquema } from '../esquema/esquema';
import { AppSidebar } from '../shared/sidebar/app-sidebar';
import { routes } from '../app.routes';
import { RegistroConsultaMedicinaNatural } from './registro-consulta-medicina-natural';

@Component({
  selector: 'app-sidebar',
  template: '',
})
class AppSidebarStub {
  readonly items = input.required<readonly unknown[]>();
  readonly activeItem = model('Inicio');
}

@Component({
  selector: 'app-esquema',
  template: '<p>Contenido de Esquema</p>',
})
class EsquemaStub {}

describe('RegistroConsultaMedicinaNatural', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroConsultaMedicinaNatural],
    })
      .overrideComponent(RegistroConsultaMedicinaNatural, {
        remove: { imports: [AppSidebar, Esquema] },
        add: { imports: [AppSidebarStub, EsquemaStub] },
      })
      .compileComponents();
  });

  it('shows the four options without rendering content by default', () => {
    const fixture = TestBed.createComponent(RegistroConsultaMedicinaNatural);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const options = Array.from(element.querySelectorAll('[role="tab"]'));

    expect(options.map((option) => option.textContent?.trim())).toEqual([
      'Consulta primera vez en el año / por episodio',
      'Medicina Natural',
      'Discapacidades',
      'Enfermedades Crónicas',
    ]);
    expect(element.querySelector('#medicina-natural-panel')).toBeNull();
  });

  it('renders Esquema only when Medicina Natural is selected', () => {
    const fixture = TestBed.createComponent(RegistroConsultaMedicinaNatural);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    (element.querySelector('#consulta-option-0') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(element.querySelector('#medicina-natural-panel')).toBeNull();

    (element.querySelector('#consulta-option-1') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(element.querySelector('#medicina-natural-panel')?.textContent).toContain('Contenido de Esquema');

    (element.querySelector('#consulta-option-2') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(element.querySelector('#medicina-natural-panel')).toBeNull();
  });

  it('exposes the new registration route but not a direct Esquema route', () => {
    expect(routes.some((route) => route.path === 'consulta/registro-medicina-natural')).toBe(true);
    expect(routes.some((route) => route.path === 'esquema')).toBe(false);
  });
});
