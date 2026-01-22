import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { FormField } from '../../models';

@Component({
  selector: 'app-button-group',
  standalone: true,
  imports: [CommonModule, MatButtonModule],
  template: `
    <!-- 
      Dynamic Class for Alignment:
      - justify-start (Left)
      - justify-end (Right)
      - justify-center (Center)
    -->
    <div class="flex gap-3 pt-2 w-full"
         [class.justify-start]="field().alignment === 'left'"
         [class.justify-center]="field().alignment === 'center'"
         [class.justify-end]="field().alignment === 'right'">
      
      <!-- Primary Button (Text is dynamic) -->
      <button mat-flat-button color="primary">
        {{ field().buttonText || 'Submit' }}
      </button>

      <!-- Cancel Button (Conditional) -->
      @if (field().showCancel) {
        <button mat-stroked-button>Cancel</button>
      }
    </div>
  `,
  styles: [`:host { display: block; width: 100%; }`]
})
export class ButtonGroupFieldComponent {
  field = input.required<FormField>();
}