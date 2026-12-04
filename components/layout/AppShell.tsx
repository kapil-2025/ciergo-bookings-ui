'use client';

import { useState, type ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import styles from './AppShell.module.css';

type AppShellProps = {
  /** Show the "Ctrl" key hint in the command search (hidden in the selection frames of the design). */
  showCtrlHint?: boolean;
  children: ReactNode;
};

export function AppShell({ showCtrlHint = true, children }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={styles.shell} data-collapsed={collapsed || undefined}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <main className={styles.main}>
        <TopBar showCtrlHint={showCtrlHint} />
        {children}
      </main>
    </div>
  );
}
