import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/NotFound.css';

const suggestions = [
  {
    id: 's1',
    name: 'Букет роз',
    type: 'Розы',
    description: 'Классика, которая всегда уместна',
    image: '/media/products/rose-bouquet.webp',
    to: '/products',
  },
  {
    id: 's2',
    name: 'Букет тюльпанов',
    type: 'Тюльпаны',
    description: 'Ярко и по-весеннему',
    image: '/media/products/tulip-bouquet.webp',
    to: '/products',
  },
  {
    id: 's3',
    name: 'Контакты',
    type: 'Как нас найти',
    description: 'Адрес, телефон и режим работы',
    image: '/media/products/daisy-bouquet.webp',
    to: '/contacts',
  },
];

export default function NotFound() {
  const location = useLocation();

  return (
    <div className="notfound-page">
      <section className="hero-section notfound-hero">
        <div className="hero-text">
          <h1>404</h1>
          <p className="hero-subtitle">
            Упс… страницы <span className="notfound-path">{location.pathname}</span> не существует.
          </p>

          <div className="notfound-actions">
            <Link className="product-add-btn notfound-btn" to="/homepage">
              На главную
            </Link>
            <Link className="notfound-link" to="/products">
              Перейти к каталогу →
            </Link>
          </div>

          <div className="hero-features">
            <div>💐 Свежие букеты каждый день</div>
            <div>🚚 Доставка по Москве</div>
            <div>🎁 Стильная упаковка</div>
            <div>💳 Удобная оплата</div>
          </div>
        </div>
      </section>

      <section className="container notfound-section">
        <h2 className="section-title">Попробуйте эти разделы</h2>

        <div className="products-grid">
          {suggestions.map(item => (
            <div key={item.id} className="product-card">
              <img src={item.image} alt={item.name} className="product-image" loading="lazy" />

              <h3>{item.name}</h3>
              <p>{item.type}</p>
              <p>{item.description}</p>

              <Link className="product-add-btn" to={item.to}>
                Открыть
              </Link>
            </div>
          ))}
        </div>

        <div className="notfound-help">
          <div className="contacts-block notfound-contacts">
            <h3>Нужна помощь?</h3>
            <p>📞 Телефон: +7 (495) 123-45-67</p>
            <p>✉ Email: info@flowershop.ru</p>
            <p>⏰ Пн–Вс, 09:00–21:00</p>
          </div>
        </div>
      </section>
    </div>
  );
}
