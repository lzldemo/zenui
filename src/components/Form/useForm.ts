import { useState, useCallback, useRef, useMemo } from 'react';
import { FormState, FieldState, FormRule } from './FormContext';
import { validateField, validateAllFields } from './validate';
import { ZenUILocale } from '../../locales/types';

export function useForm<T extends Record<string, any>>(initialValues?: Partial<T>, locale?: ZenUILocale) {
  const [formState, setFormState] = useState<FormState<T>>({
    fields: {} as Record<keyof T, FieldState>,
    submitting: false,
    submitCount: 0,
  });

  const rulesMap = useRef<Map<keyof T, FormRule[]>>(new Map());
  const localeRef = useRef(locale);

  // 保持 locale 最新
  localeRef.current = locale;

  const initialValuesRef = useRef<Partial<T>>(initialValues || {});

  const registerField = useCallback((name: keyof T, initialValue?: any, rules?: FormRule[]) => {
    const value = initialValue ?? initialValuesRef.current[name];

    setFormState((prev) => ({
      ...prev,
      fields: {
        ...prev.fields,
        [name]: {
          value,
          error: undefined,
          touched: false,
          dirty: false,
        },
      },
    }));

    if (rules) {
      rulesMap.current.set(name, rules);
    }
  }, []);

  const unregisterField = useCallback((name: keyof T) => {
    setFormState((prev) => {
      const newFields = { ...prev.fields };
      delete newFields[name];
      return { ...prev, fields: newFields };
    });
    rulesMap.current.delete(name);
  }, []);

  const setFieldValue = useCallback((name: keyof T, value: any) => {
    const rules = rulesMap.current.get(name) || [];

    setFormState((prev) => {
      const currentField = prev.fields[name];
      const error = currentField?.touched
        ? validateField(value, rules, getCurrentFormValues(prev), locale)
        : undefined;

      return {
        ...prev,
        fields: {
          ...prev.fields,
          [name]: {
            value,
            error,
            touched: currentField?.touched || false,
            dirty: true,
          },
        },
      };
    });
  }, [locale]);

  const getCurrentFormValues = useCallback((state: FormState<T>): T => {
    const values: any = {};
    for (const [name, field] of Object.entries(state.fields)) {
      values[name] = (field as FieldState).value;
    }
    return values as T;
  }, []);

  const setFieldTouched = useCallback(
    (name: keyof T, touched = true) => {
      const rules = rulesMap.current.get(name) || [];

      setFormState((prev) => {
        const currentField = prev.fields[name];
        if (!currentField) return prev;

        const error = touched
          ? validateField(currentField.value, rules, getCurrentFormValues(prev), locale)
          : undefined;

        return {
          ...prev,
          fields: {
            ...prev.fields,
            [name]: {
              ...currentField,
              touched,
              error,
            },
          },
        };
      });
    },
    [getCurrentFormValues, locale]
  );

  const getFieldError = useCallback(
    (name: keyof T): string | undefined => {
      return formState.fields[name]?.error;
    },
    [formState.fields]
  );

  const getFieldsValue = useCallback((): T => {
    return getCurrentFormValues(formState);
  }, [formState, getCurrentFormValues]);

  const resetFields = useCallback(() => {
    const initialFields = {} as Record<keyof T, FieldState>;
    for (const [name, value] of Object.entries(initialValuesRef.current)) {
      initialFields[name as keyof T] = {
        value,
        error: undefined,
        touched: false,
        dirty: false,
      };
    }
    setFormState({
      fields: initialFields,
      submitting: false,
      submitCount: 0,
    });
  }, []);

  const validateFields = useCallback(async (): Promise<T> => {
    const fieldData: Record<string, { value: any; rules: FormRule[] }> = {};
    const formValues = getCurrentFormValues(formState);

    for (const [name, field] of Object.entries(formState.fields)) {
      fieldData[name] = {
        value: (field as FieldState).value,
        rules: rulesMap.current.get(name as keyof T) || [],
      };
    }

    const errors = validateAllFields(fieldData as any, formValues, locale);

    setFormState((prev) => {
      const newFields = { ...prev.fields };
      for (const [name, error] of Object.entries(errors)) {
        if (newFields[name as keyof T]) {
          newFields[name as keyof T] = {
            ...newFields[name as keyof T],
            error,
            touched: true,
          };
        }
      }
      return { ...prev, fields: newFields };
    });

    const hasError = Object.values(errors).some((error) => error !== undefined);
    if (hasError) {
      throw new Error('表单校验未通过');
    }

    return formValues;
  }, [formState, getCurrentFormValues, locale]);

  const setSubmitting = useCallback((submitting: boolean) => {
    setFormState((prev) => ({
      ...prev,
      submitting,
      submitCount: submitting ? prev.submitCount + 1 : prev.submitCount,
    }));
  }, []);

  // 当 locale 变化时重新验证所有已 touched 的字段
  const revalidateAll = useCallback(() => {
    setFormState((prev) => {
      const newFields = { ...prev.fields };
      for (const [name, field] of Object.entries(prev.fields)) {
        const fieldState = field as FieldState;
        if (fieldState.touched) {
          const rules = rulesMap.current.get(name as keyof T) || [];
          const formValues = getCurrentFormValues(prev);
          const error = validateField(fieldState.value, rules, formValues, localeRef.current);
          newFields[name as keyof T] = {
            ...fieldState,
            error,
          };
        }
      }
      return { ...prev, fields: newFields };
    });
  }, [getCurrentFormValues]);

  return {
    formState,
    registerField,
    unregisterField,
    setFieldValue,
    setFieldTouched,
    getFieldError,
    getFieldsValue,
    resetFields,
    validateFields,
    setSubmitting,
    revalidateAll,
  };
}
