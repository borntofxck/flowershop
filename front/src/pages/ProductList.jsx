import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';
import '../styles/ProductList.css';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('none');

  useEffect(() => {
    fetch('/api/getProducts.php', {
      credentials: 'include',
    })
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'price_asc') return a.price - b.price;
    if (sort === 'price_desc') return b.price - a.price;
    return 0;
  });

  return (
    <div className="product-list-container">
      <h2 className="section-title">Каталог</h2>

      <div className="filters-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="Поиск товара..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <Filters sort={sort} onSortChange={setSort} />
      </div>

      {loading ? (
        <div className="product-grid">
          {Array(6)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="product-card skeleton">
                <div className="skeleton-img" />
                <div className="skeleton-text" />
                <div className="skeleton-text" />
              </div>
            ))}
        </div>
      ) : (
        <div className="product-grid">
          {sorted.map(p => (
            <ProductCard key={p.id} product={p} large />
          ))}
        </div>
      )}
    </div>
  );
}
