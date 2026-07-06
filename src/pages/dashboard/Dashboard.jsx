import React from 'react';
import {
  Users, Wallet, ArrowLeftRight, CreditCard, TrendingUp,
  Building2, AlertCircle, CheckCircle, Clock, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import {
  customers, accounts, transactions, loans, branches,
  monthlyTransactionData, loanPortfolioData, branchPerformanceData
} from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { ROLES } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-strong)', borderRadius: 8, padding: '10px 14px' }}>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ fontSize: 12, color: p.color, fontWeight: 600 }}>
            {p.name}: {formatCurrency(p.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const StatCard = ({ label, value, icon: Icon, color, iconBg, trend }) => (
  <div className="stat-card" style={{ '--card-accent': color, '--icon-bg': iconBg }}>
    <div className="stat-card-top">
      <div className="stat-card-icon">
        <Icon size={20} color={color} />
      </div>
      {trend && <span className={`stat-card-trend ${trend.startsWith('+') ? 'up' : 'down'}`}>{trend}</span>}
    </div>
    <div className="stat-card-value">{value}</div>
    <div className="stat-card-label">{label}</div>
  </div>
);

export default function Dashboard() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const isAdmin = currentUser?.role === ROLES.ADMIN;
  const isManager = currentUser?.role === ROLES.MANAGER;
  const isStaff = currentUser?.role === ROLES.STAFF;

  const totalBalance = accounts.reduce((s, a) => s + a.balance, 0);
  const activeLoans = loans.filter(l => l.status === 'active');
  const pendingLoans = loans.filter(l => l.status === 'pending');
  const totalOutstanding = activeLoans.reduce((s, l) => s + l.outstanding, 0);

  const recentTxns = transactions.slice(0, 6);

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'},&nbsp;
            {currentUser?.name?.split(' ')[0]} 👋
          </h1>
          <p className="page-subtitle">{currentUser?.branch} • {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}</p>
        </div>
        {(isAdmin || isManager) && (
          <button className="btn btn-primary" onClick={() => navigate('/customers/new')} id="btn-new-customer">
            + New Customer
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="stat-cards-grid">
        <StatCard
          label="Total Customers"
          value={customers.length.toLocaleString()}
          icon={Users}
          color="#2563EB"
          iconBg="rgba(37,99,235,0.15)"
          trend="+12%"
        />
        <StatCard
          label="Total Accounts"
          value={accounts.length.toLocaleString()}
          icon={Wallet}
          color="#10B981"
          iconBg="rgba(16,185,129,0.12)"
          trend="+8%"
        />
        <StatCard
          label="Total Balance"
          value={`NPR ${(totalBalance / 1000).toFixed(0)}K`}
          icon={TrendingUp}
          color="#F59E0B"
          iconBg="rgba(245,158,11,0.12)"
          trend="+15%"
        />
        <StatCard
          label="Active Loans"
          value={activeLoans.length}
          icon={CreditCard}
          color="#8B5CF6"
          iconBg="rgba(139,92,246,0.12)"
          trend="+5%"
        />
        {(isAdmin || isManager) && (
          <StatCard
            label="Today's Transactions"
            value={transactions.filter(t => t.date === '2024-06-28').length}
            icon={ArrowLeftRight}
            color="#06B6D4"
            iconBg="rgba(6,182,212,0.12)"
            trend="+3"
          />
        )}
        {isAdmin && (
          <StatCard
            label="Active Branches"
            value={branches.filter(b => b.status === 'active').length}
            icon={Building2}
            color="#F97316"
            iconBg="rgba(249,115,22,0.12)"
          />
        )}
      </div>

      {/* Charts Row */}
      <div className="grid-2 mb-6">
        {/* Transaction Volume */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Transaction Volume</h3>
              <p className="card-subtitle">Monthly deposits & withdrawals (NPR)</p>
            </div>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTransactionData}>
                <defs>
                  <linearGradient id="colorDep" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorWD" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} tickFormatter={v => `${v/1000}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="deposits" name="Deposits" stroke="#2563EB" strokeWidth={2} fill="url(#colorDep)" />
                <Area type="monotone" dataKey="withdrawals" name="Withdrawals" stroke="#10B981" strokeWidth={2} fill="url(#colorWD)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Loan Portfolio */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Loan Portfolio</h3>
              <p className="card-subtitle">Distribution by loan type</p>
            </div>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={loanPortfolioData} cx="50%" cy="45%" innerRadius={65} outerRadius={100} paddingAngle={3} dataKey="value">
                  {loanPortfolioData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-strong)', borderRadius: 8 }} />
                <Legend iconType="circle" formatter={(v) => <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid-2-1">
        {/* Recent Transactions */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Recent Transactions</h3>
              <p className="card-subtitle">Latest activity across all branches</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/transactions')}>
              View all <ChevronRight size={14} />
            </button>
          </div>
          <div className="activity-list">
            {recentTxns.map(txn => (
              <div key={txn.id} className="activity-item">
                <div
                  className="activity-icon"
                  style={{
                    background: txn.type === 'Deposit' || txn.type === 'Interest Credit'
                      ? 'rgba(16,185,129,0.12)'
                      : txn.type === 'Withdrawal'
                        ? 'rgba(239,68,68,0.1)'
                        : 'rgba(37,99,235,0.1)'
                  }}
                >
                  <ArrowLeftRight size={14}
                    color={txn.type === 'Deposit' || txn.type === 'Interest Credit' ? '#10B981'
                      : txn.type === 'Withdrawal' ? '#F87171' : '#2563EB'}
                  />
                </div>
                <div className="activity-text">
                  <p><strong style={{ color: 'var(--text-primary)' }}>{txn.customerName}</strong> — {txn.type}</p>
                  <span>{txn.accountNo} • {txn.branch} • {txn.date}</span>
                </div>
                <span
                  className="activity-amount"
                  style={{ color: txn.type === 'Withdrawal' ? 'var(--red-light)' : 'var(--emerald)' }}
                >
                  {txn.type === 'Withdrawal' ? '-' : '+'}{formatCurrency(txn.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Status Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          {/* Pending Actions */}
          <div className="card">
            <h3 className="card-title mb-4">Pending Actions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {pendingLoans.length > 0 && (
                <div className="info-box warning" style={{ cursor: 'pointer' }} onClick={() => navigate('/loans')}>
                  <Clock size={15} />
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 13 }}>{pendingLoans.length} Loan Application{pendingLoans.length > 1 ? 's' : ''}</p>
                    <span style={{ fontSize: 12, opacity: 0.8 }}>Awaiting review</span>
                  </div>
                </div>
              )}
              <div className="info-box info">
                <CheckCircle size={15} />
                <div>
                  <p style={{ fontWeight: 600, fontSize: 13 }}>2 Records Pending Sync</p>
                  <span style={{ fontSize: 12, opacity: 0.8 }}>Last sync: 5 min ago</span>
                </div>
              </div>
              <div className="info-box success">
                <CheckCircle size={15} />
                <div>
                  <p style={{ fontWeight: 600, fontSize: 13 }}>System Healthy</p>
                  <span style={{ fontSize: 12, opacity: 0.8 }}>All services operational</span>
                </div>
              </div>
            </div>
          </div>

          {/* Branch Snapshot */}
          {isAdmin && (
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Branch Snapshot</h3>
                <button className="btn btn-ghost btn-sm" onClick={() => navigate('/branches')}>View <ChevronRight size={13} /></button>
              </div>
              {branches.slice(0, 3).map(b => (
                <div key={b.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{b.name}</p>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{b.location}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--emerald)' }}>{b.customers} customers</p>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{b.loans} loans</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
