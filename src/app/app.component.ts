// import { Component, signal } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { DragDropModule } from '@angular/cdk/drag-drop';
// import { MatIconModule } from '@angular/material/icon';

// import { ElementsMenuComponent } from './components/elements-menu.component';
// import { FormEditorComponent } from './components/form-editor.component';
// import { FormPreviewComponent } from './components/form-preview.component';
// import { PropertiesPanelComponent } from './components/properties-panel.component';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [
//     CommonModule,
//     DragDropModule,
//     MatIconModule,
//     ElementsMenuComponent,
//     FormEditorComponent,
//     FormPreviewComponent,
//     PropertiesPanelComponent
//   ],
//   template: `
//     <div class="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col" cdkDropListGroup>
      
//       <!-- 1. TOP HEADER (Matches your screenshot) -->
//       <header class="bg-white/50 backdrop-blur-sm sticky top-0 z-50 px-8 py-4 mb-6">
//         <div class="max-w-[1600px] mx-auto flex justify-between items-center relative">
          
//           <!-- Centered Title -->
//           <div class="absolute left-1/2 -translate-x-1/2 text-center">
//             <h1 class="text-2xl font-bold text-slate-700 tracking-tight">Angular Forms Designer</h1>
//             <p class="text-xs text-slate-400 font-medium mt-1">Create beautiful, responsive forms with Angular Material and Tailwind CSS</p>
//           </div>

//           <!-- Export Button (Right) -->
//           <div class="ml-auto">
//              <button class="bg-[#0f6cbd] text-white px-5 py-2 rounded-lg shadow-md hover:bg-[#0e5fa3] text-sm font-semibold flex items-center gap-2 transition-all">
//                 <mat-icon class="scale-90">save_alt</mat-icon> Export Form
//              </button>
//           </div>
//         </div>
//       </header>

//       <!-- 2. MAIN 3-COLUMN LAYOUT -->
//       <main class="flex-grow max-w-[1600px] mx-auto w-full px-6 pb-10 grid grid-cols-12 gap-6 items-start">
        
//         <!-- LEFT COLUMN: Form Elements -->
//         <div class="col-span-2 sticky top-24">
//           <div class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
//             <div class="p-4 border-b border-slate-50 bg-slate-50/50">
//                <h3 class="font-bold text-[#0f6cbd] text-md">Form Elements</h3>
//             </div>
//             <div class="max-h-[70vh] overflow-y-auto">
//               <app-elements-menu></app-elements-menu>
//             </div>
//           </div>
//         </div>

//         <!-- CENTER COLUMN: Canvas (With Tabs Inside) -->
//         <div class="col-span-7">
//           <div class="bg-white rounded-xl shadow-sm border border-slate-200 min-h-[600px] flex flex-col">
            
//             <!-- Canvas Header -->
//             <div class="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30 rounded-t-xl">
//               <div class="flex items-center gap-6">
//                 <h2 class="text-xl font-bold text-slate-700">Form Canvas</h2>
                
//                 <!-- TABS (Editor | Preview) -->
//                 <div class="bg-white border border-slate-200 p-1 rounded-lg flex shadow-sm">
//                    <button (click)="viewMode.set('editor')"
//                            [class.bg-[#0f6cbd]]="viewMode() === 'editor'"
//                            [class.text-white]="viewMode() === 'editor'"
//                            [class.text-slate-500]="viewMode() !== 'editor'"
//                            class="px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-md transition-all">
//                      Editor
//                    </button>
//                    <button (click)="viewMode.set('preview')"
//                            [class.bg-[#0f6cbd]]="viewMode() === 'preview'"
//                            [class.text-white]="viewMode() === 'preview'"
//                            [class.text-slate-500]="viewMode() !== 'preview'"
//                            class="px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-md transition-all">
//                      Preview
//                    </button>
//                 </div>
//               </div>

//               <!-- Add Row Button (Visible only in Editor) -->
//               @if (viewMode() === 'editor') {
//                 <button (click)="editorRef.addRow()" class="bg-[#0f6cbd] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-[#0e5fa3] flex items-center gap-2">
//                   <mat-icon class="scale-75">add_circle</mat-icon> Add Row
//                 </button>
//               }
//             </div>

//             <!-- Canvas Content -->
//             <div class="p-8 flex-grow bg-slate-50/50">
//                @if (viewMode() === 'editor') {
//                  <app-form-editor #editorRef></app-form-editor>
//                } @else {
//                  <app-form-preview></app-form-preview>
//                }
//             </div>

//           </div>
//         </div>

//         <!-- RIGHT COLUMN: Properties & Footer -->
//         <div class="col-span-3 sticky top-24 space-y-6">
          
//           <!-- Properties Panel (Always Visible) -->
//           <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden min-h-[300px]">
//              <app-properties-panel></app-properties-panel>
//           </div>

