'use client';

import { useState } from 'react';
import type { Booking } from '@/data/bookings';
import { Tabs } from '@/components/ui/Tabs';
import { Toggle } from '@/components/ui/Toggle';
import { BookingsTable, type RowAction } from './BookingsTable';
import { Pagination } from './Pagination';
import styles from './BookingsCard.module.css';

const TABS = ['Bookings', 'Deleted', 'Waiting for Approval'] as const;
type Tab = (typeof TABS)[number];

type BookingsCardProps = {
  bookings: Booking[];
  total: number;
  selectable: boolean;
  selectedIds: Set<string>;
  onToggleRow: (id: string) => void;
  onToggleAll: () => void;
  highlightedId?: string;
  onRowAction: (action: RowAction, booking: Booking) => void;
};

export function BookingsCard({ bookings, total, ...tableProps }: BookingsCardProps) {
  const [tab, setTab] = useState<Tab>('Bookings');
  const [showIncomplete, setShowIncomplete] = useState(false);

  return (
    <section className={styles.card} aria-label="Bookings">
      <header className={styles.header}>
        <Tabs tabs={TABS} value={tab} onChange={setTab} />
        <div className={styles.headerRight}>
          <Toggle checked={showIncomplete} onChange={setShowIncomplete} label="Show Incomplete Bookings" />
          <span className={styles.total}>
            <span className={styles.totalLabel}>Total</span>
            <span>{total}</span>
          </span>
        </div>
      </header>

      <BookingsTable bookings={bookings} {...tableProps} />
      <Pagination shown={bookings.length} total={total} />
    </section>
  );
}
