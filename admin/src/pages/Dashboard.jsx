import React from 'react';

export default function Dashboard() {
  return (
    <div>
      <h2>Панель управления</h2>
      <p className="text-muted">Добро пожаловать в админ-панель FlowerShop!</p>

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h4>Заказы</h4>
            <p>Управление заказами клиентов</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h4>Товары</h4>
            <p>Редактирование товаров магазина</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h4>Пользователи</h4>
            <p>Управление учетными записями</p>
          </div>
        </div>
      </div>
    </div>
  );
}
