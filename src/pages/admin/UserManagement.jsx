import { useState } from 'react';
import { Search, UserPlus, Edit, Trash2, Shield, Mail, MoreVertical } from 'lucide-react';
import { USERS } from '../../data/mockData';

const ROLE_COLORS = {
  patient: '#38bdf8', doctor: '#34d399', pharmacist: '#a78bfa', labtech: '#fb923c', admin: '#f87171'
};

export default function UserManagement() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);

  const allUsers = Object.entries(USERS).map(([role, u]) => ({ ...u, role }));
  // Duplicate to simulate more users
  const users = [...allUsers, ...allUsers.map((u, i) => ({ ...u, id: `dup-${i}`, name: u.name + ' (2)', email: `alt_${u.email}` }))];
  const filtered = users.filter(u =>
    (roleFilter === 'all' || u.role === roleFilter) &&
    (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1>User Management</h1>
          <p>View, create, and manage platform users</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <UserPlus size={14} /> Add User
        </button>
      </div>

      {/* Filters */}
      <div className="card mb-4">
        <div className="flex gap-3 items-center flex-wrap">
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="form-input" placeholder="Search users…" value={search} onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: 36 }} />
          </div>
          <div className="tabs" style={{ margin: 0 }}>
            {['all', 'patient', 'doctor', 'pharmacist', 'labtech', 'admin'].map(r => (
              <button key={r} className={`tab ${roleFilter === r ? 'active' : ''}`} onClick={() => setRoleFilter(r)}>
                {r === 'all' ? 'All' : r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th style={{ width: 100 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u, i) => (
              <tr key={u.id + '-' + i}>
                <td>
                  <div className="flex items-center gap-2">
                    <div style={{
                      width: 32, height: 32, borderRadius: '50%',
                      background: `${ROLE_COLORS[u.role]}22`, color: ROLE_COLORS[u.role],
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 13, fontWeight: 700,
                    }}>{u.name[0]}</div>
                    <span style={{ fontWeight: 500 }}>{u.name}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{u.email}</td>
                <td>
                  <span className="badge" style={{
                    background: `${ROLE_COLORS[u.role]}22`, color: ROLE_COLORS[u.role],
                    border: `1px solid ${ROLE_COLORS[u.role]}44`
                  }}>{u.role}</span>
                </td>
                <td><span className="badge badge-success">Active</span></td>
                <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>2025-01-15</td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn btn-sm btn-secondary" title="Edit"><Edit size={12} /></button>
                    <button className="btn btn-sm btn-secondary" title="Reset password"><Shield size={12} /></button>
                    <button className="btn btn-sm btn-secondary" title="Delete" style={{ color: '#f87171' }}><Trash2 size={12} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add User Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 440 }}>
            <h2 style={{ fontSize: 16, marginBottom: 16 }}>Add New User</h2>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="john@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Role</label>
              <select className="form-input">
                <option>Patient</option><option>Doctor</option><option>Pharmacist</option>
                <option>Lab Technician</option><option>Admin</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Temporary Password</label>
              <input className="form-input" type="password" placeholder="••••••••" />
            </div>
            <div className="flex gap-2 mt-3" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowModal(false)}><UserPlus size={14} /> Create User</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
