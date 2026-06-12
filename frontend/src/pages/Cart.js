import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, cartTotal, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();
  const tax = Math.round(cartTotal * 0.18);
  const shipping = cartTotal > 999 ? 0 : 99;

  if (!cart?.items?.length) return (
    <div className="container" style={{ paddingTop: '3rem' }}>
      <div className="empty-state">
        <div className="icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add some products to get started</p>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Shop Now</Link>
      </div>
    </div>
  );

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <h1 className="page-title">Shopping Cart ({cart.items.length} items)</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2rem', marginTop: '1.5rem' }}>
        <div>
          {cart.items.map(item => (
            <div key={item._id} style={{ display: 'flex', gap: '1rem', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1rem', marginBottom: '0.8rem' }}>
              <img src={item.product?.images?.[0] || 'https://via.placeholder.com/80'} alt={item.product?.name}
                style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <Link to={`/products/${item.product?._id}`} style={{ fontWeight: '500', fontSize: '0.95rem' }}>{item.product?.name}</Link>
                <div style={{ color: 'var(--primary-light)', fontWeight: '600', margin: '0.3rem 0' }}>₹{item.price?.toLocaleString()}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'var(--bg3)', borderRadius: '6px', padding: '0.2rem 0.4rem' }}>
                    <button onClick={() => updateQuantity(item._id, item.quantity - 1)} style={{ background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer', fontSize: '1rem', padding: '0 0.2rem' }}>−</button>
                    <span style={{ minWidth: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item._id, item.quantity + 1)} style={{ background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer', fontSize: '1rem', padding: '0 0.2rem' }}>+</button>
                  </div>
                  <button onClick={() => removeItem(item._id)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontSize: '0.82rem' }}>Remove</button>
                </div>
              </div>
              <div style={{ fontWeight: '700', fontSize: '1rem', alignSelf: 'center' }}>₹{(item.price * item.quantity).toLocaleString()}</div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div>
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', position: 'sticky', top: '90px' }}>
            <h3 style={{ marginBottom: '1.2rem', fontFamily: 'Syne', fontWeight: '700' }}>Order Summary</h3>
            {[['Subtotal', `₹${cartTotal.toLocaleString()}`], ['Tax (18%)', `₹${tax.toLocaleString()}`], ['Shipping', shipping === 0 ? 'FREE' : `₹${shipping}`]].map(([l, v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.7rem', fontSize: '0.9rem', color: 'var(--muted)' }}>
                <span>{l}</span><span style={{ color: 'var(--text)' }}>{v}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.8rem', marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '1.1rem' }}>
              <span>Total</span><span>₹{(cartTotal + tax + shipping).toLocaleString()}</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1.2rem', padding: '0.8rem' }}
              onClick={() => navigate('/checkout')}>Proceed to Checkout →</button>
            <Link to="/products" style={{ display: 'block', textAlign: 'center', color: 'var(--muted)', fontSize: '0.85rem', marginTop: '0.8rem' }}>← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
