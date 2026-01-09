import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('/api/getUsers.php', {
      credentials: 'include',
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) setUser(data.user);
      });
  }, []);

  const handleAddToCart = e => {
    e.stopPropagation();
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} добавлен в корзину`);
  };

  return (
    <div
      className="product-card"
      style={{ minHeight: 360 }}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div
        style={{
          width: '100%',
          height: 200,
          overflow: 'hidden',
          borderRadius: 12,
        }}
      >
        <img
          src={`/media/products/${product.image}`}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <h3 style={{ marginTop: 12 }}>{product.name}</h3>
      <p className="price">{product.price} ₽</p>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
        <button
          onClick={handleAddToCart}
          style={{
            padding: '8px 12px',
            background: '#111',
            color: '#fff',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer',
            flex: 1,
            marginRight: user ? 8 : 0,
          }}
        >
          В корзину
        </button>
      </div>
    </div>
  );
}
