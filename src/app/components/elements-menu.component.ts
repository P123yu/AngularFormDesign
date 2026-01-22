import { Component, inject } from '@angular/core';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatIconModule } from '@angular/material/icon';
import { FieldTypesService } from '../services/field-types.service';

@Component({
  selector: 'app-elements-menu',
  standalone: true,
  imports: [DragDropModule, MatIconModule],
  template: `
    <div class="flex flex-col h-full">
      
      <!-- Drag Source List -->
      <div cdkDropList 
           id="menu-list" 
           [cdkDropListConnectedTo]="connectedLists" 
           [cdkDropListEnterPredicate]="noReturnPredicate"
           class="flex flex-col gap-3 p-4">
           
        @for (item of typesService.getTypes(); track item.type) {
          <div cdkDrag [cdkDragData]="item" 
               class="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-lg shadow-sm cursor-grab hover:border-blue-400 hover:shadow-md transition-all active:cursor-grabbing">
            
            <div class="bg-blue-50 p-2 rounded text-blue-600">
                <mat-icon>{{ item.icon }}</mat-icon>
            </div>
            <span class="font-medium text-slate-700">{{ item.label }}</span>
            
            <!-- This is what shows attached to mouse when dragging -->
            <div *cdkDragPreview class="bg-white p-4 rounded-lg shadow-2xl border-2 border-blue-500 w-64 flex items-center gap-3 opacity-90">
               <mat-icon class="text-blue-500">{{item.icon}}</mat-icon> 
               <span class="font-bold text-slate-800">{{item.label}}</span>
            </div>

            <!-- This hides the original menu item while dragging -->
            <div *cdkDragPlaceholder class="bg-slate-100 border border-slate-200 rounded-lg h-[60px]"></div>
          </div>
        }
      </div>
    </div>
  `
})
export class ElementsMenuComponent {
  typesService = inject(FieldTypesService);
  connectedLists: string[] = []; 
  noReturnPredicate = () => false;
}