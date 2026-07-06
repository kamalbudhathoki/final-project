import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Landmark, Eye, EyeOff, ArrowRight, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DEMO_CREDENTIALS } from '../../data/mockData';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login, error } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const ok = login(email, password);
    setLoading(false);
    if (ok) {
      toast.success('Welcome back!');
      navigate('/dashboard');
    } else {
      toast.error('Invalid credentials');
    }
  };

  const fillDemo = (cred) => {
    setEmail(cred.email);
    setPassword(cred.password);
  };

  return (
    <div className="auth-page">
      {/* Background orbs */}
      <div className="auth-bg-orb" style={{ width: 500, height: 500, background: '#2563EB', top: -200, left: -150 }} />
      <div className="auth-bg-orb" style={{ width: 400, height: 400, background: '#10B981', bottom: -150, left: 200 }} />
      <div className="auth-bg-orb" style={{ width: 300, height: 300, background: '#8B5CF6', top: 100, left: 400 }} />

      {/* Left side - Hero */}
      <div className="auth-left">
        <div style={{ maxWidth: 520, animation: 'slide-in-left 0.6s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
            <div style={{ width: 56, height: 56, background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(37,99,235,0.4)' }}>
              <Landmark size={28} color="white" />
            </div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)' }}>Sahara Bank</h1>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Rural Banking Platform</span>
            </div>
          </div>

          <h2 style={{ fontSize: 42, fontWeight: 900, lineHeight: 1.15, color: 'var(--text-primary)', marginBottom: 16 }}>
            Empowering Rural<br />
            <span style={{ background: 'linear-gradient(135deg, #2563EB, #10B981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Financial Inclusion
            </span>
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 40 }}>
            A cloud-based banking platform designed for cooperatives and
            microfinance institutions across rural Nepal. Manage customers,
            accounts, loans, and transactions — all in one place.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              { icon: '🏦', label: 'Multi-Branch', desc: 'Centralized cloud management' },
              { icon: '📱', label: 'SMS Banking', desc: 'Works on any mobile phone' },
              { icon: '💬', label: 'WhatsApp', desc: 'Instant account access' },
              { icon: '🔄', label: 'Offline Sync', desc: 'Uninterrupted operations' },
            ].map(f => (
              <div key={f.label} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '14px 16px' }}>
                <div style={{ fontSize: 22, marginBottom: 6 }}>{f.icon}</div>
                <p style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)', marginBottom: 2 }}>{f.label}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="auth-right">
        <div className="auth-form animate-slide-up">
          <div style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Sign in</h2>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Access your banking dashboard</p>
          </div>

          {/* Demo Credentials */}
          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: 8 }}>
              Quick Demo Login
            </p>
            <div className="demo-creds">
              {DEMO_CREDENTIALS.map(cred => (
                <button
                  key={cred.role}
                  className="demo-cred-btn"
                  onClick={() => fillDemo(cred)}
                  id={`demo-${cred.role.toLowerCase()}`}
                >
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: cred.color, flexShrink: 0 }} />
                  <div>
                    <strong style={{ fontSize: 12, color: 'var(--text-primary)' }}>{cred.role}</strong>
                    <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text-muted)' }}>{cred.email}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="divider" style={{ marginBottom: 20 }} />

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-wrapper">
                  <Mail size={15} className="input-icon" />
                  <input
                    id="input-email"
                    type="email"
                    className="form-input"
                    placeholder="Enter your email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-wrapper">
                  <Lock size={15} className="input-icon" />
                  <input
                    id="input-password"
                    type={showPw ? 'text' : 'password'}
                    className="form-input"
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    style={{ paddingRight: 40 }}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(v => !v)}
                    style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                  >
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="info-box danger" style={{ padding: '10px 14px' }}>
                  <Shield size={14} />
                  <span>{error}</span>
                </div>
              )}

              <button
                id="btn-login"
                type="submit"
                className="btn btn-primary btn-lg"
                style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
                disabled={loading}
              >
                {loading ? (
                  <div style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                ) : (
                  <>Sign in <ArrowRight size={16} /></>
                )}
              </button>
            </div>
          </form>

          <p style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginTop: 20 }}>
            Sahara Rural Banking Platform v1.0 • Nepal
          </p>
        </div>
      </div>
    </div>
  );
}
