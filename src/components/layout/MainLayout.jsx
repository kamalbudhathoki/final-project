import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useOffline } from '../../context/OfflineContext';
import { WifiOff } from 'lucide-react';

export default function MainLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const { isOnline, pendingCount } = useOffline();

  return (
    <div className="app-layout">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(v => !v)} />
      <div className={`main-content ${collapsed ? 'sidebar-collapsed' : ''}`}>
        <Topbar collapsed={collapsed} />
        {!isOnline && (
          <div className={`offline-banner ${collapsed ? 'sidebar-collapsed' : ''}`}>
            <WifiOff size={14} />
            <strong>You are offline.</strong>
            {pendingCount > 0
              ? ` ${pendingCount} operations queued for sync when connection is restored.`
              : ' Working in offline mode. Data will sync automatically when connected.'}
          </div>
        )}
        <div className="page-container" style={{ marginTop: !isOnline ? 'calc(var(--topbar-height) + 38px)' : undefined }}>
          {children}
        </div>
      </div>
    </div>
  );
}
