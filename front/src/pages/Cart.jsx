import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import '../styles/CartStyle.css';

export default function Cart() {
  const { cart, setCart } = useCart();
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(savedCart);
  }, [setCart]);

  useEffect(() => {
    fetch('/api/getUsers.php', {
      credentials: 'include',
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) setUser(data.user);
        else setUser(null);
      });
  }, []);

  const removeItem = id => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const updateQuantity = (id, qty) => {
    if (qty < 1) return;
    const newCart = cart.map(item => (item.id === id ? { ...item, quantity: qty } : item));
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <h2 className="cart-title">Корзина</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">Ваша корзина пуста</p>
      ) : (
        <>
          <div className="cart-grid">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  <h4 className="item-name">{item.name}</h4>
                  <p className="item-price">{item.price} ₽</p>
                  <div className="item-quantity">
                    <label>Кол-во: </label>
                    <input
                      type="number"
                      value={item.quantity}
                      min="1"
                      onChange={e => updateQuantity(item.id, Number(e.target.value))}
                    />
                  </div>
                  <p className="item-total">Сумма: {(item.price * item.quantity).toFixed(2)} ₽</p>
                </div>
                <button className="btn remove-btn" onClick={() => removeItem(item.id)}>
                  Удалить
                </button>
              </div>
            ))}
          </div>

          <div className="cart-footer">
            <h3>Итого: {total.toFixed(2)} ₽</h3>
            {user ? (
              <button className="btn checkout-btn" onClick={() => navigate('/checkout')}>
                Оформить заказ
              </button>
            ) : (
              <button className="btn login-btn" onClick={() => navigate('/login')}>
                Войти для заказа
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
