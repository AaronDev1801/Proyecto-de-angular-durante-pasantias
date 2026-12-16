import { Component, input, model } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

export interface SidebarItem {
  label: string;
  viewBox?: string;
  width?: number;
  height?: number;
  path?: string;
  icon?: string;
  route?: string;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './app-sidebar.html',
  styleUrl: './app-sidebar.scss',
})
export class AppSidebar {
  readonly items = input.required<readonly SidebarItem[]>();
  readonly activeItem = model('Inicio');

  protected select(label: string): void {
    this.activeItem.set(label);
  }
}