import { RefreshIcon, SearchSmallIcon } from '@/components/icons';
import { DateRangeInput } from '@/components/ui/DateRangeInput';
import { SelectField } from '@/components/ui/SelectField';
import fieldStyles from '@/components/ui/Field.module.css';
import styles from './FiltersCard.module.css';

const OWNERS = ['Yash Manocha', 'Aman Khan', 'Kapil Gupta'];
const BOOKING_TYPES = ['All Bookings', 'Flights', 'Accommodation', 'Transportation', 'Packages'];

function FilterField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={styles.field}>
      <span className={styles.label}>{label}</span>
      {children}
    </div>
  );
}

export function FiltersCard() {
  return (
    <section className={styles.card} aria-label="Filters">
      <FilterField label="Booking Date">
        <DateRangeInput />
      </FilterField>
      <FilterField label="Travel Date">
        <DateRangeInput />
      </FilterField>
      <FilterField label="Booking Owner">
        <SelectField className={styles.select} ariaLabel="Booking owner" placeholder="Search / Select Owners" options={OWNERS} />
      </FilterField>
      <FilterField label="Booking Type">
        <SelectField className={styles.select} ariaLabel="Booking type" options={BOOKING_TYPES} defaultValue="All Bookings" />
      </FilterField>

      <label className={`${fieldStyles.control} ${styles.search}`}>
        <input className={`${fieldStyles.input} ${styles.searchInput}`} placeholder="Search by ID / Lead Pax / Amount" />
        <SearchSmallIcon className={styles.searchIcon} />
      </label>
      <button type="button" className={styles.refresh} aria-label="Reset filters">
        <RefreshIcon />
      </button>
    </section>
  );
}
