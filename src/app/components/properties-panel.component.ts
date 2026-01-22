// import { Component, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { FormService } from '../services/form.service';

// @Component({
//   selector: 'app-properties-panel',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   template: `
//     <!-- HEADER -->
//     <div class="p-4 border-b border-slate-100 bg-slate-50/50">
//        <h3 class="font-bold text-slate-800">Field Properties</h3>
//     </div>

//     <!-- CONTENT -->
//     <div class="p-6">
      
//       @if (formService.activeField(); as field) {
//         <!-- EDIT MODE -->
//         <div class="space-y-6 animate-in fade-in duration-300">
          
//           <!-- Label -->
//           <div class="group">
//             <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 group-focus-within:text-[#0f6cbd] transition-colors">
//               Label
//             </label>
//             <input
//               type="text"
//               [ngModel]="field.label"
//               (ngModelChange)="update('label', $event)"
//               class="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-[#0f6cbd] focus:ring-1 focus:ring-[#0f6cbd] transition-all"
//             />
//           </div>

//           <!-- Placeholder (Text only) -->
//           @if (field.type === 'text') {
//             <div class="group">
//               <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 group-focus-within:text-[#0f6cbd] transition-colors">
//                 Placeholder
//               </label>
//               <input
//                 type="text"
//                 [ngModel]="field.placeholder"
//                 (ngModelChange)="update('placeholder', $event)"
//                 class="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-[#0f6cbd] focus:ring-1 focus:ring-[#0f6cbd] transition-all"
//               />
//             </div>
//           }

//           <!-- Options (For Dropdowns - Placeholder UI) -->
//           @if (field.type === 'select') {
//              <div class="pt-2">
//                 <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Dropdown Options</label>
//                 <div class="space-y-2">
//                    <div class="flex gap-2">
//                       <input type="text" value="Option 1" class="flex-grow p-2 bg-slate-50 border border-slate-200 rounded text-sm outline-none">
//                       <button class="text-slate-400 hover:text-red-500"><i class="material-icons text-sm">delete</i></button>
//                    </div>
//                    <button class="text-xs text-[#0f6cbd] font-bold uppercase flex items-center gap-1 mt-2 hover:underline">
//                       <i class="material-icons text-xs">add</i> Add Option
//                    </button>
//                 </div>
//              </div>
//           }

//           <!-- Required Toggle -->
//           <div class="flex items-center gap-3 pt-2">
//             <div class="relative inline-block w-10 h-6 align-middle select-none">
//               <input type="checkbox" 
//                      [ngModel]="field.required"
//                      (ngModelChange)="update('required', $event)"
//                      id="toggle" 
//                      class="toggle-checkbox absolute block w-4 h-4 rounded-full bg-white border-4 appearance-none cursor-pointer transition-all duration-300 left-1 top-1 checked:left-5"/>
//               <label for="toggle" 
//                      class="toggle-label block overflow-hidden h-6 rounded-full bg-slate-200 cursor-pointer transition-colors duration-300"
//                      [class.bg-blue-600]="field.required"></label>
//             </div>
//             <span class="text-sm font-medium text-slate-600">Required Field</span>
//           </div>

//           <!-- Debug Info -->
//           <div class="mt-8 pt-4 border-t border-slate-100">
//              <p class="text-[10px] text-slate-300 font-mono">ID: {{ field.id }}</p>
//           </div>

//         </div>

//       } @else {
        
//         <!-- EMPTY STATE (Matches your screenshot) -->
//         <div class="flex flex-col items-center justify-center h-[300px] text-center opacity-60">
//            <div class="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
//               <svg class="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
//            </div>
//            <p class="text-slate-500 font-medium">Select a field to customize</p>
//         </div>
//       }
//     </div>
//   `,
//   styles: [`
//     /* Toggle Switch Styles */
//     .toggle-checkbox:checked {
//       right: 0;
//       border-color: #2563eb;
//     }
//     .toggle-checkbox:checked + .toggle-label {
//       background-color: #2563eb;
//     }
//   `]
// })
// export class PropertiesPanelComponent {
//   formService = inject(FormService);

//   update(key: string, value: any) {
//     this.formService.updateActiveField({ [key]: value });
//   }
// }



import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { FormService } from '../services/form.service';

@Component({
  selector: 'app-properties-panel',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule],
  template: `
    <div class="p-6">
      <h3 class="font-bold text-lg text-slate-800 mb-4">Field Properties</h3>

      @if (formService.activeField(); as field) {
        <div class="space-y-4">
          
          <!-- Label Input -->
          <div>
            <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Label</label>
            <input
              type="text"
              [ngModel]="field.label"
              (ngModelChange)="update('label', $event)"
              class="w-full p-2 border border-slate-300 rounded text-sm focus:border-blue-500 outline-none"
            />
          </div>

          <!-- Placeholder (Text/Textarea only) -->
          @if (field.type === 'text' || field.type === 'textarea') {
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Placeholder</label>
              <input
                type="text"
                [ngModel]="field.placeholder"
                (ngModelChange)="update('placeholder', $event)"
                class="w-full p-2 border border-slate-300 rounded text-sm focus:border-blue-500 outline-none"
              />
            </div>
          }

          <!-- OPTIONS EDITOR (For Dropdown & Radio) -->
          @if (field.type === 'select' || field.type === 'radio') {
            <div>
               <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Options</label>
               <div class="space-y-2">
                 @for (opt of field.options; track $index) {
                   <div class="flex gap-2">
                     <input 
                       type="text" 
                       [ngModel]="opt"
                       (ngModelChange)="updateOption($index, $event)"
                       class="flex-1 p-2 border border-slate-300 rounded text-sm outline-none focus:border-blue-500"
                     >
                     <button (click)="removeOption($index)" class="text-slate-400 hover:text-red-500">
                       <mat-icon class="scale-75">delete</mat-icon>
                     </button>
                   </div>
                 }
                 <button (click)="addOption()" class="text-sm text-blue-600 font-medium hover:underline flex items-center gap-1">
                   <mat-icon class="scale-75">add</mat-icon> Add Option
                 </button>
               </div>
            </div>
          }

          <!-- Required Checkbox (Hide for Heading/Buttons) -->
          @if (field.type !== 'header' && field.type !== 'button-group') {
            <div class="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
              <input 
                type="checkbox" 
                [ngModel]="field.required"
                (ngModelChange)="update('required', $event)"
                class="w-4 h-4 text-blue-600 rounded" 
              />
              <span class="text-sm text-slate-600">Required Field</span>
            </div>
          }

        </div>

      } @else {
        <div class="flex flex-col items-center justify-center h-64 text-slate-400 text-center">
          <p>Select a field in the canvas<br>to edit properties.</p>
        </div>
      }
    </div>
  `
})
export class PropertiesPanelComponent {
  formService = inject(FormService);

  update(key: string, value: any) {
    this.formService.updateActiveField({ [key]: value });
  }

  // Handle Options for Dropdowns/Radios
  updateOption(index: number, value: string) {
    const field = this.formService.activeField();
    if (!field || !field.options) return;
    
    const newOptions = [...field.options];
    newOptions[index] = value;
    this.formService.updateActiveField({ options: newOptions });
  }

  addOption() {
    const field = this.formService.activeField();
    if (!field || !field.options) return;

    const newOptions = [...field.options, `Option ${field.options.length + 1}`];
    this.formService.updateActiveField({ options: newOptions });
  }

  removeOption(index: number) {
    const field = this.formService.activeField();
    if (!field || !field.options) return;

    const newOptions = field.options.filter((_, i) => i !== index);
    this.formService.updateActiveField({ options: newOptions });
  }
}