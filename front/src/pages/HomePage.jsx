import React, { useState } from 'react';
import '../styles/HomePage.css';
import { useCart } from '../hooks/useCart';

const products = [
  {
    id: 1,
    name: 'Букет роз',
    type: 'Розы',
    description: 'Красивый букет свежих роз',
    price: 1999.99,
    image: '/media/products/rose-bouquet.webp',
  },
  {
    id: 2,
    name: 'Букет ромашек',
    type: 'Ромашки',
    description: 'Лёгкий весенний букет ромашек',
    price: 1499.5,
    image: '/media/products/daisy-bouquet.webp',
  },
  {
    id: 3,
    name: 'Букет тюльпанов',
    type: 'Тюльпаны',
    description: 'Яркий букет тюльпанов разных цветов',
    price: 500,
    image: '/media/products/tulip-bouquet.webp',
  },
];

const MAP_IFRAME_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2244.5247921385373!2d37.62039341592994!3d55.75321598055314!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x414ab1c48f6b5e5d%3A0x8c3e3d6f21d8ee6!2sRed%20Square!5e0!3m2!1sen!2sru!4v1600000000000!5m2!1sen!2sru';

const MAP_LINK = 'https://www.google.com/maps?q=55.75321598055314,37.62039341592994';

export default function HomePage() {
  const { addToCart } = useCart();
  const [showMap, setShowMap] = useState(false);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-text">
          <h1>FlowerShop</h1>
          <p className="hero-subtitle">
            Лучшие букеты для любого события. Свежие цветы каждый день.
          </p>
          <p className="hero-address">Адрес: ул. Цветочная, 123, Москва, Россия</p>
          <div className="hero-features">
            <div>💐 Свежие цветы каждый день</div>
            <div>🚚 Быстрая доставка по Москве</div>
            <div>🎁 Упаковка в стильные букеты</div>
            <div>💳 Удобная оплата онлайн</div>
          </div>
        </div>
      </section>

      <section className="products-section container">
        <h2>Популярные букеты</h2>
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
                loading="lazy"
              />
              <h3>{product.name}</h3>
              <p>{product.type}</p>
              <p>{product.description}</p>
              <p>
                <strong>{product.price} ₽</strong>
              </p>
              <button className="product-add-btn" onClick={() => addToCart(product)}>
                Добавить в корзину
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="map-section container">
        <h2>Мы на карте</h2>
        <div className="map-container">
          {!showMap ? (
            <div className="map-placeholder">
              <p style={{ marginBottom: 12 }}>Карта загрузится по нажатию</p>

              
              <button
                className="product-add-btn"
                type="button"
                onClick={() => setShowMap(true)}
                style={{ maxWidth: 320 }}
              >
                Показать карту
              </button>

              <div style={{ marginTop: 10 }}>
                <a href={MAP_LINK} target="_blank" rel="noreferrer">
                  Открыть в Google Maps
                </a>
              </div>
            </div>
          ) : (
            <iframe
              title="FlowerShop Location"
              src={MAP_IFRAME_SRC}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}

          <div className="contacts-block">
            <h3>Контакты</h3>
            <p>📞 Телефон: +7 (495) 123-45-67</p>
            <p>✉ Email: info@flowershop.ru</p>
            <p>⏰ Режим работы: Пн–Вс, 09:00–21:00</p>
          </div>
        </div>
      </section>
    </div>
  );
}
