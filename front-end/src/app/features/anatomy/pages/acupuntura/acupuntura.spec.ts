import { Component, input, model, output } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { AnatomyViewer } from '../../components/anatomy-viewer/anatomy-viewer';
import { AppSidebar, type SidebarItem } from '../../../../shared/sidebar/app-sidebar';
import { Acupuntura } from './acupuntura';

@Component({
  selector: 'app-sidebar',
  template: '',
})
class AppSidebarStub {
  readonly items = input.required<readonly SidebarItem[]>();
  readonly activeItem = model('Inicio');
}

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
        remove: { imports: [AppSidebar, AnatomyViewer] },
        add: { imports: [AppSidebarStub, AnatomyViewerStub] },
      })
      .compileComponents();
  });

  it('hides the page shell when embedded in another view', () => {
    const fixture = TestBed.createComponent(Acupuntura);
    fixture.componentRef.setInput('embedded', true);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.topbar')).toBeNull();
    expect(element.querySelector('app-sidebar')).toBeNull();
    expect(element.querySelector('.network')).toBeNull();
    expect(element.querySelector('.workspace')).not.toBeNull();
  });

  it('keeps the page shell when used as a standalone page', () => {
    const fixture = TestBed.createComponent(Acupuntura);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.topbar')).not.toBeNull();
    expect(element.querySelector('app-sidebar')).not.toBeNull();
    expect(element.querySelector('.network')).not.toBeNull();
  });
});
