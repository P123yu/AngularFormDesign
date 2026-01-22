import { Component, input, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormField } from '../models';
import { FieldTypesService } from '../services/field-types.service';
import { FormService } from '../services/form.service';

@Component({
  selector: 'app-form-field-wrapper',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <div (click)="selectField($event)"
         class="group relative p-4 bg-white border rounded-lg hover:shadow-md transition-all cursor-pointer"
         [class.border-blue-500]="isSelected()"
         [class.ring-2]="isSelected()"
         [class.ring-blue-100]="isSelected()"
         [class.border-gray-200]="!isSelected()">
      
      <!-- Render Dynamic Component -->
      <ng-container *ngComponentOutlet="component(); inputs: { field: field() }"></ng-container>

      <!-- Delete Button -->
      <button (click)="deleteField($event)" 
              class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:bg-red-50 p-1 rounded">
        <mat-icon class="text-sm scale-75">delete</mat-icon>
      </button>
    </div>
  `
})
export class FormFieldWrapperComponent {
  field = input.required<FormField>();
  rowId = input.required<string>();

  private typesService = inject(FieldTypesService);
  private formService = inject(FormService);

  component = computed(() => {
    return this.typesService.getTypeDef(this.field().type)?.component ?? null;
  });

  // Check if this field is the one currently being edited
  isSelected() {
    return this.formService.activeField()?.id === this.field().id;
  }

  selectField(e: Event) {
    e.stopPropagation(); // Prevent clicking the row
    this.formService.setActiveField(this.field());
  }

  deleteField(e: Event) {
    e.stopPropagation();
    this.formService.removeField(this.rowId(), this.field().id);
  }
}