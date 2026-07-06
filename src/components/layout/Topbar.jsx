import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, LogOut, ChevronRight, Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useOffline } from '../../context/OfflineContext';
import { formatDate } from '../../utils/formatters';

const BREADCRUMB_MAP = {
  '/dashboard': 'Dashboard',
  '/customers': 'Customers',
  '/accounts': 'Accounts',
  '/transactions': 'Transactions',
  '/loans': 'Loans',
  '/reports': 'Reports',
  '/sms-banking': 'SMS Banking',
  '/whatsapp': 'WhatsApp Banking',
  '/offline-sync': 'Offline & Sync',
  '/branches': 'Branch Management',
  '/users': 'User Management',
  '/settings': 'System Settings',
};

const NOTIFICATIONS = [
  { id: 1, icon: '💰', text: 'New loan application from Laxmi Shrestha', time: '5m ago', unread: true },
  { id: 2, icon: '✅', text: 'Sync completed — 2 records uploaded', time: '12m ago', unread: true },
  { id: 3, icon: '📱', text: 'SMS sent to 9841100001 (BAL query)', time: '1h ago', unread: false },
];

export default function Topbar({ collapsed }) {
  const { currentUser, logout } = useAuth();
  const { isOnline, pendingCount, isSyncing, triggerSync } = useOffline();
  const location = useLocation();
  const [showNotif, setShowNotif] = useState(false);
  const notifRef = useRef(null);
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });

  const currentPage = BREADCRUMB_MAP[location.pathname] || location.pathname.slice(1);

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotif(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const unreadCount = NOTIFICATIONS.filter(n => n.unread).length;

  return (
    <header className={`topbar ${collapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Breadcrumb */}
      <div className="topbar-breadcrumb">
        <span>Sahara Bank</span>
        <ChevronRight size={14} />
        <span className="current">{currentPage}</span>
      </div>

      {/* Right section */}
      <div className="topbar-right">
        <span className="topbar-date">{today}</span>

        {/* Online status */}
        <div className={`online-badge ${isOnline ? 'online' : 'offline'}`}>
          <span className="dot" />
          {isOnline ? 'Online' : 'Offline'}
          {pendingCount > 0 && isOnline && (
            <span style={{ fontSize: '10px', marginLeft: '2px' }}>({pendingCount} pending)</span>
          )}
        </div>

        {/* Sync button */}
        {isOnline && pendingCount > 0 && (
          <button className="icon-btn" onClick={triggerSync} title="Sync now">
            <RefreshCw size={15} className={isSyncing ? 'spinning' : ''} />
          </button>
        )}

        {/* Notifications */}
        <div style={{ position: 'relative' }} ref={notifRef}>
          <button
            className="icon-btn"
            onClick={() => setShowNotif(v => !v)}
            title="Notifications"
            id="btn-notifications"
          >
            <Bell size={16} />
            {unreadCount > 0 && <span className="badge-dot" />}
          </button>
          {showNotif && (
            <div className="notif-panel">
              <div className="modal-header" style={{ padding: '12px 16px' }}>
                <span className="card-title" style={{ fontSize: '14px' }}>Notifications</span>
                <span className="badge badge-info">{unreadCount} new</span>
              </div>
              {NOTIFICATIONS.map(n => (
                <div key={n.id} className="notif-item">
                  <span style={{ fontSize: '18px' }}>{n.icon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '12px', color: n.unread ? 'var(--text-primary)' : 'var(--text-muted)', marginBottom: '2px' }}>
                      {n.text}
                    </p>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{n.time}</span>
                  </div>
                  {n.unread && <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--blue-primary)', flexShrink: 0, marginTop: 4 }} />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Logout */}
        <button className="btn btn-outline btn-sm" onClick={logout} id="btn-logout">
          <LogOut size={14} />
          Logout
        </button>
      </div>
    </header>
  );
}
