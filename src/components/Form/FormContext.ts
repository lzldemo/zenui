import { createContext, useContext } from 'react';

export interface FormRule {
  required?: boolean;
  message?: string;
  min?: number;
  max?: number;
  pattern?: RegExp;
  validator?: (value: any, formValues: Record<string, any>) => true | string;
}

export interface FieldState {
  value: any;
  error: string | undefined;
  touched: boolean;
  dirty: boolean;
}

export interface FormState<T extends Record<string, any> = Record<string, any>> {
  fields: Record<keyof T, FieldState>;
  submitting: boolean;
  submitCount: number;
}

export interface FormContextValue<T extends Record<string, any> = Record<string, any>> {
  formState: FormState<T>;
  registerField: (name: keyof T, initialValue?: any, rules?: FormRule[]) => void;
  unregisterField: (name: keyof T) => void;
  setFieldValue: (name: keyof T, value: any) => void;
  setFieldTouched: (name: keyof T, touched?: boolean) => void;
  getFieldError: (name: keyof T) => string | undefined;
  getFieldsValue: () => T;
  resetFields: () => void;
  validateFields: () => Promise<T>;
  setSubmitting: (submitting: boolean) => void;
}

export const FormContext = createContext<FormContextValue<any> | undefined>(undefined);

export function useFormContext<
  T extends Record<string, any> = Record<string, any>,
>(): FormContextValue<T> {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('[ZenUI] Form.Item must be used within a Form component.');
  }
  return context as FormContextValue<T>;
}
