import React, { useState } from 'react';
import '../styles/Reviws.css';

export default function Reviews() {
  const [reviews, setReviews] = useState([
    { id: 1, name: 'Анна', text: 'Отличные букеты, очень быстро доставили!' },
    { id: 2, name: 'Иван', text: 'Цветы свежие, оформление красивое.' },
  ]);
  const [newReview, setNewReview] = useState({ name: '', text: '' });

  const handleSubmit = e => {
    e.preventDefault();
    const review = { id: Date.now(), ...newReview };
    setReviews([review, ...reviews]);
    setNewReview({ name: '', text: '' });
  };

  return (
    <div className="reviews-page container">
      <h1>Отзывы</h1>

      <section className="reviews-list">
        {reviews.length === 0 && <p>Пока отзывов нет</p>}
        {reviews.map(r => (
          <div key={r.id} className="review-item">
            <strong>{r.name}</strong>
            <p>{r.text}</p>
          </div>
        ))}
      </section>

      <section className="review-form">
        <h2>Оставить отзыв</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Ваше имя"
            value={newReview.name}
            onChange={e => setNewReview({ ...newReview, name: e.target.value })}
            required
          />
          <textarea
            placeholder="Ваш отзыв"
            value={newReview.text}
            onChange={e => setNewReview({ ...newReview, text: e.target.value })}
            required
          />
          <button type="submit">Отправить отзыв</button>
        </form>
      </section>
    </div>
  );
}
