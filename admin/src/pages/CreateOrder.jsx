import React, { useEffect, useState } from 'react';
import { apiGet, apiPost } from '../api/api';

export default function CreateOrder() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);

  const [userId, setUserId] = useState('');
  const [items, setItems] = useState([]);

  useEffect(() => {
    apiGet('/users/getUsers.php').then(res => {
      if (res.success) setUsers(res.users);
    });

    apiGet('/products/getProducts.php').then(res => {
      if (res.success) setProducts(res.products);
    });
  }, []);

  function addItem() {
    setItems([...items, { product_id: '', quantity: 1 }]);
  }

  function changeItem(i, field, value) {
    const newItems = [...items];
    newItems[i][field] = value;
    setItems(newItems);
  }

  async function createOrder() {
    const res = await apiPost('/orders/createOrder.php', {
      user_id: userId,
      items,
    });

    if (res.success) {
      alert('Заказ создан');
      window.location.href = '/admin/orders';
    }
  }

  return (
    <div>
      <h2>Создание заказа</h2>

      <div className="card p-3 shadow-sm mt-3">
        <label>Пользователь:</label>
        <select
          className="form-control mb-3"
          value={userId}
          onChange={e => setUserId(e.target.value)}
        >
          <option value="">Выберите пользователя</option>
          {users.map(u => (
            <option key={u.id} value={u.id}>
              {u.username}
            </option>
          ))}
        </select>

        <h5>Товары</h5>

        {items.map((it, i) => (
          <div key={i} className="d-flex gap-2 mb-2">
            <select
              className="form-control"
              value={it.product_id}
              onChange={e => changeItem(i, 'product_id', e.target.value)}
            >
              <option value="">Выберите товар</option>
              {products.map(p => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            <input
              className="form-control"
              type="number"
              min="1"
              value={it.quantity}
              onChange={e => changeItem(i, 'quantity', e.target.value)}
            />
          </div>
        ))}

        <button className="btn btn-secondary mt-2" onClick={addItem}>
          + Добавить товар
        </button>

        <button className="btn btn-primary mt-3" onClick={createOrder}>
          Создать заказ
        </button>
      </div>
    </div>
  );
}
