import React, { useEffect, useState } from 'react';
import { apiGet, apiPost } from '../api/api';

export default function Orders() {
  const [orders, setOrders] = useState([]);

  function loadOrders() {
    apiGet('/orders/getOrders.php').then(res => {
      if (res.success) setOrders(res.orders);
    });
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function deleteOrder(id) {
    if (!window.confirm('Удалить заказ?')) return;

    const res = await apiPost('/orders/deleteOrder.php', { id });

    if (res.success) {
      loadOrders();
    }
  }

  return (
    <div>
      <h2>Заказы</h2>

      <table className="table table-bordered table-striped mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Пользователь</th>
            <th>Статус</th>
            <th>Сумма</th>
            <th>Дата создания</th>
            <th>Удалить</th>
          </tr>
        </thead>

        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.username}</td>
              <td>{o.status}</td>
              <td>{o.total} ₽</td>
              <td>{o.created_at}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => deleteOrder(o.id)}>
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
