import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <div className="footer-brand">
        <div className="footer-logo">🛍️ ShopSphere</div>
        <p>Modern e-commerce built with React & Node.js</p>
      </div>
      <div className="footer-links">
        <h4>Shop</h4>
        <Link to="/products">All Products</Link>
        <Link to="/products?category=Electronics">Electronics</Link>
        <Link to="/products?category=Clothing">Clothing</Link>
      </div>
      <div className="footer-links">
        <h4>Account</h4>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/orders">My Orders</Link>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© 2025 ShopSphere — Built by Amlan Rout</p>
    </div>
  </footer>
);

export default Footer;
