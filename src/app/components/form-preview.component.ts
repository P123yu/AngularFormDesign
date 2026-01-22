import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FieldTypesService } from '../services/field-types.service';
import { FormService } from '../services/form.service';

@Component({
  selector: 'app-form-preview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- MAIN PREVIEW CONTAINER -->
    <div class="w-full">
      <form class="flex flex-col gap-6">
        <!-- Loop through Rows (Matches Editor Structure) -->
        @for (row of formService.rows(); track row.id) {
          <div class="flex flex-wrap gap-4">
            <!-- Loop through Fields -->
            @for (field of row.fields; track field.id) {
              <!-- 
                GRID LAYOUT: 
                Matches the Editor's grid (45% width on desktop) 
                so it doesn't look different when you switch tabs.
              -->
              <div class="flex-grow basis-[45%] lg:basis-[30%] min-w-[250px]">
                <ng-container
                  *ngComponentOutlet="getComponent(field.type); inputs: { field: field }"
                ></ng-container>
              </div>
            }
          </div>
        }

        <!-- Empty State Message -->
        @if (
          formService.rows().length === 0 ||
          (formService.rows().length === 1 && formService.rows()[0].fields.length === 0)
        ) {
          <div
            class="flex flex-col items-center justify-center h-48 text-slate-400 border-2 border-dashed border-slate-200 rounded-lg bg-slate-50/50"
          >
            <p>No fields to preview.</p>
          </div>
        }

        <!-- Submit Button (To make it look real) -->
        @if (hasFields()) {
          <div class="mt-4 pt-4 border-t border-slate-100">
            <button
              type="button"
              class="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 shadow-sm transition-all"
            >
              Submit
            </button>
          </div>
        }
      </form>
    </div>
  `,
})
export class FormPreviewComponent {
  formService = inject(FormService);
  typesService = inject(FieldTypesService);

  getComponent(type: any): any | null {
    return this.typesService.getTypeDef(type)?.component ?? null;
  }

  hasFields() {
    return this.formService.rows().some((r) => r.fields.length > 0);
  }
}
