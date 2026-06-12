import { FormRule } from './FormContext';

export function validateField(
  value: any,
  rules: FormRule[],
  formValues: Record<string, any>
): string | undefined {
  for (const rule of rules) {
    if (rule.required) {
      if (value === undefined || value === null || value === '') {
        return rule.message || '此项为必填';
      }
      if (Array.isArray(value) && value.length === 0) {
        return rule.message || '此项为必填';
      }
    }

    if (value === undefined || value === null || value === '') {
      continue;
    }

    if (rule.min !== undefined) {
      if (typeof value === 'string' && value.length < rule.min) {
        return rule.message || `最少需要 ${rule.min} 个字符`;
      }
      if (typeof value === 'number' && value < rule.min) {
        return rule.message || `最小值为 ${rule.min}`;
      }
    }

    if (rule.max !== undefined) {
      if (typeof value === 'string' && value.length > rule.max) {
        return rule.message || `最多允许 ${rule.max} 个字符`;
      }
      if (typeof value === 'number' && value > rule.max) {
        return rule.message || `最大值为 ${rule.max}`;
      }
    }

    if (rule.pattern) {
      if (!rule.pattern.test(String(value))) {
        return rule.message || '格式不正确';
      }
    }

    if (rule.validator) {
      const result = rule.validator(value, formValues);
      if (result !== true) {
        return result;
      }
    }
  }

  return undefined;
}

export function validateAllFields<T extends Record<string, any>>(
  fields: Record<keyof T, { value: any; rules: FormRule[] }>,
  formValues: T
): Record<string, string | undefined> {
  const errors: Record<string, string | undefined> = {};

  for (const [name, field] of Object.entries(fields)) {
    errors[name] = validateField(field.value, field.rules, formValues);
  }

  return errors;
}
