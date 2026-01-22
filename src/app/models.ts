import { Type } from '@angular/core';

export type FieldType = 'text' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date' | 'header' | 'button-group';

export interface FieldTypeDefinition {
  type: FieldType;
  label: string;
  icon: string;
  component: Type<any>;
  defaultConfig: any;
}

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
  inputType?: 'text' | 'number' | 'email' | 'tel' | 'password';
  
  // === NEW PROPERTIES FOR BUTTON GROUP ===
  alignment?: 'left' | 'right' | 'center'; 
  buttonText?: string;
  showCancel?: boolean;
  
  config?: any;
}

export interface FormRow {
  id: string;
  fields: FormField[];
}