import React from 'react';
import '../styles/About.css';

export default function About() {
  return (
    <div className="about-page container">
      <h1>О компании</h1>
      <p>FlowerShop — это магазин свежих цветов с доставкой по Москве и всей России.</p>

      <section className="mission">
        <h2>Наша миссия</h2>
        <p>Доставлять радость и красоту через свежие цветы. Мы создаем букеты для любых событий.</p>
      </section>

      <section className="team">
        <h2>Наша команда</h2>
        <p>Мы гордимся нашими флористами и курьерами, которые делают каждый заказ особенным.</p>
      </section>
    </div>
  );
}
