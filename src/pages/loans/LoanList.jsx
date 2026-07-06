import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Eye, CheckCircle, XCircle, Clock, CreditCard } from 'lucide-react';
import { loans } from '../../data/mockData';
import { formatCurrency, formatDate, statusColor, calcLoanProgress } from '../../utils/formatters';

const STATUS_TABS = ['all', 'pending', 'active', 'closed', 'rejected'];

export default function LoanList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const types = [...new Set(loans.map(l => l.type))];

  const filtered = loans.filter(l => {
    const matchSearch = l.loanNo.toLowerCase().includes(search.toLowerCase()) ||
      l.customerName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === 'all' || l.status === status;
    const matchType = typeFilter === 'all' || l.type === typeFilter;
    return matchSearch && matchStatus && matchType;
  });

  const pending = loans.filter(l => l.status === 'pending').length;
  const active = loans.filter(l => l.status === 'active').length;
  const totalOutstanding = loans.filter(l => l.status === 'active').reduce((s, l) => s + l.outstanding, 0);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Loans</h1>
          <p className="page-subtitle">{loans.length} total applications</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/loans/new')} id="btn-apply-loan">
          <Plus size={15} /> Apply for Loan
        </button>
      </div>

      {/* Summary */}
      <div className="stat-cards-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="stat-card" style={{ '--card-accent': '#F59E0B' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Clock size={16} color="#F59E0B" />
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Pending</span>
          </div>
          <div className="stat-card-value">{pending}</div>
          <div className="stat-card-label">Awaiting Approval</div>
        </div>
        <div className="stat-card" style={{ '--card-accent': '#10B981' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <CheckCircle size={16} color="#10B981" />
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Active</span>
          </div>
          <div className="stat-card-value">{active}</div>
          <div className="stat-card-label">Active Loans</div>
        </div>
        <div className="stat-card" style={{ '--card-accent': '#8B5CF6' }}>
          <div className="stat-card-value" style={{ fontSize: 20 }}>{formatCurrency(totalOutstanding)}</div>
          <div className="stat-card-label">Total Outstanding</div>
        </div>
        <div className="stat-card" style={{ '--card-accent': '#2563EB' }}>
          <div className="stat-card-value">{loans.filter(l => l.status === 'closed').length}</div>
          <div className="stat-card-label">Closed Loans</div>
        </div>
      </div>

      {/* Tabs + Filters */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
        <div className="tabs">
          {STATUS_TABS.map(s => (
            <button key={s} className={`tab ${status === s ? 'active' : ''}`} onClick={() => setStatus(s)} id={`tab-loans-${s}`}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
              {s !== 'all' && <span style={{ marginLeft: 4, fontSize: 10 }}>({loans.filter(l => l.status === s).length})</span>}
            </button>
          ))}
        </div>
        <div className="filters-row" style={{ margin: 0 }}>
          <div className="search-box">
            <Search size={15} className="search-icon" />
            <input id="search-loans" className="form-input" placeholder="Search loans..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select id="filter-loan-type" className="form-select" style={{ width: 160 }} value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
            <option value="all">All Types</option>
            {types.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Loan No.</th>
                <th>Customer</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Outstanding</th>
                <th>Progress</th>
                <th>Next EMI</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(l => {
                const progress = calcLoanProgress(l.paidEmis, l.totalEmis);
                return (
                  <tr key={l.id}>
                    <td className="td-mono">{l.loanNo}</td>
                    <td className="td-primary">{l.customerName}</td>
                    <td>
                      <span className={`badge ${l.type === 'Agriculture' ? 'badge-success' : l.type === 'Business' ? 'badge-info' : l.type === 'Housing' ? 'badge-warning' : 'badge-purple'}`}>
                        {l.type}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{formatCurrency(l.amount)}</td>
                    <td style={{ color: l.outstanding > 0 ? 'var(--gold)' : 'var(--emerald)', fontWeight: 600 }}>
                      {formatCurrency(l.outstanding)}
                    </td>
                    <td style={{ minWidth: 120 }}>
                      {l.status === 'active' ? (
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>
                            <span>{l.paidEmis}/{l.totalEmis} EMIs</span>
                            <span>{progress}%</span>
                          </div>
                          <div className="progress-bar">
                            <div className="progress-fill success" style={{ width: `${progress}%` }} />
                          </div>
                        </div>
                      ) : '—'}
                    </td>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{l.nextEmiDate ? formatDate(l.nextEmiDate) : '—'}</td>
                    <td>
                      <span className={`badge badge-${statusColor(l.status)}`}>
                        <span className="badge-dot" />{l.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-outline btn-sm btn-icon"
                        onClick={() => navigate(`/loans/${l.id}`)}
                        title="View loan"
                        id={`btn-view-loan-${l.id}`}
                      >
                        <Eye size={12} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon"><CreditCard size={22} /></div>
              <h3>No loans found</h3>
              <p>Adjust your filters or apply for a new loan</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
