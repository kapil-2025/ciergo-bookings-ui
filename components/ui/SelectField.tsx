'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDownIcon } from '@/components/icons';
import styles from './Field.module.css';

type SelectFieldProps = {
  placeholder?: string;
  options: string[];
  defaultValue?: string;
  className?: string;
  ariaLabel: string;
};

/** Custom dropdown (button + listbox) styled like the design's select inputs. */
export function SelectField({ placeholder, options, defaultValue, className, ariaLabel }: SelectFieldProps) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  return (
    <div ref={ref} className={[styles.selectRoot, className].filter(Boolean).join(' ')}>
      <button
        type="button"
        className={`${styles.control} ${styles.select}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={value ? styles.value : styles.placeholder}>{value ?? placeholder}</span>
        <span className={styles.chevron} data-open={open || undefined}>
          <ChevronDownIcon />
        </span>
      </button>
      {open && (
        <ul className={styles.listbox} role="listbox">
          {options.map((opt) => (
            <li key={opt}>
              <button
                type="button"
                role="option"
                aria-selected={opt === value}
                className={styles.option}
                onClick={() => {
                  setValue(opt);
                  setOpen(false);
                }}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
