'use client';

import { ChevronDownIcon } from '@/components/icons';
import { Button } from '@/components/ui/Button';
import { Menu, type MenuItem } from '@/components/ui/Menu';
import styles from './BookingsToolbar.module.css';

/** Default toolbar: "More Actions" split button with a dropdown. */
export function MoreActions({ items }: { items: MenuItem[] }) {
  return (
    <Menu
      items={items}
      trigger={({ open, toggle }) => (
        <div className={styles.split}>
          <button type="button" className={styles.splitMain} onClick={toggle}>
            More Actions
          </button>
          <button
            type="button"
            className={styles.splitToggle}
            aria-label="Open actions menu"
            aria-expanded={open}
            onClick={toggle}
          >
            <ChevronDownIcon />
          </button>
        </div>
      )}
    />
  );
}

type SelectionActionsProps = {
  allSelected: boolean;
  selectedCount: number;
  onCancel: () => void;
  onToggleAll: () => void;
  menuItems: MenuItem[];
};

/** Toolbar shown while selecting bookings: Cancel · Select all / Deselect all · more. */
export function SelectionActions({ allSelected, selectedCount, onCancel, onToggleAll, menuItems }: SelectionActionsProps) {
  return (
    <>
      <div className={styles.selectionButtons}>
        <Button className={`${styles.selectionButton} ${styles.cancel}`} onClick={onCancel}>
          Cancel
        </Button>
        <Button
          className={`${styles.selectionButton} ${allSelected ? styles.deselectAll : styles.selectAll}`}
          onClick={onToggleAll}
        >
          {allSelected ? 'Deselect all' : 'Select all'}
        </Button>
      </div>
      <Menu
        items={menuItems}
        trigger={({ open, toggle }) => (
          <Button
            variant="icon"
            className={styles.dots}
            aria-label={`Bulk actions (${selectedCount} selected)`}
            aria-expanded={open}
            onClick={toggle}
          >
            <i />
            <i />
            <i />
          </Button>
        )}
      />
    </>
  );
}
