import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { FormField } from '../models';
import { FormService } from '../services/form.service';

@Component({
  selector: 'app-code-preview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="h-full flex flex-col p-6">
      <div class="flex justify-between items-center mb-4">
        <h3 class="font-bold text-slate-700">Generated Angular HTML</h3>
        <button
          (click)="copyToClipboard()"
          class="text-xs bg-slate-200 hover:bg-slate-300 text-slate-700 px-3 py-1 rounded transition-colors font-medium cursor-pointer"
        >
          {{ copied ? 'Copied!' : 'Copy Code' }}
        </button>
      </div>

      <div
        class="flex-grow bg-[#1e1e1e] rounded-lg shadow-inner overflow-hidden border border-slate-700 relative"
      >
        <pre
          class="h-full overflow-auto p-4 text-sm font-mono leading-relaxed"
          style="color: #f1f5f9;"
        >
          <code>{{ codeString() }}</code>
        </pre>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        height: 100%;
      }
      pre::-webkit-scrollbar {
        width: 8px;
        height: 8px;
      }
      pre::-webkit-scrollbar-track {
        background: #1e1e1e;
      }
      pre::-webkit-scrollbar-thumb {
        background: #4b5563;
        border-radius: 4px;
      }
    `,
  ],
})
export class CodePreviewComponent {
  formService = inject(FormService);
  copied = false;

  codeString = computed(() => {
    const rows = this.formService.rows();

    if (!rows || rows.length === 0) {
      return '<!-- Add fields to the canvas to generate code -->';
    }

    let html = `<form [formGroup]="form" (ngSubmit)="onSubmit()">\n`;

    rows.forEach((row, rIndex) => {
      if (row.fields.length > 0) {
        html += `  <!-- Row ${rIndex + 1} -->\n`;
        html += `  <div class="flex flex-wrap gap-4 mb-4">\n`;

        row.fields.forEach((field) => {
          html += this.generateFieldHTML(field);
        });

        html += `  </div>\n`;
      }
    });

    html += `</form>`;
    return html;
  });

  generateFieldHTML(field: FormField): string {
    const requiredAttr = field.required ? ' required' : '';
    const placeholderAttr = field.placeholder ? ` placeholder="${field.placeholder}"` : '';

    let fieldHtml = '';

    switch (field.type) {
      case 'text':
        const typeAttr = field.inputType ? ` type="${field.inputType}"` : '';
        fieldHtml = `    <mat-form-field appearance="outline" class="w-full">\n      <mat-label>${field.label}</mat-label>\n      <input matInput${typeAttr}${placeholderAttr}${requiredAttr}>\n    </mat-form-field>`;
        break;

      case 'textarea':
        fieldHtml = `    <mat-form-field appearance="outline" class="w-full">\n      <mat-label>${field.label}</mat-label>\n      <textarea matInput rows="3"${placeholderAttr}${requiredAttr}></textarea>\n    </mat-form-field>`;
        break;

      case 'select':
        const optionsHtml = (field.options || [])
          .map((o) => `\n        <mat-option value="${o}">${o}</mat-option>`)
          .join('');
        fieldHtml = `    <mat-form-field appearance="outline" class="w-full">\n      <mat-label>${field.label}</mat-label>\n      <mat-select${requiredAttr}>${optionsHtml}\n      </mat-select>\n    </mat-form-field>`;
        break;

      case 'checkbox':
        fieldHtml = `    <div class="flex items-center py-2">\n      <mat-checkbox${requiredAttr}>${field.label}</mat-checkbox>\n    </div>`;
        break;

      case 'radio':
        const radiosHtml = (field.options || [])
          .map((o) => `\n        <mat-radio-button value="${o}">${o}</mat-radio-button>`)
          .join('');
        fieldHtml = `    <div class="flex flex-col gap-2 mb-2">\n      <label class="font-medium text-sm text-slate-700">${field.label}</label>\n      <mat-radio-group class="flex flex-col gap-2"${requiredAttr}>${radiosHtml}\n      </mat-radio-group>\n    </div>`;
        break;

      case 'date':
        const pickerId = 'picker_' + field.id.replace(/[^a-zA-Z0-9]/g, '').substr(0, 8);
        fieldHtml = `    <mat-form-field appearance="outline" class="w-full">\n      <mat-label>${field.label}</mat-label>\n      <input matInput [matDatepicker]="${pickerId}"${requiredAttr}>\n      <mat-datepicker-toggle matIconSuffix [for]="${pickerId}"></mat-datepicker-toggle>\n      <mat-datepicker #${pickerId}></mat-datepicker>\n    </mat-form-field>`;
        break;

      case 'header':
        fieldHtml = `    <h2 class="text-xl font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">${field.label}</h2>`;
        break;

      case 'button-group':
        const alignmentClass =
          field.alignment === 'right'
            ? 'justify-end'
            : field.alignment === 'center'
              ? 'justify-center'
              : 'justify-start';
        const cancelBtn = field.showCancel
          ? `\n      <button mat-stroked-button type="button">Cancel</button>`
          : '';

        fieldHtml = `    <div class="flex gap-2 w-full ${alignmentClass}">\n      <button mat-flat-button color="primary" type="submit">${field.buttonText || 'Submit'}</button>${cancelBtn}\n    </div>`;
        break;

      default:
        fieldHtml = `    <!-- Field: ${field.label} (${field.type}) -->`;
    }

    return `    <div class="flex-grow basis-[100%] md:basis-[48%]">\n${fieldHtml}\n    </div>\n`;
  }

  copyToClipboard() {
    navigator.clipboard.writeText(this.codeString());
    this.copied = true;
    setTimeout(() => (this.copied = false), 2000);
  }
}
