import React, { useEffect, useId } from 'react';
import { useFormContext, FormRule } from './FormContext';
import styles from './Form.module.css';

export interface FormItemProps {
  name: string;
  label?: string;
  rules?: FormRule[];
  children: React.ReactElement;
  initialValue?: any;
  required?: boolean;
}

const FormItem: React.FC<FormItemProps> = ({
  name,
  label,
  rules,
  children,
  initialValue,
  required,
}) => {
  const { formState, registerField, unregisterField, setFieldValue, setFieldTouched } =
    useFormContext();
  const fieldState = formState.fields[name];
  const fieldId = useId();

  useEffect(() => {
    registerField(name, initialValue, rules);
    return () => {
      unregisterField(name);
    };
  }, [name]);

  if (!fieldState) {
    return null;
  }

  const { value, error, touched } = fieldState;

  const childProps: Record<string, any> = {
    id: fieldId,
    value,
    error: touched && !!error,
    onChange: (e: React.ChangeEvent<HTMLInputElement> | any) => {
      const newValue = e?.target?.value !== undefined ? e.target.value : e;
      setFieldValue(name, newValue);
      if (children.props.onChange) {
        children.props.onChange(e);
      }
    },
    onBlur: (e: React.FocusEvent<HTMLInputElement> | any) => {
      setFieldTouched(name, true);
      if (children.props.onBlur) {
        children.props.onBlur(e);
      }
    },
  };

  const isFormControl =
    typeof children.type === 'string' ||
    (children.props as any)?.value !== undefined ||
    (children.type as any)?.displayName?.includes('Input');

  const clonedChild = isFormControl ? React.cloneElement(children, childProps) : children;

  const isRequired = required || rules?.some((r) => r.required);

  return (
    <div className={`${styles.formItem} ${error && touched ? styles['formItem--error'] : ''}`}>
      {label && (
        <label htmlFor={fieldId} className={styles.formItemLabel}>
          {isRequired && <span className={styles.formItemRequired}>* </span>}
          {label}
        </label>
      )}
      <div className={styles.formItemControl}>
        {clonedChild}
        {error && touched && (
          <p className={styles.formItemError} role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default FormItem;
