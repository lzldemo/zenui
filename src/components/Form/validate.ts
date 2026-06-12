import { FormRule } from './FormContext';
import { ZenUILocale } from '../../locales/types';

export function validateField(
  value: any,
  rules: FormRule[],
  formValues: Record<string, any>,
  locale?: ZenUILocale
): string | undefined {
  for (const rule of rules) {
    if (rule.required) {
      if (value === undefined || value === null || value === '') {
        return rule.message || locale?.Form.required || '此项为必填';
      }
      if (Array.isArray(value) && value.length === 0) {
        return rule.message || locale?.Form.required || '此项为必填';
      }
    }

    if (value === undefined || value === null || value === '') {
      continue;
    }

    if (rule.min !== undefined) {
      if (typeof value === 'string' && value.length < rule.min) {
        return rule.message || (locale?.code === 'zh-CN' ? `最少需要 ${rule.min} 个字符` : `At least ${rule.min} characters`);
      }
      if (typeof value === 'number' && value < rule.min) {
        return rule.message || (locale?.code === 'zh-CN' ? `最小值为 ${rule.min}` : `Minimum value is ${rule.min}`);
      }
    }

    if (rule.max !== undefined) {
      if (typeof value === 'string' && value.length > rule.max) {
        return rule.message || (locale?.code === 'zh-CN' ? `最多允许 ${rule.max} 个字符` : `Maximum ${rule.max} characters allowed`);
      }
      if (typeof value === 'number' && value > rule.max) {
        return rule.message || (locale?.code === 'zh-CN' ? `最大值为 ${rule.max}` : `Maximum value is ${rule.max}`);
      }
    }

    if (rule.pattern) {
      if (!rule.pattern.test(String(value))) {
        return rule.message || (locale?.code === 'zh-CN' ? '格式不正确' : 'Invalid format');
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
  formValues: T,
  locale?: ZenUILocale
): Record<string, string | undefined> {
  const errors: Record<string, string | undefined> = {};

  for (const [name, field] of Object.entries(fields)) {
    errors[name] = validateField(field.value, field.rules, formValues, locale);
  }

  return errors;
}
