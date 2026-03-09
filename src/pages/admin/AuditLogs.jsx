import { useState } from 'react';
import { Search, Download, Filter, Activity, Shield, AlertTriangle, Info } from 'lucide-react';
import { AUDIT_LOGS } from '../../data/mockData';

export default function AuditLogs() {
  const [search, setSearch] = useState('');
  const [severity, setSeverity] = useState('all');

  const filtered = AUDIT_LOGS.filter(l =>
    (severity === 'all' || l.severity === severity) &&
    (l.action.toLowerCase().includes(search.toLowerCase()) || l.user.toLowerCase().includes(search.toLowerCase()))
  );

  const sevIcon = (s) => {
    if (s === 'critical') return <AlertTriangle size={13} style={{ color: '#f87171' }} />;
    if (s === 'warning') return <AlertTriangle size={13} style={{ color: '#fb923c' }} />;
    return <Info size={13} style={{ color: '#38bdf8' }} />;
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1>Audit Logs</h1>
          <p>HIPAA-compliant activity trail — every action is logged</p>
        </div>
        <button className="btn btn-secondary"><Download size={14} /> Export CSV</button>
      </div>

      {/* Filters */}
      <div className="card mb-4">
        <div className="flex gap-3 items-center flex-wrap">
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="form-input" placeholder="Search actions or users…"
              value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 36 }} />
          </div>
          <div className="tabs" style={{ margin: 0 }}>
            {['all', 'info', 'warning', 'critical'].map(s => (
              <button key={s} className={`tab ${severity === s ? 'active' : ''}`} onClick={() => setSeverity(s)}>
                {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="stats-grid mb-4">
        {[
          { label: 'Total Events', value: AUDIT_LOGS.length, color: '#38bdf8' },
          { label: 'Critical', value: AUDIT_LOGS.filter(l => l.severity === 'critical').length, color: '#f87171' },
          { label: 'Warnings', value: AUDIT_LOGS.filter(l => l.severity === 'warning').length, color: '#fb923c' },
          { label: 'Info', value: AUDIT_LOGS.filter(l => l.severity === 'info').length, color: '#38bdf8' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon" style={{ background: `${s.color}18`, color: s.color }}><Activity size={18} /></div>
            <div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Log Table */}
      <div className="card" style={{ padding: 0, overflow: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: 40 }}></th>
              <th>Action</th>
              <th>User</th>
              <th>IP Address</th>
              <th>Timestamp</th>
              <th>Severity</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(log => (
              <tr key={log.id}>
                <td>{sevIcon(log.severity)}</td>
                <td style={{ fontWeight: 500 }}>{log.action}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{log.user}</td>
                <td style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text-muted)' }}>{log.ip}</td>
                <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{log.timestamp}</td>
                <td>
                  <span className={`badge ${log.severity === 'critical' ? 'badge-danger' : log.severity === 'warning' ? 'badge-orange' : 'badge-blue'}`}>
                    {log.severity}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
