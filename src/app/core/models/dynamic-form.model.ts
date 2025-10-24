export interface DynamicFormField {
  id: number;
  field_name: string;
  display_name: string;
  field_type: 'text' | 'number' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date' | 'file_upload' | 'hidden';
  is_required: boolean;
  validation_rules?: ValidationRules;
  display_order: number;
  section: string;
  options?: string[]; // For select, radio fields
  placeholder?: string;
  help_text?: string;
  readonly?: boolean;
}

export interface ValidationRules {
  min_length?: number;
  max_length?: number;
  min_value?: number;
  max_value?: number;
  pattern?: string;
  min_date?: string;
  max_date?: string;
  allowed_types?: string[]; // For file upload
  max_size?: number; // For file upload in bytes
  max_files?: number; // For file upload
}

export interface DynamicFormSection {
  name: string;
  display_name: string;
  order: number;
  fields: DynamicFormField[];
}

export interface DynamicFormConfig {
  tenant_id: number;
  fields: DynamicFormField[];
  sections: DynamicFormSection[];
}

export interface FormData {
  [key: string]: any;
}

export interface FormValidationResult {
  isValid: boolean;
  errors: { [fieldName: string]: string[] };
}
