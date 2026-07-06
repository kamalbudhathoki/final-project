import React, { useState } from 'react';
import { MessageSquare, Send, CheckCircle, XCircle, Clock, Phone } from 'lucide-react';
import { smsLogs, customers } from '../../data/mockData';
import { formatDate, statusColor } from '../../utils/formatters';
import toast from 'react-hot-toast';

const SMS_COMMANDS = [
  { cmd: 'BAL {account_no}', desc: 'Check account balance', example: 'BAL SAV-001-0001' },
  { cmd: 'MINI {account_no}', desc: 'Last 5 transactions', example: 'MINI SAV-001-0001' },
  { cmd: 'LOAN {loan_no}', desc: 'Loan outstanding details', example: 'LOAN LN-2024-001' },
  { cmd: 'HELP', desc: 'List all available commands', example: 'HELP' },
];

export default function SMSBankingPanel() {
  const [simCmd, setSimCmd] = useState('');
  const [simPhone, setSimPhone] = useState('9841100001');
  const [simResult, setSimResult] = useState(null);

  const simulate = () => {
    const cmd = simCmd.trim().toUpperCase();
    const customer = customers.find(c => c.phone === simPhone);
    let response = '';

    if (!customer) {
      response = `Phone ${simPhone} is not registered. Contact your branch.`;
    } else if (cmd.startsWith('BAL')) {
      response = `Dear ${customer.name.split(' ')[0]}, Your A/C Available Balance: NPR 45,200.00. Date: ${new Date().toLocaleDateString()}. - Sahara Bank`;
    } else if (cmd.startsWith('MINI')) {
      response = `Mini Statement for ${customer.name.split(' ')[0]}: 1) +10,000 Dep 28Jun | 2) -3,000 WD 26Jun | 3) +15,000 Dep 24Jun. Bal: NPR 45,200. -Sahara`;
    } else if (cmd.startsWith('LOAN')) {
      response = `Loan Outstanding: NPR 72,000. Next EMI: NPR 4,707 on 20 Jul 2024. Contact: 061-520002. -Sahara Bank`;
    } else if (cmd === 'HELP') {
      response = `Sahara Bank SMS Commands: BAL <accno>, MINI <accno>, LOAN <loanno>. Support: 061-520002`;
    } else {
      response = `Invalid command. Send HELP for list of commands. -Sahara Bank`;
    }

    setSimResult({ cmd: simCmd, response, time: new Date().toLocaleTimeString() });
    toast.success('SMS simulated!');
  };

  const smsEnabled = customers.filter(c => c.smsEnabled).length;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">SMS Banking</h1>
          <p className="page-subtitle">Manage SMS banking services for rural customers</p>
        </div>
        <span className="badge badge-success" style={{ fontSize: 12, padding: '6px 14px' }}>
          <span className="badge-dot" /> Service Active
        </span>
      </div>

      {/* Stats */}
      <div className="stat-cards-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="stat-card" style={{ '--card-accent': '#10B981' }}>
          <div className="stat-card-value">{smsEnabled}</div>
          <div className="stat-card-label">SMS-Enabled Customers</div>
        </div>
        <div className="stat-card" style={{ '--card-accent': '#2563EB' }}>
          <div className="stat-card-value">{smsLogs.length}</div>
          <div className="stat-card-label">Total SMS Queries</div>
        </div>
        <div className="stat-card" style={{ '--card-accent': '#F59E0B' }}>
          <div className="stat-card-value">{smsLogs.filter(s => s.status === 'delivered').length}</div>
          <div className="stat-card-label">Delivered</div>
        </div>
        <div className="stat-card" style={{ '--card-accent': '#EF4444' }}>
          <div className="stat-card-value">{smsLogs.filter(s => s.status === 'failed').length}</div>
          <div className="stat-card-label">Failed</div>
        </div>
      </div>

      <div className="grid-2">
        {/* Simulator */}
        <div className="card">
          <h3 className="card-title mb-4">SMS Command Simulator</h3>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 'var(--space-4)' }}>
            Test SMS banking commands as a customer would send them.
          </p>
          <div className="form-group mb-3">
            <label className="form-label">Customer Phone</label>
            <div className="input-wrapper">
              <Phone size={14} className="input-icon" />
              <select className="form-select" style={{ paddingLeft: 36 }} value={simPhone} onChange={e => setSimPhone(e.target.value)} id="sim-phone">
                {customers.filter(c => c.smsEnabled).map(c => (
                  <option key={c.id} value={c.phone}>{c.phone} — {c.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-group mb-4">
            <label className="form-label">SMS Command</label>
            <input
              id="sim-command"
              className="form-input"
              placeholder="e.g. BAL SAV-001-0001"
              value={simCmd}
              onChange={e => setSimCmd(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && simulate()}
            />
          </div>
          <button className="btn btn-primary w-full" onClick={simulate} disabled={!simCmd.trim()} id="btn-simulate-sms" style={{ justifyContent: 'center' }}>
            <Send size={14} /> Send SMS
          </button>

          {simResult && (
            <div style={{ marginTop: 'var(--space-4)' }}>
              <div className="sms-terminal">
                <p><span style={{ color: 'var(--text-muted)', fontSize: 11 }}>From: {simPhone}</span></p>
                <p className="cmd">&gt; {simResult.cmd}</p>
                <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', margin: '8px 0' }} />
                <p style={{ color: 'var(--text-muted)', fontSize: 11 }}>Reply ({simResult.time}):</p>
                <p className="resp">{simResult.response}</p>
              </div>
            </div>
          )}
        </div>

        {/* Commands Reference */}
        <div className="card">
          <h3 className="card-title mb-4">Supported Commands</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {SMS_COMMANDS.map(cmd => (
              <div key={cmd.cmd} style={{
                padding: 'var(--space-4)',
                background: 'var(--bg-input)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-input)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <code style={{ fontSize: 13, fontWeight: 700, color: 'var(--gold)', background: 'rgba(245,158,11,0.1)', padding: '2px 8px', borderRadius: 4 }}>{cmd.cmd}</code>
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}>{cmd.desc}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>Example: <code style={{ color: 'var(--emerald)' }}>{cmd.example}</code></p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SMS Logs */}
      <div className="card mt-6">
        <div className="card-header">
          <h3 className="card-title">SMS Query Log</h3>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Recent activity</span>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr><th>Customer</th><th>Phone</th><th>Command Sent</th><th>Date & Time</th><th>Status</th></tr>
            </thead>
            <tbody>
              {smsLogs.map(s => (
                <tr key={s.id}>
                  <td className="td-primary">{s.customerName}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{s.phone}</td>
                  <td>
                    <code style={{ fontSize: 12, color: 'var(--gold)', background: 'rgba(245,158,11,0.08)', padding: '2px 8px', borderRadius: 4 }}>{s.command}</code>
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.date} {s.time}</td>
                  <td>
                    <span className={`badge badge-${statusColor(s.status)}`}>
                      {s.status === 'delivered' ? <CheckCircle size={10} /> : <XCircle size={10} />}
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
