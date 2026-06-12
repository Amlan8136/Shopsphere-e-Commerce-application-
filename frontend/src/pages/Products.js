import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import './Products.css';

const categories = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Beauty', 'Toys'];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'newest';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  useEffect(() => {
    setLoading(true);
    const params = { page: currentPage, limit: 12 };
    if (keyword) params.keyword = keyword;
    if (category) params.category = category;
    if (sort) params.sort = sort;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;

    api.get('/products', { params })
      .then(({ data }) => { setProducts(data.products); setTotal(data.total); setPages(data.pages); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [keyword, category, sort, minPrice, maxPrice, currentPage]);

  const updateFilter = (key, val) => {
    const p = new URLSearchParams(searchParams);
    if (val) p.set(key, val); else p.delete(key);
    setSearchParams(p);
    setCurrentPage(1);
  };

  return (
    <div className="products-page">
      <div className="container products-layout">
        {/* Sidebar */}
        <aside className="filter-sidebar">
          <h3>Filters</h3>
          <div className="filter-group">
            <h4>Category</h4>
            <button className={`filter-btn ${!category ? 'active' : ''}`} onClick={() => updateFilter('category', '')}>All</button>
            {categories.map(c => (
              <button key={c} className={`filter-btn ${category === c ? 'active' : ''}`} onClick={() => updateFilter('category', c)}>{c}</button>
            ))}
          </div>
          <div className="filter-group">
            <h4>Price Range</h4>
            <input type="number" placeholder="Min ₹" defaultValue={minPrice} onBlur={e => updateFilter('minPrice', e.target.value)} style={{ marginBottom: '0.5rem' }} />
            <input type="number" placeholder="Max ₹" defaultValue={maxPrice} onBlur={e => updateFilter('maxPrice', e.target.value)} />
          </div>
          <button className="btn btn-outline" style={{ width: '100%', marginTop: '1rem' }} onClick={() => setSearchParams({})}>Clear Filters</button>
        </aside>

        {/* Main */}
        <div className="products-main">
          <div className="products-toolbar">
            <p className="results-count">{total} products found {keyword && `for "${keyword}"`}</p>
            <select value={sort} onChange={e => updateFilter('sort', e.target.value)} className="sort-select">
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {loading ? <div className="spinner" /> : (
            <>
              {products.length === 0 ? (
                <div className="empty-state">
                  <div className="icon">🔍</div>
                  <h3>No products found</h3>
                  <p>Try different filters or keywords</p>
                </div>
              ) : (
                <div className="products-grid-main">
                  {products.map(p => <ProductCard key={p._id} product={p} />)}
                </div>
              )}
              {pages > 1 && (
                <div className="pagination">
                  {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
                    <button key={p} className={`page-btn ${p === currentPage ? 'active' : ''}`} onClick={() => setCurrentPage(p)}>{p}</button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
