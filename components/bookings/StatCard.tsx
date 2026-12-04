import type { ReactNode } from 'react';
import styles from './StatCard.module.css';

type StatCardProps = {
  icon: ReactNode;
  label: string;
  value: string;
  tone: 'positive' | 'negative';
  /** Fixed pill width from the design so the row doesn't shift with font rendering */
  width?: number;
};

/** Small white pill used in the summary row: icon · italic label · coloured amount */
export function StatCard({ icon, label, value, tone, width }: StatCardProps) {
  return (
    <div className={styles.card} style={width ? { width } : undefined}>
      <span className={styles.icon}>{icon}</span>
      <span className={styles.label}>{label}</span>
      <span className={styles.value} data-tone={tone}>
        ₹ {value}
      </span>
    </div>
  );
}
