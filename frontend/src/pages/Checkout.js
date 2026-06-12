import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

export const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', street: '', city: '', state: '', zip: '', phone: '' });
  const [payment, setPayment] = useState('COD');
  const [loading, setLoading] = useState(false);
  const tax = Math.round(cartTotal * 0.18);
  const shipping = cartTotal > 999 ? 0 : 99;
  const total = cartTotal + tax + shipping;

  const handleSubmit = async () => {
    if (!form.name || !form.street || !form.city || !form.state || !form.zip) return toast.error('Fill all fields');
    setLoading(true);
    try {
      const { data } = await api.post('/orders', { shippingAddress: form, paymentMethod: payment });
      await clearCart();
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (err) { toast.error(err.response?.data?.message || 'Order failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <h1 className="page-title">Checkout</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2rem', marginTop: '1.5rem' }}>
        <div>
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', marginBottom: '1.2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontFamily: 'Syne' }}>Shipping Address</h3>
            {[['Full Name', 'name', 'text'], ['Street Address', 'street', 'text'], ['City', 'city', 'text'], ['State', 'state', 'text'], ['ZIP Code', 'zip', 'text'], ['Phone', 'phone', 'tel']].map(([label, key, type]) => (
              <div key={key} style={{ marginBottom: '0.8rem' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--muted)', marginBottom: '0.3rem' }}>{label}</label>
                <input type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
                  style={{ width: '100%', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.6rem 0.9rem', color: 'var(--text)', fontSize: '0.9rem' }} />
              </div>
            ))}
          </div>
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem', fontFamily: 'Syne' }}>Payment Method</h3>
            {['COD', 'UPI', 'Card'].map(m => (
              <label key={m} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', padding: '0.7rem', marginBottom: '0.4rem', background: payment === m ? 'rgba(99,102,241,0.1)' : 'var(--bg3)', borderRadius: '8px', cursor: 'pointer', border: `1px solid ${payment === m ? 'var(--primary)' : 'var(--border)'}` }}>
                <input type="radio" checked={payment === m} onChange={() => setPayment(m)} />
                <span style={{ fontSize: '0.9rem' }}>{m === 'COD' ? '💵 Cash on Delivery' : m === 'UPI' ? '📱 UPI / QR Code' : '💳 Credit / Debit Card'}</span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', position: 'sticky', top: '90px' }}>
            <h3 style={{ marginBottom: '1rem', fontFamily: 'Syne', fontWeight: '700' }}>Order Summary</h3>
            {cart?.items?.map(i => (
              <div key={i._id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--muted)' }}>{i.product?.name?.slice(0, 25)}... ×{i.quantity}</span>
                <span>₹{(i.price * i.quantity).toLocaleString()}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.8rem', marginTop: '0.5rem' }}>
              {[['Subtotal', `₹${cartTotal.toLocaleString()}`], ['Tax', `₹${tax.toLocaleString()}`], ['Shipping', shipping === 0 ? 'FREE' : `₹${shipping}`]].map(([l, v]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.85rem', color: 'var(--muted)' }}>
                  <span>{l}</span><span style={{ color: 'var(--text)' }}>{v}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '1.05rem', borderTop: '1px solid var(--border)', paddingTop: '0.7rem', marginTop: '0.5rem' }}>
                <span>Total</span><span>₹{total.toLocaleString()}</span>
              </div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.8rem', marginTop: '1.2rem' }}
              onClick={handleSubmit} disabled={loading}>
              {loading ? 'Placing Order...' : '✅ Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