//           <!-- Footer Credit Card (From your image) -->
//           <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center">
//             <p class="text-sm text-slate-500 mb-4">Created by <span class="text-[#0f6cbd] font-medium">Zoaib Khan</span></p>
//             <button class="w-full bg-[#005c9a] text-white py-2.5 rounded-lg font-bold text-sm shadow-md hover:bg-[#004d80] transition-all">
//               Purchase Code
//             </button>
//           </div>

//         </div>

//       </main>
//     </div>
//   `
// })
// export class AppComponent {
//   viewMode = signal<'editor' | 'preview'>('editor');
// editorRef: any;
// }



// import { DragDropModule } from '@angular/cdk/drag-drop';
// import { CommonModule } from '@angular/common';
// import { Component, inject, signal } from '@angular/core';
// import { MatButtonModule } from '@angular/material/button';
// import { MatButtonToggleModule } from '@angular/material/button-toggle';
// import { MatIconModule } from '@angular/material/icon';

// import { ElementsMenuComponent } from './components/elements-menu.component';
// import { FormEditorComponent } from './components/form-editor.component';
// import { FormPreviewComponent } from './components/form-preview.component';
// import { PropertiesPanelComponent } from './components/properties-panel.component';
// import { FormService } from './services/form.service'; // <--- Import FormService

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [
//     CommonModule,
//     DragDropModule,
//     MatIconModule,
//     MatButtonModule,
//     MatButtonToggleModule,
//     ElementsMenuComponent,
//     FormEditorComponent,
//     FormPreviewComponent,
//     PropertiesPanelComponent
//   ],
//   template: `
//     <div class="flex flex-col h-screen bg-slate-50 overflow-hidden font-sans text-slate-800" cdkDropListGroup>
      
//       <!-- TOP HEADER -->
//       <div class="z-10 bg-slate-50 flex flex-col gap-1 items-center justify-center py-6 border-b border-slate-200 relative">
//         <h1 class="text-2xl tracking-wide text-slate-800 font-medium">Angular Forms Designer</h1>
//         <p class="text-slate-500 text-sm">Create beautiful, responsive forms with Angular Material and Tailwind CSS</p>
        
//         <!-- EXPORT BUTTON (Fixed: Added click handler) -->
//         <button mat-flat-button 
//                 (click)="exportForm()" 
//                 class="!absolute right-8 top-8 bg-blue-600 text-white">
//           <mat-icon>save_alt</mat-icon> Export Form
//         </button>
//       </div>

//       <!-- MAIN CONTENT AREA -->
//       <div class="flex flex-1 relative overflow-hidden">
        
//         <!-- LEFT SIDEBAR -->
//         <app-elements-menu class="w-72 flex-shrink-0 h-full overflow-y-auto border-r border-slate-200 bg-white p-4"></app-elements-menu>

//         <!-- CENTER CANVAS -->
//         <main class="flex-1 flex flex-col h-full bg-slate-50 relative p-6">
          
//           <!-- CANVAS CARD -->
//           <div class="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col h-full overflow-hidden">
            
//             <!-- CARD HEADER -->
//             <div class="flex items-center justify-between p-4 border-b border-slate-100 bg-white">
//               <span class="text-xl font-medium text-slate-700">Form Canvas</span>
              
//               <mat-button-toggle-group 
//                   hideSingleSelectionIndicator="true"
//                   [value]="viewMode()" 
//                   (change)="viewMode.set($event.value)"
//                   class="border-slate-200">
//                 <mat-button-toggle value="editor" class="px-4">EDITOR</mat-button-toggle>
//                 <mat-button-toggle value="preview" class="px-4">PREVIEW</mat-button-toggle>
//               </mat-button-toggle-group>
              
//               <div class="w-[100px]"></div>
//             </div>

//             <!-- CANVAS BODY -->
//             <div class="flex-1 overflow-y-auto bg-slate-50/50 p-6">
//               @if (viewMode() === 'editor') {
//                 <app-form-editor></app-form-editor>
//               } @else {
//                 <app-form-preview></app-form-preview>
//               }
//             </div>
//           </div>

//         </main>

//         <!-- RIGHT SIDEBAR -->
//         <aside class="w-80 flex-shrink-0 h-full overflow-y-auto border-l border-slate-200 bg-white">
//            <app-properties-panel></app-properties-panel>
           
//            <div class="p-6 border-t border-slate-100 mt-auto">
//              <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
//                 <p class="text-sm text-slate-500 mb-2">Created by <span class="text-blue-600 font-medium">Zoaib Khan</span></p>
//                 <button mat-flat-button color="primary" class="w-full">Purchase Code</button>
//              </div>
//            </div>
//         </aside>

//       </div>
//     </div>
//   `
// })
// export class AppComponent {
//   viewMode = signal<'editor' | 'preview'>('editor');
  
//   // 1. Inject the service to access data
//   formService = inject(FormService);

//   // 2. The Logic to Download the JSON file
//   exportForm() {
//     // Get the current list of rows/fields
//     const formData = this.formService.rows();

//     // Convert to JSON string
//     const jsonString = JSON.stringify(formData, null, 2);

//     // Create a Blob (a file-like object of immutable raw data)
//     const blob = new Blob([jsonString], { type: 'application/json' });

//     // Create a download link
//     const url = window.URL.createObjectURL(blob);
//     const anchor = document.createElement('a');
//     anchor.href = url;
//     anchor.download = `form-schema-${new Date().getTime()}.json`;
    
//     // Trigger the download
//     anchor.click();

//     // Cleanup
//     window.URL.revokeObjectURL(url);
//   }
// }



import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

import { ElementsMenuComponent } from './components/elements-menu.component';
import { FormEditorComponent } from './components/form-editor.component';
import { FormPreviewComponent } from './components/form-preview.component';
import { CodePreviewComponent } from './components/code-preview.component'; // <--- IMPORT THIS
import { PropertiesPanelComponent } from './components/properties-panel.component';
import { FormService } from './services/form.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    DragDropModule,
    MatIconModule,
    MatButtonModule,
    MatButtonToggleModule,
    ElementsMenuComponent,
    FormEditorComponent,
    FormPreviewComponent,
    CodePreviewComponent, // <--- ADD TO IMPORTS
    PropertiesPanelComponent
  ],
  template: `
    <div class="flex flex-col h-screen bg-slate-50 overflow-hidden font-sans text-slate-800" cdkDropListGroup>
      
      <!-- TOP HEADER -->
      <div class="z-10 bg-slate-50 flex flex-col gap-1 items-center justify-center py-6 border-b border-slate-200 relative">
        <h1 class="text-2xl tracking-wide text-slate-800 font-medium">Angular Forms Designer</h1>
        <p class="text-slate-500 text-sm">Create beautiful, responsive forms with Angular Material and Tailwind CSS</p>
        
        <button mat-flat-button 
                (click)="exportForm()" 
                class="!absolute right-8 top-8 bg-blue-600 text-white">
          <mat-icon>save_alt</mat-icon> Export Form
        </button>
      </div>

      <!-- MAIN CONTENT AREA -->
      <div class="flex flex-1 relative overflow-hidden">
        
        <!-- LEFT SIDEBAR -->
        <app-elements-menu class="w-72 flex-shrink-0 h-full overflow-y-auto border-r border-slate-200 bg-white p-4"></app-elements-menu>

        <!-- CENTER CANVAS -->
        <main class="flex-1 flex flex-col h-full bg-slate-50 relative p-6">
          
          <!-- CANVAS CARD -->
          <div class="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col h-full overflow-hidden">
            
            <!-- CARD HEADER -->
            <div class="flex items-center justify-between p-4 border-b border-slate-100 bg-white">
              <span class="text-xl font-medium text-slate-700">Form Canvas</span>
              
              <!-- UPDATED TOGGLE GROUP -->
              <mat-button-toggle-group 
                  hideSingleSelectionIndicator="true"
                  [value]="viewMode()" 
                  (change)="viewMode.set($event.value)"
                  class="border-slate-200">
                <mat-button-toggle value="editor" class="px-4">EDITOR</mat-button-toggle>
                <mat-button-toggle value="preview" class="px-4">PREVIEW</mat-button-toggle>
                <mat-button-toggle value="code" class="px-4">CODE</mat-button-toggle> <!-- NEW TAB -->
              </mat-button-toggle-group>
              
              <div class="w-[100px]"></div>
            </div>

            <!-- CANVAS BODY -->
            <div class="flex-1 overflow-y-auto bg-slate-50/50 p-6">
              @if (viewMode() === 'editor') {
                <app-form-editor></app-form-editor>
              } 
              @else if (viewMode() === 'preview') {
                <app-form-preview></app-form-preview>
              }
              @else {
                <!-- NEW CODE VIEW -->
                <app-code-preview></app-code-preview>
              }
            </div>
          </div>

        </main>

        <!-- RIGHT SIDEBAR -->
        <aside class="w-80 flex-shrink-0 h-full overflow-y-auto border-l border-slate-200 bg-white">
           <app-properties-panel></app-properties-panel>
           
           <div class="p-6 border-t border-slate-100 mt-auto">
             <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
                <p class="text-sm text-slate-500 mb-2">Created by <span class="text-blue-600 font-medium">Zoaib Khan</span></p>
                <button mat-flat-button color="primary" class="w-full">Purchase Code</button>
             </div>
           </div>
        </aside>

      </div>
    </div>
  `
})
export class AppComponent {
  // Update the type to allow 'code'
  viewMode = signal<'editor' | 'preview' | 'code'>('editor');
  
  formService = inject(FormService);

  exportForm() {
    const formData = this.formService.rows();
    const jsonString = JSON.stringify(formData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `form-schema-${new Date().getTime()}.json`;
    anchor.click();
    window.URL.revokeObjectURL(url);
  }
}