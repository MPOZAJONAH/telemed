import { useState } from 'react';
import { Search, Plus, Minus, AlertTriangle, RefreshCw, Download } from 'lucide-react';
import { DRUG_CATALOG } from '../../data/mockData';

export default function Inventory() {
  const [search, setSearch] = useState('');
  const [inventory, setInventory] = useState(DRUG_CATALOG);
  const filtered = inventory.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));

  const updateStock = (id, delta) => {
    setInventory(inventory.map(d => d.id === id ? { ...d, stock: Math.max(0, d.stock + delta) } : d));
  };

  return (
    <div className="fade-in">
      <div className="flex justify-between items-center mb-4">
        <div className="page-header" style={{ marginBottom: 0 }}>
          <h1>Inventory Management</h1>
          <p>Real-time stock levels, reorder alerts — synced via Supabase Realtime</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-secondary"><Download size={14} /> Export</button>
          <button className="btn btn-primary"><Plus size={14} /> Add Product</button>
        </div>
      </div>

      <div className="search-box mb-4" style={{ maxWidth: 500 }}>
        <Search size={16} />
        <input placeholder="Search inventory..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%' }} />
      </div>

      <div className="table-wrapper card" style={{ padding: 0 }}>
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock Level</th>
              <th>Type</th>
              <th>Adjust Stock</th>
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
                    <div className="progress-bar" style={{ width: 80, height: 6 }}>
                      <div className="progress-fill" style={{
                        width: `${Math.min(100, (drug.stock / 500) * 100)}%`,
                        background: drug.stock > 200 ? '#34d399' : drug.stock > 100 ? '#fbbf24' : '#f87171',
                      }} />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 600, color: drug.stock > 200 ? '#34d399' : drug.stock > 100 ? '#fbbf24' : '#f87171', minWidth: 36 }}>
                      {drug.stock}
                    </span>
                    {drug.stock < 100 && <AlertTriangle size={14} style={{ color: '#f87171' }} />}
                  </div>
                </td>
                <td>{drug.rxRequired ? <span className="badge badge-orange">Rx</span> : <span className="badge badge-green">OTC</span>}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <button className="btn btn-sm btn-secondary" style={{ padding: '2px 8px' }} onClick={() => updateStock(drug.id, -10)}>
                      <Minus size={12} />
                    </button>
                    <button className="btn btn-sm btn-secondary" style={{ padding: '2px 8px' }} onClick={() => updateStock(drug.id, 10)}>
                      <Plus size={12} />
                    </button>
                    <button className="btn btn-sm btn-secondary" style={{ padding: '2px 8px' }}>
                      <RefreshCw size={12} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
