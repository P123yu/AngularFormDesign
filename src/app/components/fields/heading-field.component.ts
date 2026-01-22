import { Component, input } from '@angular/core';
import { FormField } from '../../models';

@Component({
  selector: 'app-heading-field',
  standalone: true,
  template: `
    <h2 class="text-2xl font-bold text-slate-800 border-b border-slate-200 pb-2 mb-2">
      {{ field().label }}
    </h2>
  `,
  styles: [`:host { display: block; width: 100%; }`]
})
export class HeadingFieldComponent {
  field = input.required<FormField>();
}