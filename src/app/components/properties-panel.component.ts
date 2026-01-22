import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormService } from '../services/form.service';

@Component({
  selector: 'app-properties-panel',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    MatIconModule, 
    MatFormFieldModule, 
    MatSelectModule
  ],
  template: `
    <div class="p-6">
      <h3 class="font-bold text-lg text-slate-800 mb-4">Field Properties</h3>

      @if (formService.activeField(); as field) {
        <div class="space-y-4">
          
          <!-- Label Input (Show for everything except buttons, usually) -->
          @if (field.type !== 'button-group') {
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Label</label>
              <input
                type="text"
                [ngModel]="field.label"
                (ngModelChange)="update('label', $event)"
                class="w-full p-2 border border-slate-300 rounded text-sm focus:border-blue-500 outline-none"
              />
            </div>
          }

          <!-- Placeholder -->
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

          <!-- Input Type (Text Field Only) -->
          @if (field.type === 'text') {
            <div class="pt-2">
               <mat-form-field appearance="outline" class="w-full">
                 <mat-label>Input Type</mat-label>
                 <mat-select [ngModel]="field.inputType" (ngModelChange)="update('inputType', $event)">
                    <mat-option value="text">Text</mat-option>
                    <mat-option value="number">Number</mat-option>
                    <mat-option value="email">Email</mat-option>
                    <mat-option value="tel">Phone</mat-option>
                    <mat-option value="password">Password</mat-option>
                 </mat-select>
               </mat-form-field>
            </div>
          }

          <!-- === BUTTON GROUP SETTINGS (New) === -->
          @if (field.type === 'button-group') {
            
            <!-- Button Text -->
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Button Text</label>
              <input
                type="text"
                [ngModel]="field.buttonText"
                (ngModelChange)="update('buttonText', $event)"
                class="w-full p-2 border border-slate-300 rounded text-sm focus:border-blue-500 outline-none"
              />
            </div>

            <!-- Show Cancel Checkbox -->
            <div class="flex items-center gap-2 mt-2">
              <input 
                type="checkbox" 
                [ngModel]="field.showCancel"
                (ngModelChange)="update('showCancel', $event)"
                class="w-4 h-4 text-blue-600 rounded" 
              />
              <span class="text-sm text-slate-600">Show Cancel Button</span>
            </div>

            <!-- Alignment Dropdown -->
            <div class="pt-4">
               <mat-form-field appearance="outline" class="w-full">
                 <mat-label>Alignment</mat-label>
                 <mat-select [ngModel]="field.alignment" (ngModelChange)="update('alignment', $event)">
                    <mat-option value="left">Left</mat-option>
                    <mat-option value="center">Center</mat-option>
                    <mat-option value="right">Right</mat-option>
                 </mat-select>
               </mat-form-field>
            </div>
          }

          <!-- Options Editor (Dropdown/Radio) -->
          @if (field.type === 'select' || field.type === 'radio') {
            <div>
               <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Options</label>
               <div class="space-y-2">
                 @for (opt of field.options; track $index) {
                   <div class="flex gap-2">
                     <input type="text" [ngModel]="opt" (ngModelChange)="updateOption($index, $event)" class="flex-1 p-2 border border-slate-300 rounded text-sm outline-none focus:border-blue-500">
                     <button (click)="removeOption($index)" class="text-slate-400 hover:text-red-500"><mat-icon class="scale-75">delete</mat-icon></button>
                   </div>
                 }
                 <button (click)="addOption()" class="text-sm text-blue-600 font-medium hover:underline flex items-center gap-1"><mat-icon class="scale-75">add</mat-icon> Add Option</button>
               </div>
            </div>
          }

          <!-- Required Checkbox (Not for headers or buttons) -->
          @if (field.type !== 'header' && field.type !== 'button-group') {
            <div class="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
              <input type="checkbox" [ngModel]="field.required" (ngModelChange)="update('required', $event)" class="w-4 h-4 text-blue-600 rounded" />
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