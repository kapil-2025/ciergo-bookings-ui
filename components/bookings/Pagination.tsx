'use client';

import { useState } from 'react';
import { ChevronDownSmallIcon, ChevronLeftSmallIcon, ChevronRightSmallIcon } from '@/components/icons';
import styles from './Pagination.module.css';

type PaginationProps = {
  shown: number;
  total: number;
};

export function Pagination({ shown, total }: PaginationProps) {
  const [page, setPage] = useState(1);
  const pageCount = 10;

  return (
    <div className={styles.pagination}>
      <div className={styles.rows}>
        <span>Rows per page:</span>
        <button type="button" className={styles.rowsSelect} aria-label="Rows per page">
          10
          <ChevronDownSmallIcon className={styles.rowsChevron} />
        </button>
      </div>

      <span className={styles.summary}>
        Showing 1-{shown} of {total} Bookings
      </span>

      <div className={styles.pager}>
        <span className={styles.pageNum}>{page}</span>
        <span className={styles.pageSlash}>/</span>
        <span className={styles.pageNum}>{pageCount}</span>
        <button
          type="button"
          className={styles.pageButton}
          aria-label="Previous page"
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          <ChevronLeftSmallIcon />
        </button>
        <button
          type="button"
          className={styles.pageButton}
          aria-label="Next page"
          disabled={page === pageCount}
          onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
        >
          <ChevronRightSmallIcon />
        </button>
      </div>
    </div>
  );
}
