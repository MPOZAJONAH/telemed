import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, Users, CalendarDays, DollarSign, Pill, FlaskConical, Activity } from 'lucide-react';
import { REVENUE_DATA, ADMIN_STATS } from '../../data/mockData';

const USER_GROWTH = [
  { month: 'Oct', patients: 2200, doctors: 18, total: 2450 },
  { month: 'Nov', patients: 2400, doctors: 20, total: 2670 },
  { month: 'Dec', patients: 2550, doctors: 21, total: 2830 },
  { month: 'Jan', patients: 2650, doctors: 22, total: 2940 },
  { month: 'Feb', patients: 2750, doctors: 23, total: 3050 },
  { month: 'Mar', patients: 2847, doctors: 24, total: 3150 },
];

const APPT_TYPES = [
  { name: 'Video Consult', value: 58 },
  { name: 'In-Person', value: 25 },
  { name: 'Chat Follow-up', value: 12 },
  { name: 'Emergency', value: 5 },
];
const APPT_COLORS = ['#38bdf8', '#34d399', '#a78bfa', '#f87171'];

const SATISFACTION = [
  { month: 'Oct', score: 4.3 }, { month: 'Nov', score: 4.4 }, { month: 'Dec', score: 4.5 },
  { month: 'Jan', score: 4.6 }, { month: 'Feb', score: 4.6 }, { month: 'Mar', score: 4.7 },
];

const TOP_DRUGS = [
  { name: 'Amoxicillin', orders: 128, revenue: 1663 },
  { name: 'Ibuprofen', orders: 112, revenue: 951 },
  { name: 'Metformin', orders: 96, revenue: 1535 },
  { name: 'Omeprazole', orders: 84, revenue: 839 },
  { name: 'Atorvastatin', orders: 72, revenue: 1872 },
];

const tooltipStyle = { background: '#151c2c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 };

export default function Analytics() {
  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Analytics</h1>
        <p>Deep-dive into platform metrics — revenue, users, pharmacy & lab performance</p>
      </div>

      {/* KPI row */}
      <div className="stats-grid mb-4">
        {[
          { label: 'Total Patients', value: ADMIN_STATS.totalPatients.toLocaleString(), icon: Users, color: '#38bdf8', delta: '+4.2%' },
          { label: 'Appointments (MTD)', value: ADMIN_STATS.totalAppointments.toLocaleString(), icon: CalendarDays, color: '#34d399', delta: '+11%' },
          { label: 'Pharmacy Orders', value: ADMIN_STATS.pharmacyOrders, icon: Pill, color: '#fb923c', delta: '+9%' },
          { label: 'Lab Orders', value: ADMIN_STATS.labOrders, icon: FlaskConical, color: '#f472b6', delta: '+15%' },
          { label: 'Avg Wait Time', value: ADMIN_STATS.avgWaitTime, icon: Activity, color: '#a78bfa', delta: '-8%' },
          { label: 'Satisfaction', value: `${ADMIN_STATS.satisfactionScore}/5`, icon: TrendingUp, color: '#fbbf24', delta: '+0.1' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon" style={{ background: `${s.color}18`, color: s.color }}><s.icon size={18} /></div>
            <div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value" style={{ fontSize: 22 }}>{s.value}</div>
              <div style={{ fontSize: 11, color: s.delta.startsWith('-') && s.label === 'Avg Wait Time' ? '#34d399' : s.delta.startsWith('+') ? '#34d399' : '#f87171', marginTop: 2 }}>
                {s.delta} vs last month
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Row 1 — Revenue breakdown + User Growth */}
      <div className="grid-2 mb-4">
        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Revenue Breakdown by Service</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={REVENUE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="consultations" stackId="1" stroke="#38bdf8" fill="rgba(56,189,248,0.25)" name="Consultations" />
              <Area type="monotone" dataKey="pharmacy" stackId="1" stroke="#fb923c" fill="rgba(251,146,60,0.25)" name="Pharmacy" />
              <Area type="monotone" dataKey="lab" stackId="1" stroke="#f472b6" fill="rgba(244,114,182,0.25)" name="Lab" />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>User Growth</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={USER_GROWTH}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="total" stroke="#38bdf8" strokeWidth={2.5} dot={{ r: 4, fill: '#38bdf8' }} name="Total Users" />
              <Line type="monotone" dataKey="patients" stroke="#34d399" strokeWidth={2} dot={{ r: 3, fill: '#34d399' }} name="Patients" />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2 — Appt Types Pie + Satisfaction + Top Drugs */}
      <div className="grid-3 mb-4">
        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Appointment Types</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={APPT_TYPES} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                {APPT_TYPES.map((_, i) => <Cell key={i} fill={APPT_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 8 }}>
            {APPT_TYPES.map((d, i) => (
              <div key={d.name} className="flex items-center gap-1" style={{ fontSize: 11 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: APPT_COLORS[i] }} />
                <span style={{ color: 'var(--text-muted)' }}>{d.name} ({d.value}%)</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Patient Satisfaction</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={SATISFACTION}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} />
              <YAxis domain={[4, 5]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="score" fill="#fbbf24" radius={[4, 4, 0, 0]} name="Score" />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ textAlign: 'center', marginTop: 8, fontSize: 12, color: 'var(--text-muted)' }}>
            Current: <strong style={{ color: '#fbbf24' }}>{ADMIN_STATS.satisfactionScore}/5.0</strong>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Top Selling Medications</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {TOP_DRUGS.map((drug, i) => (
              <div key={drug.name}>
                <div className="flex justify-between items-center" style={{ fontSize: 12, marginBottom: 4 }}>
                  <span style={{ fontWeight: 500 }}>{i + 1}. {drug.name}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{drug.orders} orders</span>
                </div>
                <div style={{ height: 6, background: 'var(--bg-primary)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(drug.orders / 128) * 100}%`, background: '#fb923c', borderRadius: 3 }} />
                </div>
                <div style={{ fontSize: 11, color: 'var(--accent-green)', marginTop: 2 }}>${drug.revenue.toLocaleString()} revenue</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
