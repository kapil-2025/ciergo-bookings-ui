import Image from 'next/image';
import { BellIcon, CommandIcon, HomeIcon, SearchIcon } from '@/components/icons';
import styles from './TopBar.module.css';

const CRUMBS = ['Finance', 'Bookings'];

export function TopBar({ showCtrlHint = true }: { showCtrlHint?: boolean }) {
  return (
    <header className={styles.topBar}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <span className={styles.home}>
          <HomeIcon />
        </span>
        {CRUMBS.map((crumb, i) => (
          <span key={crumb} className={styles.crumbGroup}>
            <span className={styles.separator}>/</span>
            <span className={i === CRUMBS.length - 1 ? styles.crumbActive : styles.crumb}>{crumb}</span>
          </span>
        ))}
      </nav>

      <label className={styles.search}>
        <SearchIcon className={styles.searchIcon} />
        <input className={styles.searchInput} placeholder="Search or type command..." />
        <span className={styles.shortcut} aria-hidden="true">
          {showCtrlHint && (
            <>
              <kbd className={styles.kbdCtrl}>Ctrl</kbd>
              <span className={styles.kbdSlash}>/</span>
            </>
          )}
          <kbd className={styles.kbdCmd}>
            <CommandIcon />
          </kbd>
          <span className={styles.kbdK}>K</span>
        </span>
      </label>

      <div className={styles.right}>
        <button type="button" className={styles.bell} aria-label="Notifications">
          <BellIcon />
          <span className={styles.bellDot} />
        </button>
        <span className={styles.divider} />
        <div className={styles.user}>
          <span className={styles.avatar}>
            <Image src="/avatar.png" alt="" width={30} height={30} priority />
          </span>
          <span className={styles.userText}>
            <span className={styles.userName}>Yash Manocha</span>
            <span className={styles.userRole}>Sales Lead</span>
          </span>
        </div>
      </div>
    </header>
  );
}
