import { Component, input, model } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { Acupuntura } from '../features/anatomy/pages/acupuntura/acupuntura';
import { AppSidebar } from '../shared/sidebar/app-sidebar';
import { RegistroConsulta } from './registro-consulta';

@Component({
  selector: 'app-sidebar',
  template: '',
})
class AppSidebarStub {
  readonly items = input.required<readonly unknown[]>();
  readonly activeItem = model('Inicio');
}

@Component({
  selector: 'app-acupuntura',
  template: '<p>Vista integrada de acupuntura</p>',
})
class AcupunturaStub {
  readonly embedded = input(false);
}

describe('RegistroConsulta', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroConsulta],
    })
      .overrideComponent(RegistroConsulta, {
        remove: { imports: [AppSidebar, Acupuntura] },
        add: { imports: [AppSidebarStub, AcupunturaStub] },
      })
      .compileComponents();
  });

  it('shows Exámenes by default and removes the separate exam checkbox', () => {
    const fixture = TestBed.createComponent(RegistroConsulta);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const tabs = Array.from(element.querySelectorAll('[role="tab"]'));

    expect(tabs.map((tab) => tab.textContent?.trim())).toEqual(['Exámenes', 'Acupuntura']);
    expect(element.querySelector('#examenes-panel')).not.toBeNull();
    expect(element.querySelector('#examenes-panel input[type="checkbox"]')).toBeNull();
    expect(element.querySelector('#acupuntura-panel')).toBeNull();
  });

  it('shows Acupuntura integrated in the selected tab panel', () => {
    const fixture = TestBed.createComponent(RegistroConsulta);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    (element.querySelector('#tab-acupuntura') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(element.querySelector('#examenes-panel')).toBeNull();
    expect(element.querySelector('#acupuntura-panel')?.textContent).toContain('Vista integrada de acupuntura');
    const acupuncture = fixture.debugElement.query(By.directive(AcupunturaStub)).componentInstance as AcupunturaStub;
    expect(acupuncture.embedded()).toBe(true);
  });
});
