import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Eye, Edit2, Phone, Mail, Filter } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { formatDate, getInitials, statusColor } from '../../utils/formatters';

const AVATAR_COLORS = ['avatar-blue', 'avatar-emerald', 'avatar-gold', 'avatar-red'];

export default function CustomerList() {
  const { customers, loading } = useData();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [branchFilter, setBranchFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  if (loading) return <div>Loading customers...</div>;

  const branches = [...new Set(customers.map(c => c.branch))];

  const filtered = customers.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) || c.citizenshipNo.toLowerCase().includes(search.toLowerCase());
    const matchBranch = branchFilter === 'all' || c.branch === branchFilter;
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchSearch && matchBranch && matchStatus;
  });

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Customers</h1>
          <p className="page-subtitle">{customers.length} registered members</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/customers/new')} id="btn-add-customer">
          <Plus size={15} /> Add Customer
        </button>
      </div>

      {/* Filters */}
      <div className="filters-row">
        <div className="search-box">
          <Search size={15} className="search-icon" />
          <input
            id="search-customers"
            className="form-input"
            placeholder="Search by name, phone, or citizenship no..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select id="filter-branch" className="form-select" style={{ width: 180 }} value={branchFilter} onChange={e => setBranchFilter(e.target.value)}>
          <option value="all">All Branches</option>
          {branches.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
        <select id="filter-status" className="form-select" style={{ width: 140 }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <span style={{ fontSize: 13, color: 'var(--text-muted)', marginLeft: 'auto' }}>
          {filtered.length} of {customers.length} shown
        </span>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Branch</th>
                <th>Citizenship No.</th>
                <th>Join Date</th>
                <th>SMS</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className={`avatar avatar-sm ${AVATAR_COLORS[i % AVATAR_COLORS.length]}`}>
                        {getInitials(c.name)}
                      </div>
                      <div>
                        <p className="td-primary">{c.name}</p>
                        <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.id} • {c.gender}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Phone size={12} color="var(--text-muted)" />
                      {c.phone}
                    </div>
                  </td>
                  <td>{c.branch}</td>
                  <td className="td-mono">{c.citizenshipNo}</td>
                  <td>{formatDate(c.joinDate)}</td>
                  <td>
                    <span className={`badge ${c.smsEnabled ? 'badge-success' : 'badge-neutral'}`}>
                      {c.smsEnabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge-${statusColor(c.status)}`}>
                      <span className="badge-dot" />
                      {c.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        className="btn btn-outline btn-sm btn-icon"
                        onClick={() => navigate(`/customers/${c.id}`)}
                        title="View"
                        id={`btn-view-${c.id}`}
                      >
                        <Eye size={13} />
                      </button>
                      <button
                        className="btn btn-outline btn-sm btn-icon"
                        onClick={() => navigate(`/customers/${c.id}/edit`)}
                        title="Edit"
                        id={`btn-edit-${c.id}`}
                      >
                        <Edit2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon"><Search size={24} color="var(--text-muted)" /></div>
              <h3>No customers found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
