import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import './Home.css';

const categories = [
  { name: 'Electronics', icon: '💻' }, { name: 'Clothing', icon: '👕' },
  { name: 'Books', icon: '📚' }, { name: 'Sports', icon: '⚽' },
  { name: 'Home', icon: '🏠' }, { name: 'Beauty', icon: '✨' },
];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/products/featured')
      .then(({ data }) => setFeatured(data.products))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <h1>Discover Amazing <span>Products</span></h1>
            <p>Shop the latest electronics, fashion, books and more — delivered to your door.</p>
            <div className="hero-search">
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="What are you looking for?"
                onKeyDown={e => e.key === 'Enter' && navigate(`/products?keyword=${search}`)} />
              <button className="btn btn-primary" onClick={() => navigate(`/products?keyword=${search}`)}>Search</button>
            </div>
          </div>
          <div className="hero-visual">🛍️</div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-heading">Shop by Category</h2>
          <div className="categories-grid">
            {categories.map(c => (
              <Link key={c.name} to={`/products?category=${c.name}`} className="cat-card">
                <span className="cat-icon">{c.icon}</span>
                <span className="cat-name">{c.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-heading">Featured Products</h2>
            <Link to="/products" className="see-all">See All →</Link>
          </div>
          {loading ? <div className="spinner" /> : (
            <div className="products-grid">
              {featured.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* Banner */}
      <section className="promo-banner">
        <div className="container">
          <div className="promo-inner">
            <div>
              <h3>Free Shipping</h3>
              <p>On orders above ₹999</p>
            </div>
            <div>
              <h3>Secure Payments</h3>
              <p>100% secure transactions</p>
            </div>
            <div>
              <h3>Easy Returns</h3>
              <p>7-day return policy</p>
            </div>
            <div>
              <h3>24/7 Support</h3>
              <p>Dedicated support team</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
