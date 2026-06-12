import React, { useState, useEffect } from 'react';
import api from '../utils/api';

const statusColors = { processing: '#f59e0b', confirmed: '#6366f1', shipped: '#3b82f6', delivered: '#10b981', cancelled: '#ef4444' };

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/myorders').then(({ data }) => setOrders(data.orders)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner" />;

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <h1 className="page-title">My Orders</h1>
      {orders.length === 0 ? (
        <div className="empty-state" style={{ marginTop: '2rem' }}>
          <div className="icon">📦</div>
          <h3>No orders yet</h3>
          <p>Start shopping to see your orders here</p>
        </div>
      ) : (
        <div style={{ marginTop: '1.5rem', display: 'grid', gap: '1rem' }}>
          {orders.map(order => (
            <div key={order._id} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '0.2rem' }}>Order ID</p>
                  <p style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>#{order._id.slice(-8).toUpperCase()}</p>
                </div>
                <span style={{ background: statusColors[order.orderStatus] + '22', color: statusColors[order.orderStatus], padding: '0.3rem 0.8rem', borderRadius: '2rem', fontSize: '0.8rem', fontWeight: '600', textTransform: 'capitalize' }}>
                  {order.orderStatus}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                {order.items.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'var(--bg3)', padding: '0.3rem 0.6rem', borderRadius: '6px', fontSize: '0.82rem' }}>
                    <span>{item.name?.slice(0, 20)}</span>
                    <span style={{ color: 'var(--muted)' }}>×{item.quantity}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: '0.8rem', fontSize: '0.88rem' }}>
                <span style={{ color: 'var(--muted)' }}>{new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                <span style={{ fontWeight: '700' }}>₹{order.totalPrice.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
