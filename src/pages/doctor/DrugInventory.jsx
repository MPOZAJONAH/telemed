import { useState } from 'react';
import { Search, AlertTriangle, RefreshCw } from 'lucide-react';
import { DRUG_CATALOG, INVENTORY_ALERTS } from '../../data/mockData';

export default function DrugInventory() {
  const [search, setSearch] = useState('');
  const filtered = DRUG_CATALOG.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Real-Time Drug Inventory</h1>
        <p>Live pharmacy stock view — prescribe from available inventory (Supabase Realtime)</p>
      </div>

      {/* Alerts */}
      {INVENTORY_ALERTS.length > 0 && (
        <div style={{ marginBottom: 16, padding: '12px 16px', borderRadius: 10, background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.15)' }}>
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={16} style={{ color: '#fbbf24' }} />
            <span style={{ fontSize: 13, fontWeight: 600, color: '#fbbf24' }}>Low Stock Alerts</span>
          </div>
          <div className="flex gap-3">
            {INVENTORY_ALERTS.map(a => (
              <span key={a.drug} className="badge badge-yellow">{a.drug}: {a.stock} units</span>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-3 mb-4">
        <div className="search-box" style={{ flex: 1 }}>
          <Search size={16} />
          <input placeholder="Search drug inventory..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%' }} />
        </div>
        <button className="btn btn-secondary"><RefreshCw size={14} /> Refresh</button>
      </div>

      <div className="table-wrapper card" style={{ padding: 0 }}>
        <table>
          <thead>
            <tr>
              <th>Drug Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Rx Required</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(drug => (
              <tr key={drug.id}>
                <td>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{drug.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{drug.manufacturer}</div>
                </td>
                <td><span className="badge badge-purple">{drug.category}</span></td>
                <td style={{ fontWeight: 500 }}>${drug.price.toFixed(2)}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="progress-bar" style={{ width: 60, height: 4 }}>
                      <div className="progress-fill" style={{
                        width: `${Math.min(100, (drug.stock / 500) * 100)}%`,
                        background: drug.stock > 200 ? '#34d399' : drug.stock > 100 ? '#fbbf24' : '#f87171',
                      }} />
                    </div>
                    <span style={{ fontSize: 12, color: drug.stock > 200 ? '#34d399' : drug.stock > 100 ? '#fbbf24' : '#f87171' }}>{drug.stock}</span>
                  </div>
                </td>
                <td>{drug.rxRequired ? <span className="badge badge-orange">Yes</span> : <span className="badge badge-green">OTC</span>}</td>
                <td>
                  <button className="btn btn-sm" style={{ background: 'rgba(251,146,60,0.12)', color: '#fb923c', borderColor: 'rgba(251,146,60,0.3)' }}>
                    Prescribe
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
