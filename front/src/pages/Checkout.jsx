import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import '../styles/Checkout.css';

export default function Checkout() {
  const { cart, setCart } = useCart();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/getUsers.php', {
      credentials: 'include',
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) setUser(data.user);
        else navigate('/login');
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const createOrder = async () => {
    if (!user) return;
    if (cart.length === 0) {
      setMessage({ type: 'danger', text: 'Корзина пуста' });
      return;
    }

    const orderData = cart.map(item => ({
      id: item.id,
      price: Number(item.price),
      quantity: Number(item.quantity),
    }));

    try {
      const res = await fetch('/api/createOrder.php', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ products: orderData }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: 'success', text: `Заказ #${data.order_id} успешно создан!` });
        setCart([]);
        localStorage.removeItem('cart');
        setTimeout(() => navigate('/profile'), 2000);
      } else {
        setMessage({ type: 'danger', text: data.message });
      }
    } catch (err) {
      console.error(err);
      setMessage({ type: 'danger', text: 'Ошибка при создании заказа' });
    }
  };

  if (loading) return <p style={{ textAlign: 'center' }}>Загрузка...</p>;

  return (
    <div className="checkout-page">
      <h2>Оформление заказа</h2>

      {message && (
        <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-danger'}`}>
          {message.text}
        </div>
      )}

      {cart.length === 0 ? (
        <p className="empty-cart">Ваша корзина пуста</p>
      ) : (
        <>
          <div className="cart-table-wrapper">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Товар</th>
                  <th>Цена</th>
                  <th>Количество</th>
                  <th>Сумма</th>
                </tr>
              </thead>
              <tbody>
                {cart.map(item => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.price} ₽</td>
                    <td>{item.quantity}</td>
                    <td>{(item.price * item.quantity).toFixed(2)} ₽</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h4 className="total">
            Итого: {cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)} ₽
          </h4>

          <button className="checkout-btn" onClick={createOrder}>
            Подтвердить заказ
          </button>
        </>
      )}
    </div>
  );
}
