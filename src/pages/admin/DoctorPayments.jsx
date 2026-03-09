import { useState } from 'react';
import {
  DollarSign, Users, TrendingUp, AlertCircle, Search,
  Eye, CreditCard, ChevronRight, X, CheckCircle, Star,
  Stethoscope, Pill, FlaskConical, Calendar, ArrowUpRight,
  Download, Filter, Clock
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { DOCTOR_PERFORMANCE, COMMISSION_PAYMENTS, DOCTORS_LIST, COMMISSION_CONFIG } from '../../data/mockData';

export default function DoctorPayments() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // all | pending | paid
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showPayModal, setShowPayModal] = useState(false);
  const [payTarget, setPayTarget] = useState(null);
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState('Bank Transfer');
  const [payments, setPayments] = useState(COMMISSION_PAYMENTS);
  const [perfData, setPerfData] = useState(DOCTOR_PERFORMANCE);
  const [paySuccess, setPaySuccess] = useState(null);

  const activeDoctors = perfData.filter(d => {
    const doc = DOCTORS_LIST.find(dl => dl.id === d.doctorId);
    return doc && doc.status === 'active';
  });

  const totalPending = activeDoctors.reduce((s, d) => s + d.pendingAmount, 0);
  const totalPaidThisMonth = payments.filter(p => p.period === 'Mar 2026').reduce((s, p) => s + p.amount, 0);
  const totalCommissionThisMonth = activeDoctors.reduce((s, d) => s + d.totalCommission, 0);

  const filteredDoctors = activeDoctors.filter(d => {
    const matchSearch = d.doctorName.toLowerCase().includes(search.toLowerCase()) ||
                        d.specialty.toLowerCase().includes(search.toLowerCase());
    if (filterStatus === 'pending') return matchSearch && d.pendingAmount > 0;
    if (filterStatus === 'paid') return matchSearch && d.pendingAmount === 0;
    return matchSearch;
  });

  // Bar chart data for doctor comparison
  const comparisonData = activeDoctors.map(d => ({
    name: d.doctorName.replace('Dr. ', ''),
    consultation: d.commissionBreakdown.consultation,
    pharmacy: d.commissionBreakdown.pharmacy,
    lab: d.commissionBreakdown.lab,
  }));

  function openPayModal(doc) {
    setPayTarget(doc);
    setPayAmount(doc.pendingAmount.toFixed(2));
    setPayMethod('Bank Transfer');
    setShowPayModal(true);
    setPaySuccess(null);
  }

  function processPayment() {
    if (!payTarget || !payAmount || parseFloat(payAmount) <= 0) return;
    const amount = parseFloat(payAmount);

    const newPayment = {
      id: `cp${payments.length + 1}`,
      doctorId: payTarget.doctorId,
      doctorName: payTarget.doctorName,
      amount,
      date: new Date().toISOString().split('T')[0],
      period: 'Mar 2026',
      method: payMethod,
      reference: `TXN-${Date.now().toString(36).toUpperCase()}`,
      status: 'completed',
      approvedBy: 'Admin User',
    };

    setPayments(prev => [newPayment, ...prev]);
    setPerfData(prev => prev.map(d =>
      d.doctorId === payTarget.doctorId
        ? { ...d, paidAmount: d.paidAmount + amount, pendingAmount: Math.max(0, d.pendingAmount - amount) }
        : d
    ));
    setPaySuccess(newPayment);
  }

  function closePayModal() {
    setShowPayModal(false);
    setPayTarget(null);
    setPaySuccess(null);
  }

  const doctorPaymentHistory = selectedDoctor
    ? payments.filter(p => p.doctorId === selectedDoctor.doctorId).sort((a, b) => b.date.localeCompare(a.date))
    : [];

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700 }}>Doctor Commissions & Payments</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>Monitor doctor performance and process commission payouts</p>
        </div>
        <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Download size={16} /> Export Report
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(20,184,166,0.12)', color: '#14b8a6' }}><DollarSign size={22} /></div>
          <div className="stat-info">
            <div className="stat-label">Total Commissions (Mar)</div>
            <div className="stat-value">${totalCommissionThisMonth.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(251,146,60,0.12)', color: '#fb923c' }}><Clock size={22} /></div>
          <div className="stat-info">
            <div className="stat-label">Pending Payouts</div>
            <div className="stat-value" style={{ color: 'var(--accent-orange)' }}>${totalPending.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(52,211,153,0.12)', color: '#34d399' }}><CheckCircle size={22} /></div>
          <div className="stat-info">
            <div className="stat-label">Paid This Month</div>
            <div className="stat-value" style={{ color: 'var(--accent-green)' }}>${totalPaidThisMonth.toLocaleString()}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(167,139,250,0.12)', color: '#a78bfa' }}><Users size={22} /></div>
          <div className="stat-info">
            <div className="stat-label">Active Doctors</div>
            <div className="stat-value">{activeDoctors.length}</div>
          </div>
        </div>
      </div>

      {/* Commission Rates Banner */}
      <div className="card" style={{ padding: '12px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: 'var(--text-secondary)' }}>
        <AlertCircle size={16} style={{ color: 'var(--accent-teal)', flexShrink: 0 }} />
        <span>
          <strong style={{ color: 'var(--text-primary)' }}>Commission Structure:</strong>{' '}
          Consultations <span style={{ color: '#14b8a6', fontWeight: 600 }}>{COMMISSION_CONFIG.consultationRate * 100}%</span> • {' '}
          Pharmacy Referrals <span style={{ color: '#38bdf8', fontWeight: 600 }}>{COMMISSION_CONFIG.pharmacyReferralRate * 100}%</span> • {' '}
          Lab Referrals <span style={{ color: '#a78bfa', fontWeight: 600 }}>{COMMISSION_CONFIG.labReferralRate * 100}%</span>
        </span>
      </div>

      {/* Commission Comparison Chart */}
      <div className="card" style={{ padding: 24, marginBottom: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Commission Comparison — March 2026</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={comparisonData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis type="number" stroke="var(--text-muted)" fontSize={12} tickFormatter={v => `$${(v / 1000).toFixed(1)}k`} />
            <YAxis dataKey="name" type="category" stroke="var(--text-muted)" fontSize={12} width={120} />
            <Tooltip
              contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13 }}
              formatter={(v) => [`$${v.toLocaleString()}`, undefined]}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="consultation" name="Consultations" stackId="a" fill="#14b8a6" />
            <Bar dataKey="pharmacy" name="Pharmacy Ref." stackId="a" fill="#38bdf8" />
            <Bar dataKey="lab" name="Lab Ref." stackId="a" fill="#a78bfa" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3" style={{ marginBottom: 16 }}>
        <div className="search-box" style={{ flex: 1 }}>
          <Search size={16} />
          <input placeholder="Search doctors by name or specialty..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['all', 'pending', 'paid'].map(f => (
          <button key={f} className={`tab ${filterStatus === f ? 'active' : ''}`} onClick={() => setFilterStatus(f)}>
            {f === 'all' ? 'All Doctors' : f === 'pending' ? 'Pending Payout' : 'Fully Paid'}
          </button>
        ))}
      </div>

      {/* Doctor Performance Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 24 }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Doctor</th>
              <th style={{ textAlign: 'center' }}>Consultations</th>
              <th style={{ textAlign: 'center' }}>Rating</th>
              <th style={{ textAlign: 'right' }}>Gross Revenue</th>
              <th style={{ textAlign: 'right' }}>Commission</th>
              <th style={{ textAlign: 'right' }}>Pending</th>
              <th style={{ textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDoctors.map(doc => {
              const grossRevenue = doc.consultationRevenue + doc.pharmacyReferralRevenue + doc.labReferralRevenue;
              return (
                <tr key={doc.doctorId}>
                  <td>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: 20 }}>{DOCTORS_LIST.find(d => d.id === doc.doctorId)?.avatar}</span>
                      <div>
                        <div style={{ fontWeight: 600 }}>{doc.doctorName}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{doc.specialty}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ textAlign: 'center' }}>{doc.consultations}</td>
                  <td style={{ textAlign: 'center' }}>
                    <span className="flex items-center justify-center gap-1">
                      <Star size={14} fill="#fbbf24" stroke="#fbbf24" /> {doc.avgRating}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>${grossRevenue.toLocaleString()}</td>
                  <td style={{ textAlign: 'right', fontWeight: 600, color: 'var(--accent-teal)' }}>
                    ${doc.totalCommission.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {doc.pendingAmount > 0
                      ? <span style={{ fontWeight: 600, color: 'var(--accent-orange)' }}>${doc.pendingAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                      : <span className="badge badge-success">Paid</span>
                    }
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <div className="flex items-center justify-center gap-2">
                      <button className="btn btn-small" onClick={() => setSelectedDoctor(doc)} title="View Performance">
                        <Eye size={14} />
                      </button>
                      {doc.pendingAmount > 0 && (
                        <button className="btn btn-small btn-primary" onClick={() => openPayModal(doc)} title="Process Payment">
                          <CreditCard size={14} /> Pay
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {filteredDoctors.length === 0 && (
              <tr><td colSpan={7} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No doctors match your filters</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Recent Payments Log */}
      <div className="card" style={{ padding: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Recent Payment Transactions</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Doctor</th>
              <th>Period</th>
              <th>Method</th>
              <th>Reference</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10).map(p => (
              <tr key={p.id}>
                <td>{new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                <td style={{ fontWeight: 500 }}>{p.doctorName}</td>
                <td>{p.period}</td>
                <td>{p.method}</td>
                <td><code style={{ fontSize: 12, color: 'var(--accent-blue)' }}>{p.reference}</code></td>
                <td style={{ textAlign: 'right', fontWeight: 600, color: 'var(--accent-green)' }}>${p.amount.toLocaleString()}</td>
                <td><span className="badge badge-success"><CheckCircle size={12} /> {p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ─── Doctor Detail Slide-Over ─── */}
      {selectedDoctor && (
        <div className="modal-overlay" onClick={() => setSelectedDoctor(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 560, maxHeight: '90vh', overflowY: 'auto' }}>
            <div className="modal-header">
              <h2 className="modal-title">Doctor Performance Detail</h2>
              <button onClick={() => setSelectedDoctor(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            {/* Doctor Card */}
            <div className="flex items-center gap-3" style={{ padding: '16px 20px', background: 'var(--bg-secondary)', borderRadius: 10, marginBottom: 20 }}>
              <span style={{ fontSize: 36 }}>{DOCTORS_LIST.find(d => d.id === selectedDoctor.doctorId)?.avatar}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 18 }}>{selectedDoctor.doctorName}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>{selectedDoctor.specialty}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="flex items-center gap-1" style={{ color: '#fbbf24', fontSize: 14 }}>
                  <Star size={14} fill="#fbbf24" /> {selectedDoctor.avgRating}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selectedDoctor.patientsSeen} patients</div>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-3" style={{ gap: 12, marginBottom: 20 }}>
              <div style={{ padding: 14, background: 'var(--bg-secondary)', borderRadius: 8, textAlign: 'center' }}>
                <Stethoscope size={16} style={{ color: '#14b8a6', marginBottom: 4 }} />
                <div style={{ fontSize: 22, fontWeight: 700 }}>{selectedDoctor.consultations}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Consultations</div>
              </div>
              <div style={{ padding: 14, background: 'var(--bg-secondary)', borderRadius: 8, textAlign: 'center' }}>
                <Pill size={16} style={{ color: '#38bdf8', marginBottom: 4 }} />
                <div style={{ fontSize: 22, fontWeight: 700 }}>{selectedDoctor.prescriptionsWritten}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Prescriptions</div>
              </div>
              <div style={{ padding: 14, background: 'var(--bg-secondary)', borderRadius: 8, textAlign: 'center' }}>
                <FlaskConical size={16} style={{ color: '#a78bfa', marginBottom: 4 }} />
                <div style={{ fontSize: 22, fontWeight: 700 }}>{selectedDoctor.labOrdersReferred}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Lab Referrals</div>
              </div>
            </div>

            {/* Commission Breakdown */}
            <div style={{ marginBottom: 20 }}>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Commission Breakdown</h4>
              {[
                { label: 'Consultation Commission', value: selectedDoctor.commissionBreakdown.consultation, color: '#14b8a6', rate: `${COMMISSION_CONFIG.consultationRate * 100}%`, base: selectedDoctor.consultationRevenue },
                { label: 'Pharmacy Referral Commission', value: selectedDoctor.commissionBreakdown.pharmacy, color: '#38bdf8', rate: `${COMMISSION_CONFIG.pharmacyReferralRate * 100}%`, base: selectedDoctor.pharmacyReferralRevenue },
                { label: 'Lab Referral Commission', value: selectedDoctor.commissionBreakdown.lab, color: '#a78bfa', rate: `${COMMISSION_CONFIG.labReferralRate * 100}%`, base: selectedDoctor.labReferralRevenue },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{item.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>${item.base.toLocaleString()} × {item.rate}</div>
                  </div>
                  <div style={{ fontWeight: 600, color: item.color }}>${item.value.toLocaleString()}</div>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', fontSize: 16 }}>
                <strong>Total Commission</strong>
                <strong style={{ color: 'var(--accent-teal)' }}>${selectedDoctor.totalCommission.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong>
              </div>
            </div>

            {/* Payout Status */}
            <div className="flex items-center justify-between" style={{ padding: '14px 20px', background: 'var(--bg-secondary)', borderRadius: 10, marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Paid</div>
                <div style={{ fontWeight: 600, color: 'var(--accent-green)' }}>${selectedDoctor.paidAmount.toLocaleString()}</div>
              </div>
              <div style={{ width: 1, height: 30, background: 'var(--border)' }} />
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Pending</div>
                <div style={{ fontWeight: 600, color: 'var(--accent-orange)' }}>${selectedDoctor.pendingAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
              </div>
              <div style={{ width: 1, height: 30, background: 'var(--border)' }} />
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Repeat Rate</div>
                <div style={{ fontWeight: 600 }}>{selectedDoctor.repeatRate}%</div>
              </div>
            </div>

            {/* Payment History for this Doctor */}
            {doctorPaymentHistory.length > 0 && (
              <div>
                <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Payment History</h4>
                {doctorPaymentHistory.map(p => (
                  <div key={p.id} className="flex items-center justify-between" style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{p.period}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.date} • {p.method} • {p.reference}</div>
                    </div>
                    <span style={{ fontWeight: 600, color: 'var(--accent-green)' }}>${p.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Pay Button in Detail View */}
            {selectedDoctor.pendingAmount > 0 && (
              <button className="btn btn-primary" style={{ width: '100%', marginTop: 20, padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
                onClick={() => { setSelectedDoctor(null); openPayModal(selectedDoctor); }}>
                <CreditCard size={16} /> Process Payment (${selectedDoctor.pendingAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })})
              </button>
            )}
          </div>
        </div>
      )}

      {/* ─── Pay Modal ─── */}
      {showPayModal && payTarget && (
        <div className="modal-overlay" onClick={closePayModal}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 480 }}>
            <div className="modal-header">
              <h2 className="modal-title">{paySuccess ? 'Payment Successful' : 'Process Commission Payment'}</h2>
              <button onClick={closePayModal} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            {paySuccess ? (
              /* Success State */
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(52,211,153,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <CheckCircle size={32} style={{ color: '#34d399' }} />
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>${paySuccess.amount.toLocaleString()}</div>
                <div style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>Payment sent to {paySuccess.doctorName}</div>
                <div style={{ background: 'var(--bg-secondary)', borderRadius: 10, padding: 16, textAlign: 'left', fontSize: 13 }}>
                  <div className="flex justify-between" style={{ marginBottom: 8 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Reference</span>
                    <code style={{ color: 'var(--accent-blue)' }}>{paySuccess.reference}</code>
                  </div>
                  <div className="flex justify-between" style={{ marginBottom: 8 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Method</span>
                    <span>{paySuccess.method}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--text-muted)' }}>Date</span>
                    <span>{paySuccess.date}</span>
                  </div>
                </div>
                <button className="btn btn-primary" onClick={closePayModal} style={{ width: '100%', marginTop: 20 }}>Done</button>
              </div>
            ) : (
              /* Payment Form */
              <div>
                <div className="flex items-center gap-3" style={{ padding: '14px 16px', background: 'var(--bg-secondary)', borderRadius: 10, marginBottom: 20 }}>
                  <span style={{ fontSize: 28 }}>{DOCTORS_LIST.find(d => d.id === payTarget.doctorId)?.avatar}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{payTarget.doctorName}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{payTarget.specialty}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Pending</div>
                    <div style={{ fontWeight: 700, color: 'var(--accent-orange)' }}>${payTarget.pendingAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Payment Amount ($)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={payAmount}
                    onChange={e => setPayAmount(e.target.value)}
                    min="0"
                    max={payTarget.pendingAmount}
                    step="0.01"
                    style={{ width: '100%' }}
                  />
                  <div className="flex gap-2" style={{ marginTop: 8 }}>
                    <button className="btn btn-small" onClick={() => setPayAmount(payTarget.pendingAmount.toFixed(2))}>Full Amount</button>
                    <button className="btn btn-small" onClick={() => setPayAmount((payTarget.pendingAmount / 2).toFixed(2))}>Half</button>
                    <button className="btn btn-small" onClick={() => setPayAmount((payTarget.pendingAmount * 0.25).toFixed(2))}>25%</button>
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Payment Method</label>
                  <select className="form-input" value={payMethod} onChange={e => setPayMethod(e.target.value)} style={{ width: '100%' }}>
                    <option>Bank Transfer</option>
                    <option>Mobile Money</option>
                    <option>Check</option>
                    <option>PayPal</option>
                  </select>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Notes (optional)</label>
                  <textarea className="form-input" rows={2} placeholder="Add a note for this payment..." style={{ width: '100%', resize: 'vertical' }} />
                </div>

                {/* Summary */}
                <div style={{ padding: '12px 16px', background: 'var(--bg-secondary)', borderRadius: 10, marginBottom: 20, fontSize: 13 }}>
                  <div className="flex justify-between" style={{ marginBottom: 6 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Commission Owed</span>
                    <span>${payTarget.pendingAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between" style={{ marginBottom: 6 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Payment Amount</span>
                    <span style={{ fontWeight: 600, color: 'var(--accent-teal)' }}>${parseFloat(payAmount || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between" style={{ paddingTop: 6, borderTop: '1px solid var(--border)' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Remaining After</span>
                    <span style={{ fontWeight: 600, color: 'var(--accent-orange)' }}>
                      ${Math.max(0, payTarget.pendingAmount - parseFloat(payAmount || 0)).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="btn" onClick={closePayModal} style={{ flex: 1 }}>Cancel</button>
                  <button
                    className="btn btn-primary"
                    onClick={processPayment}
                    disabled={!payAmount || parseFloat(payAmount) <= 0 || parseFloat(payAmount) > payTarget.pendingAmount}
                    style={{ flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
                  >
                    <CreditCard size={16} /> Confirm Payment
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
