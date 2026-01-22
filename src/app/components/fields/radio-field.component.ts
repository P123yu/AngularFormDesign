import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatRadioModule } from '@angular/material/radio';
import { FormField } from '../../models';

@Component({
  selector: 'app-radio-field',
  standalone: true,
  imports: [CommonModule, MatRadioModule],
  template: `
    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium text-slate-700">{{ field().label }}</label>
      <mat-radio-group class="flex flex-col gap-2">
        @for(opt of field().options; track opt) {
          <mat-radio-button [value]="opt">{{ opt }}</mat-radio-button>
        }
      </mat-radio-group>
    </div>
  `,
  styles: [`:host { display: block; width: 100%; }`]
})
export class RadioFieldComponent {
  field = input.required<FormField>();
}