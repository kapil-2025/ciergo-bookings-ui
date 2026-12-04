'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { CloseIcon } from '@/components/icons';
import styles from './SidePanel.module.css';

type SidePanelProps = {
  /** e.g. "PayIn" / "PayOut" */
  title: string;
  /** Document number shown after the title, e.g. "PI-ABC12" */
  code: string;
  bookingId: string;
  onClose: () => void;
  footer: ReactNode;
  /** Bottom spacing of the footer differs slightly between the two designs */
  footerSpacing?: 'default' | 'compact';
  children: ReactNode;
};

/** Scrollable area of the panel body (the parts above it stay fixed). */
export function PanelScroll({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={[styles.scroll, className].filter(Boolean).join(' ')}>{children}</div>;
}

/**
 * Right-hand drawer shared by Pay In and Pay Out.
 * Closes on the ✕ button, a click on the dimmed backdrop or the Escape key.
 */
export function SidePanel({ title, code, bookingId, onClose, footer, footerSpacing = 'default', children }: SidePanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    panelRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className={styles.root}>
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label={`${title} ${code}`}
        tabIndex={-1}
      >
        <header className={styles.header}>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close panel">
            <CloseIcon />
          </button>
          <h2 className={styles.title}>
            <span className={styles.titleMain}>{title}</span>
            <span>{code}</span>
          </h2>
          <span className={styles.bookingChip}>
            <span className={styles.bookingChipLabel}>Booking ID :</span>
            <span>{bookingId}</span>
          </span>
        </header>

        <div className={styles.body}>{children}</div>

        <footer className={styles.footer} data-spacing={footerSpacing}>
          {footer}
        </footer>
      </div>
    </div>
  );
}
