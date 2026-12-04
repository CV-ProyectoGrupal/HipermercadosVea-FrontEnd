import { Component, input } from '@angular/core';

@Component({
  selector: 'app-menu-icon',
  template: `
    <svg
      [attr.fill]="fill()"
      [class]="iconClass()"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  `,
})
export class MenuIconComponent {
  readonly fill = input<string>('none');
  readonly iconClass = input<string>('');
}
