import { Component, inject } from '@angular/core';
import { DragDropModule, CdkDragDrop } from '@angular/cdk/drag-drop';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common'; // Import CommonModule
import { FormService } from '../services/form.service';
import { FieldTypeDefinition } from '../models';
import { FormFieldWrapperComponent } from './form-field-wrapper.component';

@Component({
  selector: 'app-form-editor',
  standalone: true,
  imports: [CommonModule, DragDropModule, MatIconModule, FormFieldWrapperComponent], // Add CommonModule
  template: `
    <div class="flex flex-col gap-6 p-8 h-full">
      
      <!-- Top Bar inside Canvas Area -->
      <div class="flex justify-between items-center mb-2">
        <h2 class="text-2xl font-bold text-slate-700">Form Canvas</h2>
        <div class="flex gap-2">
            <button class="px-3 py-1 text-sm bg-white border rounded shadow-sm hover:bg-gray-50">Editor</button>
            <button class="px-3 py-1 text-sm bg-blue-600 text-white rounded shadow-sm hover:bg-blue-700">Preview</button>
        </div>
      </div>

      <!-- Rows Loop -->
      @for (row of formService.rows(); track row.id) {
        <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative group transition-all">
          
          <!-- Row Label/Handle -->
          <div class="absolute -top-3 left-4 bg-slate-100 text-slate-500 text-xs px-2 py-1 rounded border border-slate-200 font-mono">
            ROW
          </div>

          <!-- Delete Row Button (Hidden unless hovering) -->
          <button (click)="deleteRow(row.id)" 
                  class="absolute top-2 right-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
            <mat-icon class="scale-75">close</mat-icon>
          </button>

          <!-- Drop Zone -->
          <div class="min-h-[100px] flex flex-wrap gap-4"
               cdkDropList
               [cdkDropListData]="row.id"
               cdkDropListOrientation="mixed"
               (cdkDropListDropped)="drop($event)">
            
            @for (field of row.fields; track field.id) {
               <!-- Field Wrapper -->
               <div cdkDrag [cdkDragData]="field" class="flex-grow basis-[45%] lg:basis-[30%]">
                 
                 <!-- Custom Placeholder (The dashed box when moving) -->
                 <div *cdkDragPlaceholder class="bg-blue-50 border-2 border-dashed border-blue-400 h-[80px] rounded-lg w-full"></div>
                 
                 <app-form-field-wrapper [field]="field" [rowId]="row.id"></app-form-field-wrapper>
               </div>
            }

            <!-- Empty State Helper -->
            @if (row.fields.length === 0) {
              <div class="w-full h-24 border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center text-slate-400 bg-slate-50">
                <span class="text-sm">Drag and drop form elements here</span>
              </div>
            }
          </div>
        </div>
      }

      <!-- Add Row Button -->
      <button (click)="addRow()" class="w-full py-4 border-2 border-dashed border-slate-300 rounded-xl text-slate-400 hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50 transition-all flex items-center justify-center gap-2 font-medium">
        <mat-icon>add</mat-icon> Add Row
      </button>

    </div>
  `
})
export class FormEditorComponent {
  formService = inject(FormService);

  drop(event: CdkDragDrop<string>) {
    if (event.previousContainer !== event.container && event.previousContainer.id === 'menu-list') {
      const typeDef = event.item.data as FieldTypeDefinition;
      this.formService.addField(typeDef.type, event.container.data, event.currentIndex);
    } else {
      this.formService.moveField(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }
  }

  addRow() {
    this.formService.rows.update(rows => [...rows, { id: crypto.randomUUID(), fields: [] }]);
  }

  deleteRow(id: string) {
     this.formService.rows.update(rows => rows.filter(r => r.id !== id));
  }
}