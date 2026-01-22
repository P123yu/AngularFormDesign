import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormField } from '../../models';

@Component({
  selector: 'app-select-field',
  standalone: true,
  imports: [CommonModule, MatFormFieldModule, MatSelectModule],
  template: `
    <mat-form-field class="w-full" appearance="outline">
      <mat-label>{{ field().label }}</mat-label>
      <mat-select [required]="field().required" placeholder="Select an option">
        @for(opt of field().options; track opt) {
          <mat-option [value]="opt">{{ opt }}</mat-option>
        }
      </mat-select>
    </mat-form-field>
  `,
  styles: [`:host { display: block; width: 100%; }`]
})
export class SelectFieldComponent {
  field = input.required<FormField>();
}