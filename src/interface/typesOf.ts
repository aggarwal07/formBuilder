export type FieldType =
  | "text"
  | "number"
  | "textarea"
  | "select"
  | "radio"
  | "checkbox"
  | "date";

export interface Validations {
  minLength: number | null;
  maxLength: number | null;
  emailFormat: boolean;
  passwordRule: boolean;
}

export interface ChildField {
  isDerived: boolean;
  parents: string[];
  formula: string;
}

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  defaultValue: string;
  validations: Validations;
  derived: ChildField;
}

export interface Form {
  formName: string;
  fields: FormField[];
}