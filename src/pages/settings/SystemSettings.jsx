import React from 'react';
import { Save, Shield, Smartphone, Globe, Building, Bell } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SystemSettings() {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Settings saved successfully');
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">System Settings</h1>
          <p className="page-subtitle">Configure global platform parameters</p>
        </div>
      </div>

      <div className="grid-1-2">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button className="btn btn-outline" style={{ justifyContent: 'flex-start' }}><Building size={16} /> Institution Details</button>
          <button className="btn btn-primary" style={{ justifyContent: 'flex-start' }}><Smartphone size={16} /> SMS & WhatsApp API</button>
          <button className="btn btn-outline" style={{ justifyContent: 'flex-start' }}><Globe size={16} /> Regional & Currency</button>
          <button className="btn btn-outline" style={{ justifyContent: 'flex-start' }}><Shield size={16} /> Security & Passwords</button>
          <button className="btn btn-outline" style={{ justifyContent: 'flex-start' }}><Bell size={16} /> Notifications</button>
        </div>

        <div className="card">
          <h3 className="card-title mb-5">SMS & WhatsApp API Configuration</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-4">
              <label className="form-label">SMS Gateway Provider</label>
              <select className="form-select">
                <option>Nepal Telecom (NTC)</option>
                <option>Ncell</option>
                <option>Sparrow SMS</option>
              </select>
            </div>
            
            <div className="form-grid-2 mb-4">
              <div className="form-group">
                <label className="form-label">SMS API Key</label>
                <input className="form-input" type="password" defaultValue="************************" />
              </div>
              <div className="form-group">
                <label className="form-label">Sender ID</label>
                <input className="form-input" defaultValue="SAHARA" />
              </div>
            </div>

            <div className="divider" />

            <div className="form-group mb-4">
              <label className="form-label">WhatsApp Business Number</label>
              <input className="form-input" defaultValue="+9779800000000" />
            </div>

            <div className="form-grid-2 mb-5">
              <div className="form-group">
                <label className="form-label">WhatsApp Cloud API Token</label>
                <input className="form-input" type="password" defaultValue="************************" />
              </div>
              <div className="form-group">
                <label className="form-label">Webhook Verify Token</label>
                <input className="form-input" type="password" defaultValue="sahara_webhook_secret_123" />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary">
                <Save size={15} /> Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
