import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Eye, ArrowDownCircle, ArrowUpCircle, TrendingUp, X } from 'lucide-react';
import { accounts, customers } from '../../data/mockData';
import { formatCurrency, statusColor } from '../../utils/formatters';
import toast from 'react-hot-toast';

const TYPE_COLORS = { Savings: 'badge-info', Current: 'badge-purple', 'Fixed Deposit': 'badge-warning' };

function TransactionModal({ account, type, onClose }) {
  const [amount, setAmount] = useState('');
  const [remarks, setRemarks] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error('Enter a valid amount');
      return;
    }
    toast.success(`${type} of ${formatCurrency(Number(amount))} processed for ${account.accountNo}`);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-sm" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title" style={{ color: type === 'Deposit' ? 'var(--emerald)' : 'var(--red-light)' }}>
            {type === 'Deposit' ? <ArrowDownCircle size={18} style={{ display: 'inline', marginRight: 8 }} /> : <ArrowUpCircle size={18} style={{ display: 'inline', marginRight: 8 }} />}
            {type}
          </h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="info-box info mb-4">
              <div>
                <p style={{ fontWeight: 600 }}>{account.accountNo}</p>
                <p style={{ fontSize: 12, marginTop: 2 }}>Current Balance: <strong>{formatCurrency(account.balance)}</strong></p>
              </div>
            </div>
            <div className="form-group mb-4">
              <label className="form-label">Amount (NPR) *</label>
              <input
                id="input-txn-amount"
                type="number"
                min="1"
                className="form-input"
                placeholder="Enter amount"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                required
                autoFocus
              />
            </div>
            <div className="form-group">
              <label className="form-label">Remarks</label>
              <input className="form-input" placeholder="Optional remarks" value={remarks} onChange={e => setRemarks(e.target.value)} id="input-txn-remarks" />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className={`btn ${type === 'Deposit' ? 'btn-success' : 'btn-danger'}`} id="btn-confirm-txn">
              Confirm {type}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AccountList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [modal, setModal] = useState(null); // { account, type }

  const filtered = accounts.filter(a => {
    const match = a.accountNo.toLowerCase().includes(search.toLowerCase()) ||
      a.customerName.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'all' || a.type === typeFilter;
    return match && matchType;
  });

  const totalBalance = accounts.reduce((s, a) => s + a.balance, 0);
  const activeCount = accounts.filter(a => a.status === 'active').length;

  return (
    <div className="animate-fade-in">
      {modal && <TransactionModal account={modal.account} type={modal.type} onClose={() => setModal(null)} />}

      <div className="page-header">
        <div>
          <h1 className="page-title">Accounts</h1>
          <p className="page-subtitle">{activeCount} active accounts • Total balance {formatCurrency(totalBalance)}</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/accounts/new')} id="btn-open-account">
          <Plus size={15} /> Open Account
        </button>
      </div>

      {/* Summary Cards */}
      <div className="stat-cards-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 'var(--space-5)' }}>
        {['Savings', 'Current', 'Fixed Deposit'].map(type => {
          const group = accounts.filter(a => a.type === type);
          const total = group.reduce((s, a) => s + a.balance, 0);
          return (
            <div key={type} className="stat-card" style={{ '--card-accent': type === 'Savings' ? '#2563EB' : type === 'Current' ? '#8B5CF6' : '#F59E0B' }}>
              <div className="stat-card-value" style={{ fontSize: 20 }}>{formatCurrency(total)}</div>
              <div className="stat-card-label">{type} ({group.length} accounts)</div>
            </div>
          );
        })}
      </div>

      <div className="filters-row">
        <div className="search-box">
          <Search size={15} className="search-icon" />
          <input id="search-accounts" className="form-input" placeholder="Search by account no. or customer name..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select id="filter-type" className="form-select" style={{ width: 160 }} value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          <option value="all">All Types</option>
          <option value="Savings">Savings</option>
          <option value="Current">Current</option>
          <option value="Fixed Deposit">Fixed Deposit</option>
        </select>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Account No.</th>
                <th>Customer</th>
                <th>Type</th>
                <th>Balance</th>
                <th>Interest Rate</th>
                <th>Branch</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(acc => (
                <tr key={acc.id}>
                  <td className="td-mono">{acc.accountNo}</td>
                  <td className="td-primary">{acc.customerName}</td>
                  <td><span className={`badge ${TYPE_COLORS[acc.type] || 'badge-neutral'}`}>{acc.type}</span></td>
                  <td className="td-amount credit">{formatCurrency(acc.balance)}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{acc.interestRate}% p.a.</td>
                  <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{acc.branch}</td>
                  <td><span className={`badge badge-${statusColor(acc.status)}`}><span className="badge-dot" />{acc.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn btn-outline btn-sm btn-icon" onClick={() => navigate(`/accounts/${acc.id}`)} title="View" id={`btn-view-acc-${acc.id}`}><Eye size={12} /></button>
                      <button className="btn btn-success btn-sm btn-icon" onClick={() => setModal({ account: acc, type: 'Deposit' })} title="Deposit" id={`btn-deposit-${acc.id}`}><ArrowDownCircle size={12} /></button>
                      <button className="btn btn-danger btn-sm btn-icon" onClick={() => setModal({ account: acc, type: 'Withdrawal' })} title="Withdraw" id={`btn-withdraw-${acc.id}`}><ArrowUpCircle size={12} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty-state"><div className="empty-state-icon"><Search size={22} /></div><h3>No accounts found</h3></div>
          )}
        </div>
      </div>
    </div>
  );
}
