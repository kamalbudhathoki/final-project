import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { customers, branches } from '../../data/mockData';
import toast from 'react-hot-toast';

export default function AccountForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    customerId: '',
    type: 'Savings',
    branch: branches[0]?.name || '',
    initialDeposit: '',
  });

  const set = f => e => setForm(prev => ({ ...prev, [f]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Account opened successfully!');
    navigate('/accounts');
  };

  const interestRates = { Savings: 6.0, Current: 2.0, 'Fixed Deposit': 10.5 };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
          <button className="btn btn-outline btn-icon" onClick={() => navigate('/accounts')}><ArrowLeft size={16} /></button>
          <div>
            <h1 className="page-title">Open New Account</h1>
            <p className="page-subtitle">Create a new bank account for a customer</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="card mb-5">
          <h3 className="card-title mb-5">Account Details</h3>
          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label">Customer *</label>
              <select className="form-select" value={form.customerId} onChange={set('customerId')} required id="select-customer">
                <option value="">Select customer...</option>
                {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.id})</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Account Type *</label>
              <select className="form-select" value={form.type} onChange={set('type')} id="select-account-type">
                <option>Savings</option>
                <option>Current</option>
                <option>Fixed Deposit</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Branch *</label>
              <select className="form-select" value={form.branch} onChange={set('branch')} id="select-branch">
                {branches.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Initial Deposit (NPR)</label>
              <input type="number" min="0" className="form-input" placeholder="0" value={form.initialDeposit} onChange={set('initialDeposit')} id="input-initial-deposit" />
            </div>
          </div>

          <div className="info-box info mt-4">
            <div>
              <p style={{ fontWeight: 600 }}>Interest Rate: {interestRates[form.type]}% per annum</p>
              <p style={{ fontSize: 12, marginTop: 2, opacity: 0.8 }}>
                {form.type === 'Savings' && 'Interest credited quarterly'}
                {form.type === 'Current' && 'Operational account, low interest'}
                {form.type === 'Fixed Deposit' && 'Locked deposit with premium interest'}
              </p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-outline" onClick={() => navigate('/accounts')}>Cancel</button>
          <button type="submit" className="btn btn-primary" id="btn-open-account-submit">
            <Save size={15} /> Open Account
          </button>
        </div>
      </form>
    </div>
  );
}
