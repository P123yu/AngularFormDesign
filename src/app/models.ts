// import { Type } from '@angular/core';

// export type FieldType = 'text' | 'checkbox' | 'select';

// export interface FieldTypeDefinition {
//   type: FieldType;
//   label: string;
//   icon: string;
//   component: Type<any>;
//   defaultConfig: any;
// }

// export interface FormField {
//   id: string;
//   type: FieldType;
//   label: string;
//   required: boolean;
//   placeholder?: string; // Added this property
//   config?: any;
// }

// export interface FormRow {
//   id: string;
//   fields: FormField[];
// }



import { Type } from '@angular/core';

// 1. Add all the new types here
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
  options?: string[]; // <--- Needed for Dropdowns and Radio Groups
  config?: any;
}

export interface FormRow {
  id: string;
  fields: FormField[];
}