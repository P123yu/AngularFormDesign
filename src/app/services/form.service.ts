import { Injectable, signal } from '@angular/core';
import { FormField, FormRow, FieldType } from '../models';

@Injectable({ providedIn: 'root' })
export class FormService {
  // 1. Signal to track which field is currently selected
  activeField = signal<FormField | null>(null);

  rows = signal<FormRow[]>([
    { id: crypto.randomUUID(), fields: [] }
  ]);

  // Set the active field (called when you click a field in the canvas)
  setActiveField(field: FormField) {
    this.activeField.set(field);
  }

  // Update the active field's properties
  updateActiveField(updates: Partial<FormField>) {
    const active = this.activeField();
    if (!active) return;

    // 1. Update the specific field inside the rows array
    this.rows.update(rows => 
      rows.map(row => ({
        ...row,
        fields: row.fields.map(f => 
          f.id === active.id ? { ...f, ...updates } : f
        )
      }))
    );
    
    // 2. Update the active field reference so the UI reflects changes immediately
    this.activeField.set({ ...active, ...updates });
  }

  // addField(type: FieldType, rowId: string, index?: number) {
  //   const newField: FormField = {
  //     id: crypto.randomUUID(),
  //     type,
  //     label: type === 'text' ? 'Text Field' : 'Checkbox',
  //     required: false,
  //     placeholder: type === 'text' ? 'Enter text...' : undefined
  //   };

  //   this.rows.update(rows => {
  //     return rows.map(row => {
  //       if (row.id === rowId) {
  //         const updatedFields = [...row.fields];
  //         if (index !== undefined) {
  //           updatedFields.splice(index, 0, newField);
  //         } else {
  //           updatedFields.push(newField);
  //         }
  //         return { ...row, fields: updatedFields };
  //       }
  //       return row;
  //     });
  //   });
  // }

  moveField(prevRowId: string, currRowId: string, prevIndex: number, currIndex: number) {
    this.rows.update(rows => {
      const newRows = JSON.parse(JSON.stringify(rows)); 
      
      const sourceRow = newRows.find((r: FormRow) => r.id === prevRowId);
      const destRow = newRows.find((r: FormRow) => r.id === currRowId);
      
      if (sourceRow && destRow) {
        const [movedField] = sourceRow.fields.splice(prevIndex, 1);
        destRow.fields.splice(currIndex, 0, movedField);
      }
      return newRows;
    });
  }

  removeField(rowId: string, fieldId: string) {
    this.rows.update(rows => 
      rows.map(row => 
        row.id === rowId 
          ? { ...row, fields: row.fields.filter(f => f.id !== fieldId) } 
          : row
      )
    );
    // If the deleted field was active, deselect it
    if (this.activeField()?.id === fieldId) {
      this.activeField.set(null);
    }
  }


  // Inside FormService class...

  addField(type: FieldType, rowId: string, index?: number) {
    const newField: FormField = {
      id: crypto.randomUUID(),
      type,
      label: this.getDefaultLabel(type),
      required: false,
      placeholder: type === 'text' || type === 'textarea' ? 'Enter text...' : undefined,
      // Add default options for select/radio
      options: (type === 'select' || type === 'radio') ? ['Option 1', 'Option 2', 'Option 3'] : undefined
    };
    
    // ... (keep the rest of your update logic same as before) ...
    this.rows.update(rows => {
        // ... same existing logic ...
        return rows.map(row => {
        if (row.id === rowId) {
          const updatedFields = [...row.fields];
          if (index !== undefined) {
            updatedFields.splice(index, 0, newField);
          } else {
            updatedFields.push(newField);
          }
          return { ...row, fields: updatedFields };
        }
        return row;
      });
    });
  }

  private getDefaultLabel(type: FieldType): string {
    switch(type) {
      case 'text': return 'Text Field';
      case 'textarea': return 'Text Area';
      case 'select': return 'Dropdown';
      case 'checkbox': return 'Checkbox';
      case 'radio': return 'Radio Group';
      case 'date': return 'Date Picker';
      case 'header': return 'Section Heading';
      case 'button-group': return 'Submit';
      default: return 'Field';
    }
  }
}