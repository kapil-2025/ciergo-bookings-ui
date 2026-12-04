'use client';

import { useCallback, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/layout/AppShell';
import { PayInPanel } from '@/components/payments/PayInPanel';
import { PayOutPanel } from '@/components/payments/PayOutPanel';
import { BOOKINGS, TOTAL_BOOKINGS, type Booking } from '@/data/bookings';
import { BookingsCard } from './BookingsCard';
import { MoreActions, SelectionActions } from './BookingsToolbar';
import { FiltersCard } from './FiltersCard';
import { SummaryBar } from './SummaryBar';
import type { RowAction } from './BookingsTable';

export type BookingsScreenProps = {
  /** "select" shows row checkboxes and the selection toolbar */
  mode?: 'default' | 'select';
  /** Pre-select every row (the "selected" frame) */
  preselectAll?: boolean;
  /** Side panel to open on load (the Pay In / Pay Out frames) */
  panel?: 'pay-in' | 'pay-out';
  /** Booking the side panel is opened for */
  panelBookingId?: string;
};

/** Booking that just had a payment recorded – highlighted in the default view. */
const RECENTLY_PAID_ID = 'OS-ABC13';

export function BookingsScreen({
  mode = 'default',
  preselectAll = false,
  panel,
  panelBookingId = 'OS-ABC12',
}: BookingsScreenProps) {
  const router = useRouter();
  const selectable = mode === 'select';

  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    () => new Set(preselectAll ? BOOKINGS.map((b) => b.id) : []),
  );

  // In the default view the recently paid booking is shown as Paid + highlighted.
  const bookings: Booking[] = useMemo(
    () =>
      selectable
        ? BOOKINGS
        : BOOKINGS.map((b): Booking => (b.id === RECENTLY_PAID_ID ? { ...b, paymentStatus: 'Paid' } : b)),
    [selectable],
  );

  const allSelected = bookings.every((b) => selectedIds.has(b.id));

  const toggleRow = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleAll = useCallback(() => {
    setSelectedIds((prev) =>
      bookings.every((b) => prev.has(b.id)) ? new Set() : new Set(bookings.map((b) => b.id)),
    );
  }, [bookings]);

  const onRowAction = useCallback(
    (action: RowAction, booking: Booking) => {
      router.push(`/bookings/${action}?booking=${booking.id}`);
    },
    [router],
  );

  const closePanel = useCallback(() => router.push('/bookings'), [router]);

  const actions = selectable ? (
    <SelectionActions
      allSelected={allSelected}
      selectedCount={selectedIds.size}
      onCancel={() => router.push('/bookings')}
      onToggleAll={toggleAll}
      menuItems={[
        { label: 'Export selected', onSelect: () => undefined },
        { label: 'Delete selected', onSelect: () => undefined },
      ]}
    />
  ) : (
    <MoreActions
      items={[
        { label: 'Select bookings', onSelect: () => router.push('/bookings/select') },
        { label: 'Record Pay In', onSelect: () => router.push('/bookings/pay-in') },
        { label: 'Record Pay Out', onSelect: () => router.push('/bookings/pay-out') },
      ]}
    />
  );

  return (
    <AppShell showCtrlHint={!selectable}>
      <SummaryBar actions={actions} />
      <FiltersCard />
      <BookingsCard
        bookings={bookings}
        total={TOTAL_BOOKINGS}
        selectable={selectable}
        selectedIds={selectedIds}
        onToggleRow={toggleRow}
        onToggleAll={toggleAll}
        highlightedId={selectable ? undefined : RECENTLY_PAID_ID}
        onRowAction={onRowAction}
      />

      {panel === 'pay-in' && <PayInPanel bookingId={panelBookingId} onClose={closePanel} />}
      {panel === 'pay-out' && <PayOutPanel bookingId={panelBookingId} onClose={closePanel} />}
    </AppShell>
  );
}
