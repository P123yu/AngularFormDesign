import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { FormField } from '../../models';

@Component({
  selector: 'app-button-group',
  standalone: true,
  imports: [MatButtonModule],
  template: `
    <div class="flex gap-3 pt-2">
      <button mat-flat-button color="primary">{{ field().label }}</button>
      <button mat-stroked-button>Cancel</button>
    </div>
  `,
  styles: [`:host { display: block; width: 100%; }`]
})
export class ButtonGroupFieldComponent {
  field = input.required<FormField>();
}