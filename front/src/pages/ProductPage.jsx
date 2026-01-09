import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import '../styles/modern.css';

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/getProduct.php?id=${id}`);
        const data = await res.json();
        if (data.success) setProduct(data.product);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading) return <p>Загрузка...</p>;
  if (!product) return <p>Товар не найден</p>;

  return (
    <div className="product-page container">
      <div className="product-detail">
        <img
          src={`/media/products/${product.image}`}
          alt={product.name}
          className="product-image"
        />
        <div className="product-info">
          <h2>{product.name}</h2>
          <p>
            <strong>Тип:</strong> {product.type}
          </p>
          <p>{product.description}</p>
          <p>
            <strong>Цена:</strong> {product.price} ₽
          </p>
          <button className="product-add-btn" onClick={() => addToCart(product)}>
            Добавить в корзину
          </button>
        </div>
      </div>
    </div>
  );
}
