import { Component, input, output } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { AnatomyViewer } from '../../components/anatomy-viewer/anatomy-viewer';
import { Acupuntura } from './acupuntura';
import { routes } from '../../../../app.routes';

@Component({
  selector: 'app-anatomy-viewer',
  template: '',
})
class AnatomyViewerStub {
  readonly chrome = input(true);
  readonly pointPicked = output<string>();
}

describe('Acupuntura', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Acupuntura],
    })
      .overrideComponent(Acupuntura, {
        remove: { imports: [AnatomyViewer] },
        add: { imports: [AnatomyViewerStub] },
      })
      .compileComponents();
  });

  it('renders only the Acupuntura content without a standalone shell or title', () => {
    const fixture = TestBed.createComponent(Acupuntura);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.topbar')).toBeNull();
    expect(element.querySelector('app-sidebar')).toBeNull();
    expect(element.querySelector('.network')).toBeNull();
    expect(element.querySelector('.page-title')).toBeNull();
    expect(element.querySelector('.workspace')).not.toBeNull();
  });

  it('does not expose Acupuntura as a standalone route', () => {
    expect(routes.some((route) => route.path === 'acupuntura')).toBe(false);
    expect(routes.some((route) => route.path === 'consulta/registro')).toBe(true);
  });
});
