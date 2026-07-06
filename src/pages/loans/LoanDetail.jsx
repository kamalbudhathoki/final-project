import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';
import { loans, loanRepayments } from '../../data/mockData';
import { formatCurrency, formatDate, calcLoanProgress, statusColor } from '../../utils/formatters';
import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../data/mockData';
import toast from 'react-hot-toast';

export default function LoanDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [loanStatus, setLoanStatus] = useState(null);
  const loan = loans.find(l => l.id === id);
  const currentStatus = loanStatus || loan?.status;

  if (!loan) return <div className="empty-state"><h3>Loan not found</h3><button className="btn btn-primary mt-4" onClick={() => navigate('/loans')}>Back</button></div>;

  const repayments = loanRepayments.filter(r => r.loanId === id);
  const progress = calcLoanProgress(loan.paidEmis, loan.totalEmis);
  const canApprove = currentUser?.role === ROLES.ADMIN || currentUser?.role === ROLES.MANAGER;

  const handleApprove = () => {
    setLoanStatus('active');
    toast.success(`Loan ${loan.loanNo} approved!`);
  };

  const handleReject = () => {
    setLoanStatus('rejected');
    toast.error(`Loan ${loan.loanNo} rejected.`);
  };

  // Build EMI dots
  const emiDots = Array.from({ length: loan.totalEmis }, (_, i) => ({
    index: i + 1,
    status: i < loan.paidEmis ? 'paid' : i === loan.paidEmis && currentStatus === 'active' ? 'current' : 'remaining'
  }));

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
          <button className="btn btn-outline btn-icon" onClick={() => navigate('/loans')}><ArrowLeft size={16} /></button>
          <div>
            <h1 className="page-title">{loan.loanNo}</h1>
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <span className={`badge badge-${statusColor(currentStatus)}`}><span className="badge-dot" />{currentStatus}</span>
              <span className={`badge ${loan.type === 'Agriculture' ? 'badge-success' : loan.type === 'Business' ? 'badge-info' : loan.type === 'Housing' ? 'badge-warning' : 'badge-purple'}`}>{loan.type}</span>
            </div>
          </div>
        </div>
        {canApprove && currentStatus === 'pending' && (
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <button className="btn btn-danger" onClick={handleReject} id="btn-reject-loan"><XCircle size={14} /> Reject</button>
            <button className="btn btn-success" onClick={handleApprove} id="btn-approve-loan"><CheckCircle size={14} /> Approve Loan</button>
          </div>
        )}
      </div>

      {/* Summary Cards */}
      <div className="stat-cards-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="stat-card" style={{ '--card-accent': '#2563EB' }}>
          <div className="stat-card-value" style={{ fontSize: 20 }}>{formatCurrency(loan.amount)}</div>
          <div className="stat-card-label">Loan Amount</div>
        </div>
        <div className="stat-card" style={{ '--card-accent': '#F59E0B' }}>
          <div className="stat-card-value" style={{ fontSize: 20, color: loan.outstanding > 0 ? 'var(--gold)' : 'var(--emerald)' }}>{formatCurrency(loan.outstanding)}</div>
          <div className="stat-card-label">Outstanding</div>
        </div>
        <div className="stat-card" style={{ '--card-accent': '#10B981' }}>
          <div className="stat-card-value" style={{ fontSize: 20 }}>{formatCurrency(loan.emiAmount)}</div>
          <div className="stat-card-label">Monthly EMI</div>
        </div>
        <div className="stat-card" style={{ '--card-accent': '#8B5CF6' }}>
          <div className="stat-card-value">{loan.paidEmis}/{loan.totalEmis}</div>
          <div className="stat-card-label">EMIs Paid</div>
        </div>
      </div>

      <div className="grid-1-2">
        {/* Loan Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <div className="card">
            <h3 className="card-title mb-4">Loan Information</h3>
            <div className="detail-rows">
              <div className="detail-row"><label>Customer</label><span>{loan.customerName}</span></div>
              <div className="detail-row"><label>Account</label><span style={{ fontFamily: 'monospace', color: 'var(--text-accent)' }}>{loan.accountNo}</span></div>
              <div className="detail-row"><label>Loan Type</label><span>{loan.type}</span></div>
              <div className="detail-row"><label>Interest Rate</label><span>{loan.interestRate}% p.a.</span></div>
              <div className="detail-row"><label>Tenure</label><span>{loan.tenure} months</span></div>
              <div className="detail-row"><label>Apply Date</label><span>{formatDate(loan.applyDate)}</span></div>
              {loan.approveDate && <div className="detail-row"><label>Approve Date</label><span>{formatDate(loan.approveDate)}</span></div>}
              {loan.approvedBy && <div className="detail-row"><label>Approved By</label><span>{loan.approvedBy}</span></div>}
              <div className="detail-row"><label>Branch</label><span>{loan.branch}</span></div>
              <div className="detail-row"><label>Purpose</label><span style={{ fontSize: 12 }}>{loan.purpose}</span></div>
              {loan.rejectionReason && (
                <div className="detail-row"><label>Rejection Reason</label><span style={{ color: 'var(--red-light)', fontSize: 12 }}>{loan.rejectionReason}</span></div>
              )}
            </div>
          </div>

          {/* Next EMI */}
          {currentStatus === 'active' && loan.nextEmiDate && (
            <div className="card">
              <div className="info-box warning">
                <Clock size={16} />
                <div>
                  <p style={{ fontWeight: 600, fontSize: 13 }}>Next EMI Due</p>
                  <p style={{ fontSize: 13, marginTop: 2 }}>{formatCurrency(loan.emiAmount)} on {formatDate(loan.nextEmiDate)}</p>
                </div>
              </div>
              <button className="btn btn-success w-full mt-4" onClick={() => toast.success('EMI payment recorded!')} id="btn-pay-emi" style={{ justifyContent: 'center' }}>
                Record EMI Payment
              </button>
            </div>
          )}
        </div>

        {/* EMI Timeline + Repayments */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          {/* EMI Progress */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Repayment Progress</h3>
              <span style={{ fontSize: 13, fontWeight: 700, color: progress === 100 ? 'var(--emerald)' : 'var(--text-primary)' }}>{progress}%</span>
            </div>
            <div className="progress-bar mb-4" style={{ height: 10 }}>
              <div className="progress-fill success" style={{ width: `${progress}%` }} />
            </div>
            <div className="loan-emi-timeline">
              {emiDots.map(dot => (
                <div key={dot.index} className={`emi-dot ${dot.status}`} title={`EMI ${dot.index}: ${dot.status}`}>
                  {dot.status === 'paid' ? '✓' : dot.index}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 16, marginTop: 12, fontSize: 11, color: 'var(--text-muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 12, height: 12, borderRadius: 2, background: 'rgba(16,185,129,0.3)', display: 'inline-block' }} /> Paid
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 12, height: 12, borderRadius: 2, background: 'rgba(245,158,11,0.3)', display: 'inline-block' }} /> Current
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 12, height: 12, borderRadius: 2, background: 'rgba(255,255,255,0.04)', display: 'inline-block' }} /> Remaining
              </span>
            </div>
          </div>

          {/* Repayment History */}
          <div className="card">
            <h3 className="card-title mb-4">Payment History</h3>
            {repayments.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>No payments recorded yet</p>
            ) : (
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Type</th>
                      <th>Amount</th>
                      <th>Staff</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {repayments.map(r => (
                      <tr key={r.id}>
                        <td style={{ fontSize: 12 }}>{formatDate(r.date)}</td>
                        <td>{r.type}</td>
                        <td className="td-amount credit">{formatCurrency(r.amount)}</td>
                        <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.staff}</td>
                        <td><span className={`badge badge-${statusColor(r.status)}`}>{r.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
