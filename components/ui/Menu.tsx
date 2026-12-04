'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './Menu.module.css';

export type MenuItem = { label: string; onSelect: () => void };

type MenuProps = {
  /** Render-prop for the trigger so the caller keeps full control of its look */
  trigger: (props: { open: boolean; toggle: () => void }) => ReactNode;
  items: MenuItem[];
  align?: 'left' | 'right';
  className?: string;
};

/** Minimal accessible dropdown menu (click to open, click-outside / Escape to close). */
export function Menu({ trigger, items, align = 'right', className }: MenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={[styles.root, className].filter(Boolean).join(' ')}>
      {trigger({ open, toggle: () => setOpen((o) => !o) })}
      {open && (
        <ul className={styles.menu} data-align={align} role="menu">
          {items.map((item) => (
            <li key={item.label} role="none">
              <button
                type="button"
                role="menuitem"
                className={styles.item}
                onClick={() => {
                  setOpen(false);
                  item.onSelect();
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
