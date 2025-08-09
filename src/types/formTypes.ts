export type FieldType =
  | 'text'
  | 'number'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'date'

export interface ValidationRules {
  notEmpty?: boolean
  minLength?: number | null
  maxLength?: number | null
  isEmail?: boolean
  passwordRule?: boolean
  min?: number | null
  max?: number | null
}

export interface DerivedConfig {
  isDerived: boolean
  parents: string[] // parent field keys
  expression?: string // JS body executed with values object
}

export interface FieldSchema {
  id: string
  key: string
  type: FieldType
  label: string
  required: boolean
  defaultValue?: any
  options?: string[]
  validations?: ValidationRules | null
  derived?: DerivedConfig | null
}

export interface FormSchema {
  id: string
  name: string
  createdAt: string // ISO
  fields: FieldSchema[]
}
