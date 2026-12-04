import type { ReactNode } from 'react';
import type { Booking } from '@/data/bookings';
import {
  ArrowDownLeftCircleIcon,
  ArrowsRightLeftIcon,
  ArrowUpRightCircleIcon,
  BuildingIcon,
  BusIcon,
  ChevronDownIcon,
  ClipboardTextIcon,
  FilterIcon,
  InfoCircleIcon,
  PlaneIcon,
  PlusIcon,
  ReceiptIcon,
  SortDownIcon,
  SortUpIcon,
} from '@/components/icons';
import { Checkbox } from '@/components/ui/Checkbox';
import { Menu } from '@/components/ui/Menu';
import { OwnerAvatar } from '@/components/ui/OwnerAvatar';
import { StatusBadge } from '@/components/ui/StatusBadge';
import styles from './BookingsTable.module.css';

export type RowAction = 'pay-in' | 'pay-out';

type BookingsTableProps = {
  bookings: Booking[];
  /** Selection mode shows checkboxes in the first column */
  selectable: boolean;
  selectedIds: Set<string>;
  onToggleRow: (id: string) => void;
  onToggleAll: () => void;
  /** Row highlighted as "recently updated" (yellow bar) */
  highlightedId?: string;
  onRowAction: (action: RowAction, booking: Booking) => void;
};

/* Column widths are tuned so each column's centre matches the Figma frame at 1920px. */
const COLUMNS = [158, 305.6, 148.6, 200.8, 180, 162.4, 95.2, 124.8, 95.2, 151.4];

const SortIcon = ({ gap }: { gap?: number }) => (
  <span className={styles.sort} style={gap ? { marginLeft: gap } : undefined}>
    <SortUpIcon />
    <SortDownIcon />
  </span>
);

function HeaderCell({ children, shift = 0 }: { children: ReactNode; shift?: number }) {
  return (
    <th scope="col">
      <div className={styles.thCell} style={shift ? { transform: `translateX(${shift}px)` } : undefined}>
        <span className={styles.th}>{children}</span>
      </div>
    </th>
  );
}

function ServiceCell({ booking }: { booking: Booking }) {
  if (booking.service === 'package') {
    return (
      <div className={styles.service}>
        <span>{booking.destination}</span>
        <span className={styles.packageChip}>{booking.packageName}</span>
      </div>
    );
  }
  const map = {
    flight: { icon: <PlaneIcon />, label: 'Flight' },
    accommodation: { icon: <BuildingIcon />, label: 'Accomodation' },
    transportation: { icon: <BusIcon />, label: 'Transportation' },
  } as const;
  const { icon, label } = map[booking.service];
  return (
    <div className={styles.service}>
      <span className={styles.serviceIcon}>{icon}</span>
      <span className={styles.serviceLabel}>{label}</span>
    </div>
  );
}

