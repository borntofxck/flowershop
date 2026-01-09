import React, { useState } from 'react';
import '../styles/Contacts.css';

export default function Contacts() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log('Форма отправлена:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contacts-page container">
      <h1>Контакты</h1>

      <section className="contact-info">
        <p>Адрес: ул. Цветочная, 123, Москва</p>
        <p>Телефон: +7 (999) 123-45-67</p>
        <p>Email: info@flowershop.ru</p>
      </section>

      <section className="contact-form">
        <h2>Напишите нам</h2>
        {submitted && <p className="success-message">Спасибо! Ваше сообщение отправлено.</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Ваше имя"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Ваш email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Сообщение"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Отправить</button>
        </form>
      </section>
    </div>
  );
}
