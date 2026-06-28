import React, { forwardRef } from 'react';
import styles from './Checkbox.module.css';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className = '', id, ...props }, ref) => {
    const checkboxId = id || `checkbox-${label.toLowerCase().replace(/\s+/g, '-')}`;

    return (
      <label htmlFor={checkboxId} className={`${styles.container} ${className}`}>
        <input
          ref={ref}
          type="checkbox"
          id={checkboxId}
          className={styles.input}
          {...props}
        />
        <span className={styles.checkmark}></span>
        <span className={styles.label}>{label}</span>
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
export default Checkbox;
