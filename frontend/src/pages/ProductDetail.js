import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Stars = ({ rating, interactive, onChange }) => {
  const [hover, setHover] = useState(0);
  return (
    <span className="stars" style={{ fontSize: interactive ? '1.5rem' : '0.9rem', cursor: interactive ? 'pointer' : 'default' }}>
      {[1,2,3,4,5].map(i => (
        <span key={i}
          style={{ color: i <= (hover || rating) ? '#f59e0b' : '#444' }}
          onMouseEnter={() => interactive && setHover(i)}
          onMouseLeave={() => interactive && setHover(0)}
          onClick={() => interactive && onChange && onChange(i)}>★</span>
      ))}
    </span>
  );
};

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [tab, setTab] = useState('desc');
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(({ data }) => setProduct(data.product))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const submitReview = async () => {
    try {
      await api.post(`/products/${id}/reviews`, review);
      toast.success('Review submitted!');
      const { data } = await api.get(`/products/${id}`);
      setProduct(data.product);
      setReview({ rating: 5, comment: '' });
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  if (loading) return <div className="spinner" />;
  if (!product) return <div className="container" style={{ paddingTop: '2rem' }}>Product not found</div>;

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginBottom: '3rem' }}>
        <div>
          <img src={product.images[0] || 'https://via.placeholder.com/500'} alt={product.name}
            style={{ width: '100%', borderRadius: '12px', border: '1px solid var(--border)' }} />
        </div>
        <div>
          <span className="tag">{product.category}</span>
          <h1 style={{ fontFamily: 'Syne', fontSize: '1.8rem', fontWeight: '700', margin: '0.8rem 0' }}>{product.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Stars rating={product.rating} />
            <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>({product.numReviews} reviews)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '2rem', fontWeight: '700' }}>₹{product.price.toLocaleString()}</span>
            {product.originalPrice && <span style={{ color: 'var(--muted)', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString()}</span>}
          </div>
          <p style={{ color: 'var(--muted)', lineHeight: '1.7', marginBottom: '1.5rem' }}>{product.description}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg3)', borderRadius: '8px', padding: '0.3rem 0.5rem' }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ background: 'none', border: 'none', color: 'var(--text)', fontSize: '1.2rem', cursor: 'pointer', padding: '0 0.3rem' }}>−</button>
              <span style={{ minWidth: '2rem', textAlign: 'center', fontWeight: '600' }}>{qty}</span>
              <button onClick={() => setQty(Math.min(product.stock, qty + 1))} style={{ background: 'none', border: 'none', color: 'var(--text)', fontSize: '1.2rem', cursor: 'pointer', padding: '0 0.3rem' }}>+</button>
            </div>
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => addToCart(product._id, qty)} disabled={product.stock === 0}>
              {product.stock === 0 ? 'Out of Stock' : '🛒 Add to Cart'}
            </button>
          </div>
          <div style={{ color: product.stock > 0 ? 'var(--success)' : 'var(--danger)', fontSize: '0.85rem' }}>
            {product.stock > 0 ? `✅ In Stock (${product.stock} left)` : '❌ Out of Stock'}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--border)', marginBottom: '1.5rem' }}>
        {['desc', 'reviews'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ background: 'none', border: 'none', padding: '0.7rem 1.2rem', color: tab === t ? 'var(--primary-light)' : 'var(--muted)', borderBottom: tab === t ? '2px solid var(--primary)' : '2px solid transparent', cursor: 'pointer', fontSize: '0.9rem', fontWeight: tab === t ? '600' : '400' }}>
            {t === 'desc' ? 'Description' : `Reviews (${product.numReviews})`}
          </button>
        ))}
      </div>

      {tab === 'desc' && <p style={{ color: 'var(--muted)', lineHeight: '1.8' }}>{product.description}</p>}
      {tab === 'reviews' && (
        <div>
          {product.reviews.map((r, i) => (
            <div key={i} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1rem', marginBottom: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                <strong style={{ fontSize: '0.9rem' }}>{r.name}</strong>
                <Stars rating={r.rating} />
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>{r.comment}</p>
            </div>
          ))}
          {user && (
            <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1.2rem', marginTop: '1.5rem' }}>
              <h4 style={{ marginBottom: '0.8rem' }}>Write a Review</h4>
              <Stars rating={review.rating} interactive onChange={r => setReview({ ...review, rating: r })} />
              <textarea value={review.comment} onChange={e => setReview({ ...review, comment: e.target.value })}
                placeholder="Share your experience..."
                style={{ width: '100%', marginTop: '0.8rem', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.7rem', color: 'var(--text)', fontSize: '0.9rem', resize: 'vertical', minHeight: '80px' }} />
              <button className="btn btn-primary" style={{ marginTop: '0.7rem' }} onClick={submitReview}>Submit Review</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export { ProductDetail };
export default ProductDetail;
