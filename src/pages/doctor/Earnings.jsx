import { useState } from 'react';
import {
  DollarSign, TrendingUp, CreditCard, Clock, Calendar,
  ArrowUpRight, ArrowDownRight, FileText, Download, PieChart,
  Stethoscope, Pill, FlaskConical, CheckCircle, Info
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RPieChart, Pie, Cell, Legend } from 'recharts';
import { DOCTOR_PERFORMANCE, COMMISSION_PAYMENTS, COMMISSION_CONFIG, COMMISSION_MONTHLY_TREND } from '../../data/mockData';

const PIE_COLORS = ['#14b8a6', '#38bdf8', '#a78bfa'];

export default function Earnings() {
  const [activeTab, setActiveTab] = useState('overview');

  // Current doctor is d1 (Dr. Michael Chen) in mock context
  const myPerf = DOCTOR_PERFORMANCE.find(d => d.doctorId === 'd1');
  const myPayments = COMMISSION_PAYMENTS.filter(p => p.doctorId === 'd1');

  const pieData = [
    { name: 'Consultations', value: myPerf.commissionBreakdown.consultation },
    { name: 'Pharmacy Ref.', value: myPerf.commissionBreakdown.pharmacy },
    { name: 'Lab Ref.', value: myPerf.commissionBreakdown.lab },
  ];

  const totalEarnedAllTime = myPayments.reduce((s, p) => s + p.amount, 0) + myPerf.totalCommission;

  const tabs = [
    { key: 'overview', label: 'Overview' },
    { key: 'breakdown', label: 'Commission Breakdown' },
    { key: 'history', label: 'Payment History' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700 }}>My Earnings</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>Track your commissions and payment history</p>
        </div>
        <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Download size={16} /> Export Statement
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(20,184,166,0.12)', color: '#14b8a6' }}><DollarSign size={22} /></div>
          <div className="stat-info">
            <div className="stat-label">This Month's Commission</div>
            <div className="stat-value">${myPerf.totalCommission.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            <div className="stat-change positive"><ArrowUpRight size={14} /> +18% vs last month</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(56,189,248,0.12)', color: '#38bdf8' }}><Clock size={22} /></div>
          <div className="stat-info">
            <div className="stat-label">Pending Payout</div>
            <div className="stat-value">${myPerf.pendingAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Will be processed end of month</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(52,211,153,0.12)', color: '#34d399' }}><CreditCard size={22} /></div>
          <div className="stat-info">
            <div className="stat-label">Total Paid (All Time)</div>
            <div className="stat-value">${(totalEarnedAllTime - myPerf.pendingAmount).toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{myPayments.length} payments received</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(251,191,36,0.12)', color: '#fbbf24' }}><TrendingUp size={22} /></div>
          <div className="stat-info">
            <div className="stat-label">Avg Monthly Earnings</div>
            <div className="stat-value">${(totalEarnedAllTime / 6).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</div>
            <div className="stat-change positive"><ArrowUpRight size={14} /> Trending up</div>
          </div>
        </div>
      </div>

      {/* Commission Rate Info Banner */}
      <div className="card" style={{ padding: '14px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(20,184,166,0.06)', border: '1px solid rgba(20,184,166,0.2)' }}>
        <Info size={18} style={{ color: 'var(--accent-teal)', flexShrink: 0 }} />
        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>Commission Rates:</strong>{' '}
          <span style={{ color: '#14b8a6' }}>{(COMMISSION_CONFIG.consultationRate * 100)}%</span> on consultations • {' '}
          <span style={{ color: '#38bdf8' }}>{(COMMISSION_CONFIG.pharmacyReferralRate * 100)}%</span> on pharmacy referrals • {' '}
          <span style={{ color: '#a78bfa' }}>{(COMMISSION_CONFIG.labReferralRate * 100)}%</span> on lab referrals
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2" style={{ marginBottom: 24 }}>
        {tabs.map(t => (
          <button key={t.key} className={`tab ${activeTab === t.key ? 'active' : ''}`} onClick={() => setActiveTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-2" style={{ gap: 20 }}>
          {/* Earnings Trend Chart */}
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Earnings Trend (6 Months)</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={COMMISSION_MONTHLY_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickFormatter={v => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13 }}
                  formatter={(v) => [`$${v.toLocaleString()}`, undefined]}
                />
                <Bar dataKey="earned" name="Earned" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="paid" name="Paid" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Commission Breakdown Pie */}
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>This Month's Breakdown</h3>
            <ResponsiveContainer width="100%" height={280}>
              <RPieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value">
                  {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
                <Tooltip
                  contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13 }}
                  formatter={(v) => [`$${v.toLocaleString()}`, undefined]}
                />
                <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-secondary)' }} />
              </RPieChart>
            </ResponsiveContainer>
          </div>

          {/* Performance Summary */}
          <div className="card" style={{ padding: 24, gridColumn: 'span 2' }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Performance Summary — {myPerf.period}</h3>
            <div className="grid grid-4" style={{ gap: 16 }}>
              <div style={{ padding: 16, background: 'var(--bg-secondary)', borderRadius: 10 }}>
                <div className="flex items-center gap-2" style={{ marginBottom: 8, color: 'var(--text-muted)', fontSize: 13 }}>
                  <Stethoscope size={16} /> Consultations
                </div>
                <div style={{ fontSize: 28, fontWeight: 700 }}>{myPerf.consultations}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Revenue: ${myPerf.consultationRevenue.toLocaleString()}</div>
              </div>
              <div style={{ padding: 16, background: 'var(--bg-secondary)', borderRadius: 10 }}>
                <div className="flex items-center gap-2" style={{ marginBottom: 8, color: 'var(--text-muted)', fontSize: 13 }}>
                  <Pill size={16} /> Prescriptions
                </div>
                <div style={{ fontSize: 28, fontWeight: 700 }}>{myPerf.prescriptionsWritten}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Rx referral: ${myPerf.pharmacyReferralRevenue.toLocaleString()}</div>
              </div>
              <div style={{ padding: 16, background: 'var(--bg-secondary)', borderRadius: 10 }}>
                <div className="flex items-center gap-2" style={{ marginBottom: 8, color: 'var(--text-muted)', fontSize: 13 }}>
                  <FlaskConical size={16} /> Lab Referrals
                </div>
                <div style={{ fontSize: 28, fontWeight: 700 }}>{myPerf.labOrdersReferred}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Lab referral: ${myPerf.labReferralRevenue.toLocaleString()}</div>
              </div>
              <div style={{ padding: 16, background: 'var(--bg-secondary)', borderRadius: 10 }}>
                <div className="flex items-center gap-2" style={{ marginBottom: 8, color: 'var(--text-muted)', fontSize: 13 }}>
                  <TrendingUp size={16} /> Patient Rating
                </div>
                <div style={{ fontSize: 28, fontWeight: 700 }}>⭐ {myPerf.avgRating}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{myPerf.patientsSeen} patients • {myPerf.repeatRate}% return</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Breakdown Tab */}
      {activeTab === 'breakdown' && (
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20 }}>Commission Calculation — {myPerf.period}</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Revenue Source</th>
                <th style={{ textAlign: 'right' }}>Gross Revenue</th>
                <th style={{ textAlign: 'center' }}>Commission Rate</th>
                <th style={{ textAlign: 'right' }}>Your Commission</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="flex items-center gap-2">
                    <Stethoscope size={16} style={{ color: '#14b8a6' }} />
                    Consultations ({myPerf.consultations} sessions)
                  </div>
                </td>
                <td style={{ textAlign: 'right' }}>${myPerf.consultationRevenue.toLocaleString()}</td>
                <td style={{ textAlign: 'center' }}><span className="badge badge-success">{(COMMISSION_CONFIG.consultationRate * 100)}%</span></td>
                <td style={{ textAlign: 'right', fontWeight: 600, color: '#14b8a6' }}>${myPerf.commissionBreakdown.consultation.toLocaleString()}</td>
              </tr>
              <tr>
                <td>
                  <div className="flex items-center gap-2">
                    <Pill size={16} style={{ color: '#38bdf8' }} />
                    Pharmacy Referrals ({myPerf.prescriptionsWritten} Rx)
                  </div>
                </td>
                <td style={{ textAlign: 'right' }}>${myPerf.pharmacyReferralRevenue.toLocaleString()}</td>
                <td style={{ textAlign: 'center' }}><span className="badge badge-info">{(COMMISSION_CONFIG.pharmacyReferralRate * 100)}%</span></td>
                <td style={{ textAlign: 'right', fontWeight: 600, color: '#38bdf8' }}>${myPerf.commissionBreakdown.pharmacy.toLocaleString()}</td>
              </tr>
              <tr>
                <td>
                  <div className="flex items-center gap-2">
                    <FlaskConical size={16} style={{ color: '#a78bfa' }} />
                    Lab Referrals ({myPerf.labOrdersReferred} orders)
                  </div>
                </td>
                <td style={{ textAlign: 'right' }}>${myPerf.labReferralRevenue.toLocaleString()}</td>
                <td style={{ textAlign: 'center' }}><span className="badge badge-warning">{(COMMISSION_CONFIG.labReferralRate * 100)}%</span></td>
                <td style={{ textAlign: 'right', fontWeight: 600, color: '#a78bfa' }}>${myPerf.commissionBreakdown.lab.toLocaleString()}</td>
              </tr>
            </tbody>
            <tfoot>
              <tr style={{ borderTop: '2px solid var(--border-light)' }}>
                <td colSpan={3} style={{ fontWeight: 700, fontSize: 15 }}>Total Commission</td>
                <td style={{ textAlign: 'right', fontWeight: 700, fontSize: 18, color: 'var(--accent-teal)' }}>
                  ${myPerf.totalCommission.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
              </tr>
            </tfoot>
          </table>

          <div style={{ marginTop: 20, padding: '14px 20px', background: 'var(--bg-secondary)', borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Payout Status</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Payments are processed at end of each month</div>
            </div>
            <div className="flex items-center gap-3">
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Already Paid</div>
                <div style={{ fontWeight: 600, color: 'var(--accent-green)' }}>${myPerf.paidAmount.toLocaleString()}</div>
              </div>
              <div style={{ width: 1, height: 30, background: 'var(--border)' }} />
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Pending</div>
                <div style={{ fontWeight: 600, color: 'var(--accent-orange)' }}>${myPerf.pendingAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment History Tab */}
      {activeTab === 'history' && (
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20 }}>Payment History</h3>
          {myPayments.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No payments recorded yet</div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Period</th>
                  <th>Method</th>
                  <th>Reference</th>
                  <th style={{ textAlign: 'right' }}>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {myPayments.sort((a, b) => b.date.localeCompare(a.date)).map(p => (
                  <tr key={p.id}>
                    <td>{new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                    <td>{p.period}</td>
                    <td>{p.method}</td>
                    <td><code style={{ fontSize: 12, color: 'var(--accent-blue)' }}>{p.reference}</code></td>
                    <td style={{ textAlign: 'right', fontWeight: 600, color: 'var(--accent-green)' }}>${p.amount.toLocaleString()}</td>
                    <td><span className="badge badge-success"><CheckCircle size={12} /> {p.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
