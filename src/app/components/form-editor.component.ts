import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FieldTypeDefinition } from '../models';
import { FormService } from '../services/form.service';
import { FormFieldWrapperComponent } from './form-field-wrapper.component';

@Component({
  selector: 'app-form-editor',
  standalone: true,
  imports: [CommonModule, DragDropModule, MatIconModule, MatButtonModule, FormFieldWrapperComponent],
  template: `
    <div class="flex flex-col gap-6">
      
      <!-- Loop through Rows -->
      @for (row of formService.rows(); track row.id; let i = $index) {
        <div class="bg-white border border-slate-200 rounded-lg shadow-sm flex relative group transition-all hover:shadow-md hover:border-blue-300">
          
          <!-- LEFT SIDEBAR: Row Controls (Move Up/Down) -->
          <div class="w-12 border-r border-slate-100 bg-slate-50 flex flex-col items-center py-3 rounded-l-lg gap-1">
             
             <!-- Row Label -->
             <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Row</span>
             
             <!-- Move Up Button -->
             <button mat-icon-button 
                     (click)="moveRow(i, 'up')" 
                     [disabled]="i === 0"
                     class="!w-8 !h-8 !p-0 text-slate-400 hover:text-blue-600 disabled:opacity-30">
                <mat-icon class="!w-5 !h-5 !text-[20px]">keyboard_arrow_up</mat-icon>
             </button>

             <!-- Move Down Button -->
             <button mat-icon-button 
                     (click)="moveRow(i, 'down')" 
                     [disabled]="i === formService.rows().length - 1"
                     class="!w-8 !h-8 !p-0 text-slate-400 hover:text-blue-600 disabled:opacity-30">
                <mat-icon class="!w-5 !h-5 !text-[20px]">keyboard_arrow_down</mat-icon>
             </button>

          </div>

          <!-- RIGHT CONTENT: Drop Zone -->
          <div class="flex-grow p-6 relative">
            
            <!-- Delete Row Button (Top Right) -->
            <button (click)="deleteRow(row.id)" 
                    class="absolute top-2 right-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    title="Delete Row">
              <mat-icon class="scale-90">close</mat-icon>
            </button>

            <!-- Draggable Fields Area -->
            <div class="min-h-[80px] flex flex-wrap gap-4"
                 cdkDropList
                 [cdkDropListData]="row.id"
                 cdkDropListOrientation="mixed"
                 (cdkDropListDropped)="drop($event)">
              
              @for (field of row.fields; track field.id) {
                 <div cdkDrag [cdkDragData]="field" class="flex-grow basis-[45%] lg:basis-[30%]">
                   <div *cdkDragPlaceholder class="bg-blue-50 border-2 border-dashed border-blue-400 h-[80px] rounded-lg w-full"></div>
                   <app-form-field-wrapper [field]="field" [rowId]="row.id"></app-form-field-wrapper>
                 </div>
              }

              <!-- Empty State Text -->
              @if (row.fields.length === 0) {
                <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span class="text-sm text-slate-400 border-2 border-dashed border-slate-200 rounded px-4 py-2 bg-slate-50/50">
                    Drag and drop form elements here
                  </span>
                </div>
              }
            </div>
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

  // === NEW: Call Service to Move Rows ===
  moveRow(index: number, direction: 'up' | 'down') {
    this.formService.moveRow(index, direction);
  }
}