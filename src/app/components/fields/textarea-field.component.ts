import { Component, input } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormField } from '../../models';

@Component({
  selector: 'app-textarea-field',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule],
  template: `
    <mat-form-field class="w-full" appearance="outline">
      <mat-label>{{ field().label }}</mat-label>
      <textarea matInput [required]="field().required" [placeholder]="field().placeholder || ''" rows="3"></textarea>
    </mat-form-field>
  `,
  styles: [`:host { display: block; width: 100%; }`]
})
export class TextareaFieldComponent {
  field = input.required<FormField>();
}