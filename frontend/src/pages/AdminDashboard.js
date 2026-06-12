import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';

const statusColors = { processing: '#f59e0b', confirmed: '#6366f1', shipped: '#3b82f6', delivered: '#10b981', cancelled: '#ef4444' };

const AdminDashboard = () => {
  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ revenue: 0, orders: 0, products: 0, users: 0 });
  const [loading, setLoading] = useState(true);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', category: 'Electronics', stock: '', brand: '', images: [''] });

  useEffect(() => {
    Promise.all([
      api.get('/orders'),
      api.get('/products?limit=50'),
      api.get('/users'),
    ]).then(([o, p, u]) => {
      setOrders(o.data.orders);
      setProducts(p.data.products);
      setUsers(u.data.users);
      setStats({ revenue: o.data.totalRevenue, orders: o.data.count, products: p.data.total, users: u.data.count });
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, orderStatus) => {
    try {
      await api.put(`/orders/${id}/status`, { orderStatus });
      setOrders(orders.map(o => o._id === id ? { ...o, orderStatus } : o));
      toast.success('Status updated');
    } catch { toast.error('Failed'); }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try { await api.delete(`/products/${id}`); setProducts(products.filter(p => p._id !== id)); toast.success('Deleted'); }
    catch { toast.error('Failed'); }
  };

  const addProduct = async () => {
    try {
      const payload = { ...newProduct, price: Number(newProduct.price), stock: Number(newProduct.stock) };
      const { data } = await api.post('/products', payload);
      setProducts([data.product, ...products]);
      setNewProduct({ name: '', description: '', price: '', category: 'Electronics', stock: '', brand: '', images: [''] });
      toast.success('Product added!');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  if (loading) return <div className="spinner" />;

  const tabs = ['orders', 'products', 'users', 'addProduct'];
  const tabLabels = { orders: '📦 Orders', products: '🏪 Products', users: '👥 Users', addProduct: '➕ Add Product' };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <h1 className="page-title">Admin Dashboard</h1>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', margin: '1.5rem 0' }}>
        {[['Total Revenue', `₹${stats.revenue?.toLocaleString()}`, '💰'], ['Orders', stats.orders, '📦'], ['Products', stats.products, '🏪'], ['Users', stats.users, '👥']].map(([label, val, icon]) => (
          <div key={label} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '1.6rem', marginBottom: '0.3rem' }}>{icon}</div>
            <div style={{ fontSize: '1.4rem', fontWeight: '700', fontFamily: 'Syne' }}>{val}</div>
            <div style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--border)', marginBottom: '1.5rem', overflowX: 'auto' }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ background: 'none', border: 'none', padding: '0.7rem 1rem', color: tab === t ? 'var(--primary-light)' : 'var(--muted)', borderBottom: tab === t ? '2px solid var(--primary)' : '2px solid transparent', cursor: 'pointer', fontSize: '0.88rem', fontWeight: tab === t ? '600' : '400', whiteSpace: 'nowrap' }}>
            {tabLabels[t]}
          </button>
        ))}
      </div>

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['Order ID', 'Customer', 'Total', 'Payment', 'Status', 'Update'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '0.7rem 0.5rem', color: 'var(--muted)', fontWeight: '600' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o._id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '0.8rem 0.5rem', fontFamily: 'monospace', fontSize: '0.78rem' }}>#{o._id.slice(-6).toUpperCase()}</td>
                  <td style={{ padding: '0.8rem 0.5rem' }}>{o.user?.name || 'N/A'}</td>
                  <td style={{ padding: '0.8rem 0.5rem', fontWeight: '600' }}>₹{o.totalPrice?.toLocaleString()}</td>
                  <td style={{ padding: '0.8rem 0.5rem' }}>{o.paymentMethod}</td>
                  <td style={{ padding: '0.8rem 0.5rem' }}>
                    <span style={{ background: statusColors[o.orderStatus] + '22', color: statusColors[o.orderStatus], padding: '0.2rem 0.6rem', borderRadius: '2rem', fontSize: '0.75rem', fontWeight: '600', textTransform: 'capitalize' }}>{o.orderStatus}</span>
                  </td>
                  <td style={{ padding: '0.8rem 0.5rem' }}>
                    <select value={o.orderStatus} onChange={e => updateStatus(o._id, e.target.value)}
                      style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--text)', padding: '0.25rem 0.4rem', fontSize: '0.78rem' }}>
                      {['processing', 'confirmed', 'shipped', 'delivered', 'cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Products Tab */}
      {tab === 'products' && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['Product', 'Category', 'Price', 'Stock', 'Actions'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '0.7rem 0.5rem', color: 'var(--muted)', fontWeight: '600' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '0.8rem 0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <img src={p.images[0]} alt={p.name} style={{ width: '36px', height: '36px', objectFit: 'cover', borderRadius: '6px' }} />
                      <span>{p.name.slice(0, 30)}{p.name.length > 30 ? '...' : ''}</span>
                    </div>
                  </td>
                  <td style={{ padding: '0.8rem 0.5rem' }}>{p.category}</td>
                  <td style={{ padding: '0.8rem 0.5rem', fontWeight: '600' }}>₹{p.price.toLocaleString()}</td>
                  <td style={{ padding: '0.8rem 0.5rem', color: p.stock < 10 ? 'var(--danger)' : 'var(--success)' }}>{p.stock}</td>
                  <td style={{ padding: '0.8rem 0.5rem' }}>
                    <button className="btn btn-danger" style={{ padding: '0.3rem 0.7rem', fontSize: '0.78rem' }} onClick={() => deleteProduct(p._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Users Tab */}
      {tab === 'users' && (
        <div style={{ display: 'grid', gap: '0.7rem' }}>
          {users.map(u => (
            <div key={u._id} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <div style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, var(--primary), #f59e0b)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', color: '#fff', fontSize: '0.9rem', flexShrink: 0 }}>
                  {u.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p style={{ fontWeight: '500', fontSize: '0.9rem' }}>{u.name}</p>
                  <p style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{u.email}</p>
                </div>
              </div>
              <span className="tag">{u.role}</span>
            </div>
          ))}
        </div>
      )}

      {/* Add Product Tab */}
      {tab === 'addProduct' && (
        <div style={{ maxWidth: '600px', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1.2rem', fontFamily: 'Syne' }}>Add New Product</h3>
          {[['Product Name', 'name', 'text'], ['Brand', 'brand', 'text'], ['Description', 'description', 'text'], ['Price (₹)', 'price', 'number'], ['Stock', 'stock', 'number'], ['Image URL', 'images', 'text']].map(([label, key, type]) => (
            <div key={key} style={{ marginBottom: '0.8rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--muted)', marginBottom: '0.3rem' }}>{label}</label>
              <input type={type} value={key === 'images' ? newProduct.images[0] : newProduct[key]}
                onChange={e => setNewProduct({ ...newProduct, [key]: key === 'images' ? [e.target.value] : e.target.value })}
                style={{ width: '100%', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.6rem 0.8rem', color: 'var(--text)', fontSize: '0.88rem' }} />
            </div>
          ))}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--muted)', marginBottom: '0.3rem' }}>Category</label>
            <select value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
              style={{ width: '100%', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.6rem 0.8rem', color: 'var(--text)', fontSize: '0.88rem' }}>
              {['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Beauty', 'Toys', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.8rem' }} onClick={addProduct}>Add Product</button>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
