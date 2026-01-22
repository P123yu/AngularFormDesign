import { Component, input } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormField } from '../../models';

@Component({
  selector: 'app-text-field',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule],
  template: `
    <!-- 
      w-full: Ensures the mat-form-field takes full width of the host 
      appearance="outline": Matches the clean look in your image
    -->
    <!-- 'w-full' lets Tailwind handle the width, 'appearance=outline' handles the style -->
    <mat-form-field class="w-full" appearance="outline">
      <mat-label>{{ field().label }}</mat-label>
      <input matInput [required]="field().required" [placeholder]="field().placeholder || ''" />
    </mat-form-field>
  `,
  styles: [
    `
      /* 
       CRITICAL FIX: 
       By default, custom components are 'inline'. 
       This forces the component to be a block element and take 100% width.
    */
      :host {
        display: block;
        width: 100%;
      }
    `,
  ],
})
export class TextFieldComponent {
  field = input.required<FormField>();
}
