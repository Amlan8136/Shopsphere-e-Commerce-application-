import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo">🛍️ ShopSphere</Link>

        <div className="nav-search">
          <input placeholder="Search products..." onKeyDown={(e) => e.key === 'Enter' && navigate(`/products?keyword=${e.target.value}`)} />
          <span>🔍</span>
        </div>

        <div className="nav-actions">
          <Link to="/products" className="nav-link">Products</Link>
          {isAdmin && <Link to="/admin" className="nav-link admin-link">⚙️ Admin</Link>}
          <Link to="/cart" className="nav-cart">
            🛒
            {itemCount > 0 && <span className="badge">{itemCount}</span>}
          </Link>
          {user ? (
            <div className="nav-user">
              <button className="nav-user-btn">👤 {user.name.split(' ')[0]}</button>
              <div className="nav-dropdown">
                <Link to="/profile">My Profile</Link>
                <Link to="/orders">My Orders</Link>
                <button onClick={handleLogout}>Logout</button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Link to="/login" className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Login</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
