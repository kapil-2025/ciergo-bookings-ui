'use client';

import type { ComponentType, SVGProps } from 'react';
import {
  AddressBookIcon,
  BooksIcon,
  CashIcon,
  ChevronRightIcon,
  FileReportIcon,
  GraphIcon,
  LayoutDashboardIcon,
  LayoutSidebarIcon,
  LogoIcon,
  LuggageIcon,
  OperationsIcon,
  SettingsIcon,
} from '@/components/icons';
import styles from './Sidebar.module.css';

type NavItem = {
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  hasChildren?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboardIcon },
  { label: 'Sales', icon: GraphIcon, hasChildren: true },
  { label: 'Operations', icon: OperationsIcon },
  { label: 'My Bookings', icon: LuggageIcon },
  { label: 'Library', icon: BooksIcon },
  { label: 'Finance', icon: CashIcon, hasChildren: true },
  { label: 'Directory', icon: AddressBookIcon, hasChildren: true },
  { label: 'Reports', icon: FileReportIcon },
];

function NavRow({ item }: { item: NavItem }) {
  const Icon = item.icon;
  return (
    <button type="button" className={styles.item}>
      <span className={styles.icon}>
        <Icon />
      </span>
      <span className={styles.label}>{item.label}</span>
      {item.hasChildren && (
        <span className={styles.chevron}>
          <ChevronRightIcon />
        </span>
      )}
    </button>
  );
}

type SidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
};

export function Sidebar({ collapsed, onToggle }: SidebarProps) {

  return (
    <aside className={styles.sidebar} data-collapsed={collapsed || undefined}>
      <div className={styles.header}>
        <LogoIcon className={styles.logo} aria-label="ciergo" />
        <button
          type="button"
          className={styles.toggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={onToggle}
        >
          <LayoutSidebarIcon />
        </button>
      </div>

      <nav className={styles.nav} aria-label="Main">
        {NAV_ITEMS.map((item) => (
          <NavRow key={item.label} item={item} />
        ))}
      </nav>

      <div className={styles.footer}>
        <NavRow item={{ label: 'Settings', icon: SettingsIcon, hasChildren: true }} />
      </div>
    </aside>
  );
}
