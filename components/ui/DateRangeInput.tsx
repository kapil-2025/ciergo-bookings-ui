'use client';

import { useState } from 'react';
import { ArrowRightIcon, DateIcon } from '@/components/icons';
import styles from './Field.module.css';

/** Text input that turns into a native date picker on focus (keeps the design's placeholder look). */
function DateInput({ placeholder, className }: { placeholder: string; className: string }) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  return (
    <input
      className={className}
      type={focused || value ? 'date' : 'text'}
      placeholder={placeholder}
      value={value}
      aria-label={placeholder}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}

export function DateRangeInput() {
  return (
    <div className={`${styles.control} ${styles.dateRange}`}>
      <DateInput placeholder="Start Date" className={`${styles.input} ${styles.dateStart}`} />
      <span className={styles.dateArrow}>
        <ArrowRightIcon />
      </span>
      <DateInput placeholder="End Date" className={`${styles.input} ${styles.dateEnd}`} />
      <span className={styles.dateIcon}>
        <DateIcon />
      </span>
    </div>
  );
}
