import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Download, Eye, Printer } from 'lucide-react';
import { transactions } from '../../data/mockData';
import { formatCurrency, statusColor } from '../../utils/formatters';
import toast from 'react-hot-toast';

const TXN_TYPE_COLORS = {
  'Deposit': 'badge-success',
  'Withdrawal': 'badge-danger',
  'Transfer': 'badge-info',
  'Interest Credit': 'badge-purple',
};

export default function TransactionList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const filtered = transactions.filter(t => {
    const matchSearch = t.txnNo.toLowerCase().includes(search.toLowerCase()) ||
      t.customerName.toLowerCase().includes(search.toLowerCase()) ||
      t.accountNo.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'all' || t.type === typeFilter;
    const matchFrom = !dateFrom || t.date >= dateFrom;
    const matchTo = !dateTo || t.date <= dateTo;
    return matchSearch && matchType && matchFrom && matchTo;
  });

  const totalDeposits = filtered.filter(t => t.type === 'Deposit' || t.type === 'Interest Credit').reduce((s, t) => s + t.amount, 0);
  const totalWithdrawals = filtered.filter(t => t.type === 'Withdrawal').reduce((s, t) => s + t.amount, 0);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">{filtered.length} records</p>
        </div>
        <button className="btn btn-outline" onClick={() => toast.success('Report downloaded')} id="btn-export-txns">
          <Download size={14} /> Export
        </button>
      </div>

      {/* Summary */}
      <div className="stat-cards-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 'var(--space-5)' }}>
        <div className="stat-card" style={{ '--card-accent': '#10B981' }}>
          <div className="stat-card-value" style={{ fontSize: 20, color: 'var(--emerald)' }}>{formatCurrency(totalDeposits)}</div>
          <div className="stat-card-label">Total Deposits</div>
        </div>
        <div className="stat-card" style={{ '--card-accent': '#EF4444' }}>
          <div className="stat-card-value" style={{ fontSize: 20, color: 'var(--red-light)' }}>{formatCurrency(totalWithdrawals)}</div>
          <div className="stat-card-label">Total Withdrawals</div>
        </div>
        <div className="stat-card" style={{ '--card-accent': '#2563EB' }}>
          <div className="stat-card-value" style={{ fontSize: 20 }}>{filtered.length}</div>
          <div className="stat-card-label">Transactions</div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-row">
        <div className="search-box">
          <Search size={15} className="search-icon" />
          <input id="search-txns" className="form-input" placeholder="Search by txn no., customer, or account..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select id="filter-txn-type" className="form-select" style={{ width: 160 }} value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          <option value="all">All Types</option>
          <option>Deposit</option>
          <option>Withdrawal</option>
          <option>Transfer</option>
          <option>Interest Credit</option>
        </select>
        <input type="date" className="form-input" style={{ width: 150 }} value={dateFrom} onChange={e => setDateFrom(e.target.value)} id="filter-date-from" title="From date" />
        <input type="date" className="form-input" style={{ width: 150 }} value={dateTo} onChange={e => setDateTo(e.target.value)} id="filter-date-to" title="To date" />
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Txn No.</th>
                <th>Customer</th>
                <th>Account</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Balance After</th>
                <th>Date & Time</th>
                <th>Branch</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id}>
                  <td className="td-mono">{t.txnNo}</td>
                  <td className="td-primary">{t.customerName}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text-accent)' }}>{t.accountNo}</td>
                  <td><span className={`badge ${TXN_TYPE_COLORS[t.type] || 'badge-neutral'}`}>{t.type}</span></td>
                  <td className={`td-amount ${t.type === 'Withdrawal' ? 'debit' : 'credit'}`}>
                    {t.type === 'Withdrawal' ? '−' : '+'}{formatCurrency(t.amount)}
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{formatCurrency(t.balance)}</td>
                  <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.date} {t.time}</td>
                  <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.branch}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button
                        className="btn btn-outline btn-sm btn-icon"
                        onClick={() => navigate(`/transactions/${t.id}`)}
                        title="View receipt"
                        id={`btn-view-txn-${t.id}`}
                      >
                        <Eye size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty-state"><div className="empty-state-icon"><Search size={22} /></div><h3>No transactions match your filters</h3></div>
          )}
        </div>
      </div>
    </div>
  );
}
