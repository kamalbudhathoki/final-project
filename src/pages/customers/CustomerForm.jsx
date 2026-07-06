import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, User } from 'lucide-react';
import { customers, branches } from '../../data/mockData';
import toast from 'react-hot-toast';

export default function CustomerForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id && id !== 'new';
  const existing = customers.find(c => c.id === id);

  const [form, setForm] = useState({
    name: existing?.name || '',
    phone: existing?.phone || '',
    email: existing?.email || '',
    gender: existing?.gender || 'Male',
    dob: existing?.dob || '',
    citizenshipNo: existing?.citizenshipNo || '',
    address: existing?.address || '',
    branch: existing?.branch || branches[0]?.name || '',
    whatsapp: existing?.whatsapp || '',
    smsEnabled: existing?.smsEnabled ?? true,
  });

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(isEdit ? 'Customer updated successfully!' : 'Customer registered successfully!');
    navigate('/customers');
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
          <button className="btn btn-outline btn-icon" onClick={() => navigate('/customers')}><ArrowLeft size={16} /></button>
          <div>
            <h1 className="page-title">{isEdit ? 'Edit Customer' : 'Register New Customer'}</h1>
            <p className="page-subtitle">{isEdit ? `Editing ${existing?.name}` : 'Complete KYC registration form'}</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="card mb-5">
          <h3 className="card-title mb-5">Personal Details</h3>
          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input className="form-input" placeholder="Full legal name" value={form.name} onChange={set('name')} required id="input-fullname" />
            </div>
            <div className="form-group">
              <label className="form-label">Gender *</label>
              <select className="form-select" value={form.gender} onChange={set('gender')} id="select-gender">
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Date of Birth *</label>
              <input type="date" className="form-input" value={form.dob} onChange={set('dob')} required id="input-dob" />
            </div>
            <div className="form-group">
              <label className="form-label">Citizenship Number *</label>
              <input className="form-input" placeholder="e.g. KS-123456" value={form.citizenshipNo} onChange={set('citizenshipNo')} required id="input-citizenship" />
            </div>
          </div>
        </div>

        <div className="card mb-5">
          <h3 className="card-title mb-5">Contact & Address</h3>
          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label">Phone Number *</label>
              <input className="form-input" placeholder="98XXXXXXXX" value={form.phone} onChange={set('phone')} required id="input-phone" />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" placeholder="Optional" value={form.email} onChange={set('email')} id="input-email" />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Address *</label>
              <input className="form-input" placeholder="Municipality, District, Province" value={form.address} onChange={set('address')} required id="input-address" />
            </div>
          </div>
        </div>

        <div className="card mb-5">
          <h3 className="card-title mb-5">Banking & Communication</h3>
          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label">Branch *</label>
              <select className="form-select" value={form.branch} onChange={set('branch')} id="select-branch">
                {branches.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">WhatsApp Number</label>
              <input className="form-input" placeholder="Leave empty if not available" value={form.whatsapp} onChange={set('whatsapp')} id="input-whatsapp" />
            </div>
          </div>
          <div style={{ marginTop: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <input
              type="checkbox"
              id="check-sms"
              checked={form.smsEnabled}
              onChange={set('smsEnabled')}
              style={{ width: 16, height: 16, accentColor: 'var(--blue-primary)' }}
            />
            <label htmlFor="check-sms" style={{ fontSize: 14, color: 'var(--text-secondary)', cursor: 'pointer' }}>
              Enable SMS Banking for this customer
            </label>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-outline" onClick={() => navigate('/customers')}>Cancel</button>
          <button type="submit" className="btn btn-primary" id="btn-save-customer">
            <Save size={15} /> {isEdit ? 'Update Customer' : 'Register Customer'}
          </button>
        </div>
      </form>
    </div>
  );
}
