import { Component, input } from '@angular/core';

@Component({
  selector: 'app-close-icon',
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
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  `,
})
export class CloseIconComponent {
  readonly fill = input<string>('none');
  readonly iconClass = input<string>('');
}
