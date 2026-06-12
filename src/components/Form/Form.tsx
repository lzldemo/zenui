import React, { forwardRef, useImperativeHandle, useEffect } from 'react';
import { FormContext, FormContextValue, FormRule } from './FormContext';
import { useForm } from './useForm';
import FormItem from './FormItem';
import styles from './Form.module.css';
import { useLocale } from '../../LocaleProvider';
import { validateField } from './validate';

export interface FormProps<T extends Record<string, any> = Record<string, any>> {
  initialValues?: Partial<T>;
  onFinish?: (values: T) => void | Promise<void>;
  onFinishFailed?: (errors: Record<string, string | undefined>) => void;
  children: React.ReactNode;
  layout?: 'horizontal' | 'vertical' | 'inline';
  className?: string;
}

export interface FormInstance<T extends Record<string, any> = Record<string, any>> {
  getFieldsValue: () => T;
  resetFields: () => void;
  validateFields: () => Promise<T>;
}

function FormInner<T extends Record<string, any>>(
  props: FormProps<T>,
  ref: React.Ref<FormInstance<T>>
) {
  const {
    initialValues,
    onFinish,
    onFinishFailed,
    children,
    layout = 'vertical',
    className,
  } = props;

  const { locale } = useLocale();

  const {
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
  } = useForm<T>(initialValues, locale);

  // 当 locale 变化时，重新验证所有已 touched 的字段，更新错误消息
  useEffect(() => {
    revalidateAll();
  }, [locale, revalidateAll]);

  useImperativeHandle(ref, () => ({
    getFieldsValue,
    resetFields,
    validateFields,
  }));

  const contextValue: FormContextValue<T> = {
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
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      const values = await validateFields();
      await onFinish?.(values);
    } catch (error) {
      const errors: Record<string, string | undefined> = {};
      for (const [name, field] of Object.entries(formState.fields)) {
        errors[name] = (field as any).error;
      }
      onFinishFailed?.(errors);
    } finally {
      setSubmitting(false);
    }
  };

  const layoutClass = {
    horizontal: styles['form--horizontal'],
    vertical: styles['form--vertical'],
    inline: styles['form--inline'],
  }[layout];

  return (
    <FormContext.Provider value={contextValue}>
      <form
        className={`${styles.form} ${layoutClass} ${className || ''}`}
        onSubmit={handleSubmit}
        noValidate
      >
        {children}
      </form>
    </FormContext.Provider>
  );
}

const Form = forwardRef(FormInner) as <T extends Record<string, any>>(
  props: FormProps<T> & { ref?: React.Ref<FormInstance<T>> }
) => React.ReactElement;

(Form as any).Item = FormItem;
(Form as any).useForm = useForm;

type FormType = typeof Form & {
  Item: typeof FormItem;
  useForm: typeof useForm;
};

export default Form as FormType;
export type { FormRule };
