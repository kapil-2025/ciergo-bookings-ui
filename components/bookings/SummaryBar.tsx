import type { ReactNode } from 'react';
import { ArrowDownLeftCircleIcon, ArrowUpRightCircleIcon, ArrowUpRightIcon, CalculatorIcon, CalendarEventIcon } from '@/components/icons';
import { Button } from '@/components/ui/Button';
import { SUMMARY } from '@/data/bookings';
import { StatCard } from './StatCard';
import styles from './SummaryBar.module.css';

/** Net / You Give / You Get pills + "See all Currencies" on the left, contextual actions on the right. */
export function SummaryBar({ actions }: { actions: ReactNode }) {
  return (
    <div className={styles.bar}>
      <div className={styles.stats}>
        <StatCard icon={<CalculatorIcon />} label="Net" value={SUMMARY.net} tone="positive" width={151} />
        <StatCard icon={<ArrowUpRightCircleIcon />} label="You Give" value={SUMMARY.youGive} tone="negative" width={198} />
        <StatCard icon={<ArrowDownLeftCircleIcon />} label="You Get" value={SUMMARY.youGet} tone="positive" width={192} />
      </div>

      <Button variant="accent" className={styles.currencies}>
        See all Currencies
        <ArrowUpRightIcon />
      </Button>

      <div className={styles.actions}>
        {actions}
        <Button variant="icon" className={styles.calendar} aria-label="Pick date range">
          <CalendarEventIcon />
        </Button>
      </div>
    </div>
  );
}
