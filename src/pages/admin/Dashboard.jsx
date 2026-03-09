import { Users, DollarSign, Activity, AlertTriangle, TrendingUp, Calendar } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ADMIN_STATS, REVENUE_DATA, AUDIT_LOGS } from '../../data/mockData';

const PIE_DATA = [
  { name: 'Consultations', value: 42 },
  { name: 'Pharmacy', value: 31 },
  { name: 'Lab Tests', value: 18 },
  { name: 'Subscriptions', value: 9 },
];
const PIE_COLORS = ['#38bdf8', '#a78bfa', '#34d399', '#fb923c'];

const DAILY_APPTS = [
  { day: 'Mon', count: 24 }, { day: 'Tue', count: 31 }, { day: 'Wed', count: 28 },
  { day: 'Thu', count: 36 }, { day: 'Fri', count: 42 }, { day: 'Sat', count: 18 }, { day: 'Sun', count: 12 },
];

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Users', value: ADMIN_STATS.totalUsers.toLocaleString(), icon: Users, color: '#38bdf8', delta: '+12%' },
    { label: 'Monthly Revenue', value: `$${(ADMIN_STATS.monthlyRevenue / 1000).toFixed(0)}k`, icon: DollarSign, color: '#34d399', delta: '+8%' },
    { label: 'Active Sessions', value: ADMIN_STATS.activeSessions, icon: Activity, color: '#a78bfa', delta: '+3%' },
    { label: 'Critical Alerts', value: ADMIN_STATS.pendingIssues, icon: AlertTriangle, color: '#f87171', delta: '-2' },
  ];

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <p>Platform-wide analytics & operations overview</p>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid mb-4">
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon" style={{ background: `${s.color}18`, color: s.color }}><s.icon size={20} /></div>
            <div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
              <div style={{ fontSize: 11, color: s.delta.startsWith('+') ? '#34d399' : '#f87171', marginTop: 2 }}>
                <TrendingUp size={10} style={{ display: 'inline', marginRight: 3 }} />{s.delta} this month
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2 mb-4">
        {/* Revenue Chart */}
        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Revenue Trend (6 months)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={REVENUE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip contentStyle={{ background: '#151c2c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="revenue" stroke="#34d399" strokeWidth={2.5} dot={{ r: 4, fill: '#34d399' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue by Category */}
        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Revenue by Category</h3>
          <div className="flex items-center" style={{ gap: 24 }}>
            <ResponsiveContainer width="50%" height={220}>
              <PieChart>
                <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                  {PIE_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#151c2c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {PIE_DATA.map((d, i) => (
                <div key={d.name} className="flex items-center gap-2" style={{ fontSize: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: PIE_COLORS[i] }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{d.name}</span>
                  <span style={{ fontWeight: 600, marginLeft: 'auto' }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        {/* Daily Appointments Bar */}
        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Appointments This Week</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={DAILY_APPTS}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} />
              <Tooltip contentStyle={{ background: '#151c2c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="count" fill="#38bdf8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Audit Logs */}
        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Recent Audit Logs</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {AUDIT_LOGS.slice(0, 5).map(log => (
              <div key={log.id} className="flex items-center gap-3" style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: log.severity === 'critical' ? 'rgba(248,113,113,0.15)' : log.severity === 'warning' ? 'rgba(251,146,60,0.15)' : 'rgba(56,189,248,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Activity size={14} style={{
                    color: log.severity === 'critical' ? '#f87171' : log.severity === 'warning' ? '#fb923c' : '#38bdf8'
                  }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{log.action}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{log.user} — {log.timestamp}</div>
                </div>
                <span className={`badge ${log.severity === 'critical' ? 'badge-danger' : log.severity === 'warning' ? 'badge-orange' : 'badge-blue'}`} style={{ fontSize: 10 }}>
                  {log.severity}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
