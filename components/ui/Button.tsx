import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

type Variant = 'outline' | 'primary' | 'accent' | 'ghost' | 'icon';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  /** semi-bold label (e.g. "More Actions", "Save Details") */
  strong?: boolean;
};

export function Button({ variant = 'outline', strong, className, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={[styles.button, styles[variant], strong && styles.strong, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
}
