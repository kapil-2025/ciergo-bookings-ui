import type { Owner } from '@/data/bookings';
import styles from './OwnerAvatar.module.css';

export function OwnerAvatar({ owner }: { owner: Owner }) {
  return (
    <span className={styles.avatar} style={{ color: owner.color, borderColor: owner.color }} title={owner.initials}>
      {owner.initials}
    </span>
  );
}
