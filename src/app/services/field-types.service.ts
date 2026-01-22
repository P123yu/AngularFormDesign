// import { Injectable, Type } from '@angular/core';
// import { FieldType, FieldTypeDefinition } from '../models';
// import { TextFieldComponent } from '../components/fields/text-field.component'; 
// import { CheckboxFieldComponent } from '../components/fields/checkbox-field.component'; 

// @Injectable({ providedIn: 'root' })
// export class FieldTypesService {
//   // We will define components later, putting placeholders for now
//   private types = new Map<FieldType, FieldTypeDefinition>();

//   constructor() {
//     this.registerType('text', 'Text Field', 'text_fields', TextFieldComponent);
//     this.registerType('checkbox', 'Checkbox', 'check_box', CheckboxFieldComponent);
//   }

//   private registerType(type: FieldType, label: string, icon: string, component: Type<any>) {
//     this.types.set(type, {
//       type,
//       label,
//       icon,
//       component,
//       defaultConfig: { required: false }
//     });
//   }

//   getTypes(): FieldTypeDefinition[] {
//     return Array.from(this.types.values());
//   }

//   getTypeDef(type: FieldType): FieldTypeDefinition | undefined {
//     return this.types.get(type);
//   }
// }



import { Injectable, Type } from '@angular/core';
import { FieldType, FieldTypeDefinition } from '../models';

// Import Components
import { TextFieldComponent } from '../components/fields/text-field.component';
import { CheckboxFieldComponent } from '../components/fields/checkbox-field.component';
import { TextareaFieldComponent } from '../components/fields/textarea-field.component';
import { SelectFieldComponent } from '../components/fields/select-field.component';
import { RadioFieldComponent } from '../components/fields/radio-field.component';
import { DateFieldComponent } from '../components/fields/date-field.component';
import { HeadingFieldComponent } from '../components/fields/heading-field.component';
import { ButtonGroupFieldComponent } from '../components/fields/button-group-field.component';

@Injectable({ providedIn: 'root' })
export class FieldTypesService {
  private types = new Map<FieldType, FieldTypeDefinition>();

  constructor() {
    // 1. Text Field
    this.registerType('text', 'Text Field', 'text_fields', TextFieldComponent);
    
    // 2. Text Area
    this.registerType('textarea', 'Text Area', 'notes', TextareaFieldComponent);
    
    // 3. Dropdown
    this.registerType('select', 'Dropdown', 'arrow_drop_down_circle', SelectFieldComponent);
    
    // 4. Checkbox
    this.registerType('checkbox', 'Checkbox', 'check_box', CheckboxFieldComponent);

    // 5. Radio Group
    this.registerType('radio', 'Radio Group', 'radio_button_checked', RadioFieldComponent);

    // 6. Date Picker
    this.registerType('date', 'Date Picker', 'calendar_today', DateFieldComponent);

    // 7. Heading
    this.registerType('header', 'Heading', 'title', HeadingFieldComponent);

    // 8. Button Group
    this.registerType('button-group', 'Button Group', 'smart_button', ButtonGroupFieldComponent);
  }

  private registerType(type: FieldType, label: string, icon: string, component: Type<any>) {
    this.types.set(type, {
      type,
      label,
      icon,
      component,
      defaultConfig: { required: false }
    });
  }

  getTypes(): FieldTypeDefinition[] {
    return Array.from(this.types.values());
  }

  getTypeDef(type: FieldType): FieldTypeDefinition | undefined {
    return this.types.get(type);
  }
}