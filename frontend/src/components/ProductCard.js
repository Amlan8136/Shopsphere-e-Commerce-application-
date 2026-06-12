import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const Stars = ({ rating }) => {
  return <span className="stars">{'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}</span>;
};

const ProductCard = ({ product }) => {
  const { addToCart, loading } = useCart();
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`} className="product-img-wrap">
        <img src={product.images[0] || 'https://via.placeholder.com/300x300?text=No+Image'} alt={product.name} />
        {discount && <span className="discount-badge">-{discount}%</span>}
        {product.stock === 0 && <div className="out-of-stock">Out of Stock</div>}
      </Link>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <Link to={`/products/${product._id}`} className="product-name">{product.name}</Link>
        <div className="product-rating">
          <Stars rating={product.rating} />
          <span className="review-count">({product.numReviews})</span>
        </div>
        <div className="product-price-row">
          <span className="product-price">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="product-orig-price">₹{product.originalPrice.toLocaleString()}</span>
          )}
        </div>
        <button
          className="btn btn-primary add-cart-btn"
          onClick={() => addToCart(product._id)}
          disabled={product.stock === 0 || loading}
        >
          {product.stock === 0 ? 'Out of Stock' : '+ Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
