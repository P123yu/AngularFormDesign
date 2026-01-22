import { Component, input } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormField } from '../../models';

@Component({
  selector: 'app-checkbox-field',
  standalone: true,
  imports: [MatCheckboxModule],
  template: `
    <div class="p-2">
      <mat-checkbox [required]="field().required">{{ field().label }}</mat-checkbox>
    </div>
  `
})
export class CheckboxFieldComponent {
  field = input.required<FormField>();
}