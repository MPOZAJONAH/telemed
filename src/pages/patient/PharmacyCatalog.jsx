import { useState } from 'react';
import { Search, ShoppingCart, Filter, Star, Plus, Minus, X } from 'lucide-react';
import { DRUG_CATALOG } from '../../data/mockData';

export default function PharmacyCatalog() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const categories = ['All', ...new Set(DRUG_CATALOG.map(d => d.category))];
  const filtered = DRUG_CATALOG.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || d.category === category;
    return matchSearch && matchCat;
  });

  const addToCart = (drug) => {
    const existing = cart.find(c => c.id === drug.id);
    if (existing) {
      setCart(cart.map(c => c.id === drug.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...drug, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => setCart(cart.filter(c => c.id !== id));
  const updateQty = (id, delta) => {
    setCart(cart.map(c => c.id === id ? { ...c, qty: Math.max(1, c.qty + delta) } : c));
  };
  const cartTotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  return (
    <div className="fade-in">
      <div className="flex justify-between items-center mb-4">
        <div className="page-header" style={{ marginBottom: 0 }}>
          <h1>Online Pharmacy</h1>
          <p>Search, compare, and order medications — Rx validation included</p>
        </div>
        <button className="btn btn-secondary" onClick={() => setShowCart(true)} style={{ position: 'relative' }}>
          <ShoppingCart size={16} /> Cart ({cart.length})
          {cart.length > 0 && <span style={{ position: 'absolute', top: -6, right: -6, width: 18, height: 18, borderRadius: '50%', background: 'var(--accent-teal)', color: '#000', fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{cart.length}</span>}
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-4">
        <div className="search-box" style={{ flex: 1 }}>
          <Search size={16} />
          <input placeholder="Search drugs by name, category..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%' }} />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={14} style={{ color: 'var(--text-muted)' }} />
          {categories.map(cat => (
            <button key={cat} className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Drug Grid */}
      <div className="grid-3">
        {filtered.map(drug => (
          <div key={drug.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="flex justify-between items-center mb-3">
              <span style={{ fontSize: 32 }}>{drug.image}</span>
              {drug.rxRequired && <span className="badge badge-orange">Rx Required</span>}
              {!drug.rxRequired && <span className="badge badge-green">OTC</span>}
            </div>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{drug.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>{drug.description}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 12 }}>
              {drug.manufacturer} · {drug.stock > 100 ? <span style={{ color: '#34d399' }}>In Stock</span> : <span style={{ color: '#fbbf24' }}>Low Stock ({drug.stock})</span>}
            </div>
            <div className="flex justify-between items-center" style={{ marginTop: 'auto' }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent-teal)' }}>${drug.price.toFixed(2)}</div>
              <button className="btn btn-primary btn-sm" onClick={() => addToCart(drug)}>
                <ShoppingCart size={14} /> Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Modal */}
      {showCart && (
        <div className="modal-overlay" onClick={() => setShowCart(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 560 }}>
            <div className="modal-header">
              <div className="modal-title">Shopping Cart</div>
              <button onClick={() => setShowCart(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
            </div>
            {cart.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                <ShoppingCart size={40} style={{ marginBottom: 12, opacity: 0.3 }} />
                <div>Your cart is empty</div>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center gap-3" style={{ padding: '10px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                      <span style={{ fontSize: 24 }}>{item.image}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{item.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>${item.price.toFixed(2)} each</div>
                        {item.rxRequired && <span className="badge badge-orange" style={{ marginTop: 4 }}>Requires Prescription</span>}
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="btn btn-secondary btn-sm" onClick={() => updateQty(item.id, -1)} style={{ padding: '2px 6px' }}><Minus size={12} /></button>
                        <span style={{ fontSize: 14, fontWeight: 600, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                        <button className="btn btn-secondary btn-sm" onClick={() => updateQty(item.id, 1)} style={{ padding: '2px 6px' }}><Plus size={12} /></button>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent-teal)', minWidth: 60, textAlign: 'right' }}>
                        ${(item.price * item.qty).toFixed(2)}
                      </div>
                      <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={16} /></button>
                    </div>
                  ))}
                </div>
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>Total</span>
                  <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent-teal)' }}>${cartTotal.toFixed(2)}</span>
                </div>
                <button className="btn btn-primary w-full btn-lg" style={{ justifyContent: 'center' }}>
                  Checkout via Stripe
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
