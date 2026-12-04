import type { ReactNode } from 'react';
import styles from './Checkbox.module.css';

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** solid = filled purple when checked (tables); outline = white box with purple tick (forms) */
  variant?: 'solid' | 'outline';
  label?: ReactNode;
  ariaLabel?: string;
  className?: string;
};

export function Checkbox({ checked, onChange, variant = 'solid', label, ariaLabel, className }: CheckboxProps) {
  return (
    <label className={[styles.root, className].filter(Boolean).join(' ')}>
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        aria-label={ariaLabel}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className={styles.box} data-variant={variant} data-checked={checked || undefined} aria-hidden="true">
        {checked && (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            {variant === 'solid' ? (
              <path d="M4.129 9.5L7.872 13.25L13.872 4.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M5 9.412L8.07 12.5L13 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        )}
      </span>
      {label}
    </label>
  );
}
