import styles from './RadioGroup.module.css';

type RadioGroupProps<T extends string> = {
  name: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
};

export function RadioGroup<T extends string>({ name, options, value, onChange }: RadioGroupProps<T>) {
  return (
    <div className={styles.group} role="radiogroup">
      {options.map((opt) => (
        <label key={opt} className={styles.option}>
          <input
            type="radio"
            className="sr-only"
            name={name}
            value={opt}
            checked={opt === value}
            onChange={() => onChange(opt)}
          />
          <span className={styles.circle} data-checked={opt === value || undefined} aria-hidden="true" />
          <span className={styles.label}>{opt}</span>
        </label>
      ))}
    </div>
  );
}
