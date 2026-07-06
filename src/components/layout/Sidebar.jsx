import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, Wallet, ArrowLeftRight, CreditCard,
  BarChart3, MessageSquare, MessageCircle, WifiOff, Building2,
  Settings, UserCog, ChevronLeft, ChevronRight, Landmark
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../data/mockData';

const NAV_CONFIG = [
  {
    group: 'Main',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.STAFF] },
    ]
  },
  {
    group: 'Banking',
    items: [
      { label: 'Customers', icon: Users, path: '/customers', roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.STAFF] },
      { label: 'Accounts', icon: Wallet, path: '/accounts', roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.STAFF] },
      { label: 'Transactions', icon: ArrowLeftRight, path: '/transactions', roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.STAFF] },
      { label: 'Loans', icon: CreditCard, path: '/loans', roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.STAFF] },
    ]
  },
  {
    group: 'Reports',
    items: [
      { label: 'Reports', icon: BarChart3, path: '/reports', roles: [ROLES.ADMIN, ROLES.MANAGER] },
    ]
  },
  {
    group: 'Rural Features',
    items: [
      { label: 'SMS Banking', icon: MessageSquare, path: '/sms-banking', roles: [ROLES.ADMIN, ROLES.MANAGER] },
      { label: 'WhatsApp Banking', icon: MessageCircle, path: '/whatsapp', roles: [ROLES.ADMIN, ROLES.MANAGER] },
      { label: 'Offline & Sync', icon: WifiOff, path: '/offline-sync', roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.STAFF] },
    ]
  },
  {
    group: 'Administration',
    items: [
      { label: 'Branches', icon: Building2, path: '/branches', roles: [ROLES.ADMIN] },
      { label: 'Users', icon: UserCog, path: '/users', roles: [ROLES.ADMIN] },
      { label: 'Settings', icon: Settings, path: '/settings', roles: [ROLES.ADMIN] },
    ]
  },
];

export default function Sidebar({ collapsed, onToggle }) {
  const { currentUser } = useAuth();
  const location = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 50);
  }, []);

  const getInitials = (name) =>
    name?.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() || '??';

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${visible ? 'animate-fade-in' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <Landmark size={20} color="white" />
        </div>
        {!collapsed && (
          <div className="sidebar-logo-text">
            <h1>Sahara Bank</h1>
            <span>Rural Banking Platform</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {NAV_CONFIG.map((group) => {
          const visibleItems = group.items.filter(
            item => item.roles.includes(currentUser?.role)
          );
          if (!visibleItems.length) return null;

          return (
            <div key={group.group} className="nav-group">
              {!collapsed && (
                <div className="nav-group-label">{group.group}</div>
              )}
              {visibleItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `nav-item ${isActive ? 'active' : ''}`
                  }
                  title={collapsed ? item.label : undefined}
                >
                  <span className="nav-icon">
                    <item.icon size={17} />
                  </span>
                  {!collapsed && item.label}
                </NavLink>
              ))}
            </div>
          );
        })}
      </nav>

      {/* User + Collapse */}
      <div className="sidebar-footer">
        {!collapsed && (
          <div className="sidebar-user">
            <div className={`sidebar-user-avatar`}>
              {getInitials(currentUser?.name)}
            </div>
            <div className="sidebar-user-info">
              <p>{currentUser?.name}</p>
              <span>{currentUser?.role}</span>
            </div>
          </div>
        )}
        <button
          onClick={onToggle}
          className="btn btn-ghost btn-sm"
          style={{ width: '100%', marginTop: collapsed ? 0 : '12px', justifyContent: collapsed ? 'center' : 'flex-end' }}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </aside>
  );
}
