import type { PaymentStatus } from '@/data/bookings';
import styles from './StatusBadge.module.css';

const TONE: Record<PaymentStatus, 'success' | 'warning'> = {
  Paid: 'success',
  'Partially Paid': 'warning',
  Pending: 'warning',
};

export function StatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <span className={styles.badge} data-tone={TONE[status]}>
      {status}
    </span>
  );
}
