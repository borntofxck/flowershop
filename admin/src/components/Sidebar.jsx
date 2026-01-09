import React from 'react';
import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h4 className="text-center mb-4">Админ-панель</h4>

      <Link to="/">📊 Панель управления</Link>

      <Link to="/orders">🧾 Заказы</Link>
      <Link to="/orders/create">➕ Создать заказ</Link>

      <Link to="/products">🌸 Товары</Link>
      <Link to="/products/create">➕ Добавить товар</Link>

      <Link to="/users">👥 Пользователи</Link>
      <Link to="/users/create">➕ Добавить пользователя</Link>
    </div>
  );
}
