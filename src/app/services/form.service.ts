import { Injectable, signal } from '@angular/core';
import { FormField, FormRow, FieldType } from '../models';

@Injectable({ providedIn: 'root' })
export class FormService {
  activeField = signal<FormField | null>(null);

  rows = signal<FormRow[]>([
    { id: crypto.randomUUID(), fields: [] }
  ]);

  setActiveField(field: FormField) {
    this.activeField.set(field);
  }

  updateActiveField(updates: Partial<FormField>) {
    const active = this.activeField();
    if (!active) return;

    this.rows.update(rows => 
      rows.map(row => ({
        ...row,
        fields: row.fields.map(f => 
          f.id === active.id ? { ...f, ...updates } : f
        )
      }))
    );
    this.activeField.set({ ...active, ...updates });
  }

  // === NEW: MOVE ROW FUNCTION ===
  moveRow(index: number, direction: 'up' | 'down') {
    this.rows.update(currentRows => {
      const newRows = [...currentRows];
      
      if (direction === 'up' && index > 0) {
        // Swap with previous
        [newRows[index], newRows[index - 1]] = [newRows[index - 1], newRows[index]];
      } else if (direction === 'down' && index < newRows.length - 1) {
        // Swap with next
        [newRows[index], newRows[index + 1]] = [newRows[index + 1], newRows[index]];
      }
      
      return newRows;
    });
  }

  // ... keep existing addField, moveField, removeField (no changes needed there) ...
  addField(type: FieldType, rowId: string, index?: number) {
    const newField: FormField = {
      id: crypto.randomUUID(),
      type,
      label: this.getDefaultLabel(type),
      required: false,
      placeholder: type === 'text' || type === 'textarea' ? 'Enter text...' : undefined,
      options: (type === 'select' || type === 'radio') ? ['Option 1', 'Option 2', 'Option 3'] : undefined,
      inputType: type === 'text' ? 'text' : undefined,
      alignment: type === 'button-group' ? 'right' : undefined,
      buttonText: type === 'button-group' ? 'Submit' : undefined,
      showCancel: type === 'button-group' ? true : undefined
    };

    this.rows.update(rows => {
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
      case 'header': return 'Heading';
      case 'button-group': return 'Buttons';
      default: return 'Field';
    }
  }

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
    if (this.activeField()?.id === fieldId) {
      this.activeField.set(null);
    }
  }
}