export function BookingsTable({
  bookings,
  selectable,
  selectedIds,
  onToggleRow,
  onToggleAll,
  highlightedId,
  onRowAction,
}: BookingsTableProps) {
  const allSelected = bookings.length > 0 && bookings.every((b) => selectedIds.has(b.id));

  return (
    <div className={styles.wrapper}>
      <table className={styles.table} data-selectable={selectable || undefined}>
        <colgroup>
          {COLUMNS.map((w, i) => (
            <col key={i} style={{ width: w }} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th scope="col" className={styles.idCol}>
              {selectable ? (
                <span className={styles.selectCell}>
                  <Checkbox checked={allSelected} onChange={onToggleAll} ariaLabel="Select all bookings" />
                  <span className={styles.th}>Booking ID</span>
                </span>
              ) : (
                <span className={styles.th}>Booking ID</span>
              )}
            </th>
            <HeaderCell>
              Lead Pax<ArrowsRightLeftIcon className={styles.thIcon} style={{ marginLeft: 9.16 }} />
            </HeaderCell>
            <HeaderCell shift={-0.2}>
              <InfoCircleIcon className={styles.thIconLeft} />
              Travel Date<FilterIcon className={styles.thIcon} style={{ marginLeft: 10.8 }} />
              <SortIcon gap={13.08} />
            </HeaderCell>
            <HeaderCell shift={-1.2}>
              Service<FilterIcon className={styles.thIcon} />
            </HeaderCell>
            <HeaderCell shift={selectable ? 0 : -1.6}>
              Payment Status<ArrowsRightLeftIcon className={styles.thIcon} style={{ marginLeft: 8.83 }} />
              {!selectable && <FilterIcon className={styles.thIcon} style={{ marginLeft: 11.72 }} />}
            </HeaderCell>
            <HeaderCell shift={-1.49}>
              Amount<SortIcon gap={9.46} />
            </HeaderCell>
            <HeaderCell>Owner</HeaderCell>
            <HeaderCell>Voucher</HeaderCell>
            <HeaderCell>Tasks</HeaderCell>
            <HeaderCell shift={1.9}>Actions</HeaderCell>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => {
            const selected = selectedIds.has(b.id);
            return (
              <tr
                key={b.id}
                data-highlighted={b.id === highlightedId || undefined}
                data-selected={(selectable && selected) || undefined}
              >
                <td className={styles.idCol}>
                  {selectable ? (
                    <span className={styles.selectCell}>
                      <Checkbox checked={selected} onChange={() => onToggleRow(b.id)} ariaLabel={`Select ${b.id}`} />
                      <span className={styles.bookingId}>{b.id}</span>
                    </span>
                  ) : (
                    <span className={styles.bookingId}>{b.id}</span>
                  )}
                </td>
                <td>{b.leadPax}</td>
                <td>
                  <div className={styles.dates}>
                    <span>{b.travelStart}</span>
                    <span className={styles.muted}>{b.travelEnd}</span>
                  </div>
                </td>
                <td>
                  <ServiceCell booking={b} />
                </td>
                <td>
                  <StatusBadge status={b.paymentStatus} />
                </td>
                <td className={styles.amountCell}>
                  <span className={styles.amount} data-direction={b.direction}>
                    {b.direction === 'give' ? <ArrowUpRightCircleIcon /> : <ArrowDownLeftCircleIcon />}
                    <span>₹ {b.amount}</span>
                  </span>
                </td>
                <td>
                  <OwnerAvatar owner={b.owner} />
                </td>
                <td>
                  <span className={styles.voucher}>
                    <button type="button" className={styles.voucherMain} aria-label={`Voucher for ${b.id}`}>
                      <ReceiptIcon />
                    </button>
                    <button type="button" className={styles.voucherMore} aria-label="More voucher options">
                      <ChevronDownIcon />
                    </button>
                  </span>
                </td>
                <td>
                  <button type="button" className={styles.taskBox} aria-label={b.openTasks ? `${b.openTasks} open task` : 'Add task'}>
                    {b.openTasks ? (
                      <>
                        <ClipboardTextIcon className={styles.taskIcon} />
                        <span className={styles.taskBadge}>{b.openTasks}</span>
                      </>
                    ) : (
                      <PlusIcon className={styles.plusIcon} />
                    )}
                  </button>
                </td>
                <td>
                  <span className={styles.actions}>
                    <button
                      type="button"
                      className={styles.payButton}
                      aria-label={`Record payment for ${b.id}`}
                      onClick={() => onRowAction('pay-in', b)}
                    >
                      ₹
                    </button>
                    <Menu
                      items={[
                        { label: 'Record Pay In', onSelect: () => onRowAction('pay-in', b) },
                        { label: 'Record Pay Out', onSelect: () => onRowAction('pay-out', b) },
                      ]}
                      trigger={({ toggle, open }) => (
                        <button
                          type="button"
                          className={styles.moreButton}
                          aria-label={`More actions for ${b.id}`}
                          aria-expanded={open}
                          onClick={toggle}
                        >
                          <i />
                          <i />
                          <i />
                        </button>
                      )}
                    />
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
