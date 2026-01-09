import React, { useState, useEffect } from 'react';
import '../styles/ProfileStyle.css';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [avatarFile, setAvatarFile] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch('/api/getUsers.php', {
        credentials: 'include',
      });
      const data = await res.json();
      if (data.success) setUser(data.user);

      const ordersRes = await fetch('/api/getOrders.php', {
        credentials: 'include',
      });
      const ordersData = await ordersRes.json();
      if (ordersData.success) setOrders(ordersData.orders);

      setLoading(false);
    }
    fetchData();
  }, []);

  const logout = async () => {
    await fetch('/back/api/logout.php', {
      method: 'POST',
      credentials: 'include',
    });
    window.location.href = '/login';
  };

  const uploadAvatar = async e => {
    e.preventDefault();
    if (!avatarFile) return;

    const formData = new FormData();
    formData.append('avatar', avatarFile);

    const res = await fetch('/api/uploadAvatar.php', {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });

    const data = await res.json();

    if (data.success) {
      alert('Аватар обновлён!');
      window.location.reload();
    } else {
      alert(data.message);
    }
  };

  if (loading) return <p>Загрузка...</p>;
  if (!user) return <p>Не удалось загрузить пользователя</p>;

  return (
    <div className="profile-container">
      <div className="profile-wrapper">
        <div className="profile-card">
          <img src={`/media/avatars/${user.avatar}`} alt="avatar" className="profile-avatar" />
          <h2 className="profile-username">{user.username}</h2>
          <p className="profile-email">{user.email}</p>

          <form onSubmit={uploadAvatar}>
            <div className="file-input-wrapper">
              <button type="button" className="file-input-button">
                Выберите файл
              </button>
              <input type="file" onChange={e => setAvatarFile(e.target.files[0])} />
            </div>
            <button type="submit" className="profile-button upload-btn">
              Обновить аватар
            </button>
          </form>

          <button onClick={logout} className="profile-button logout-btn">
            Выйти
          </button>
        </div>

        <div className="orders-section">
          <h3>Мои заказы</h3>
          {orders.length === 0 ? (
            <p>Заказы отсутствуют</p>
          ) : (
            orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  Заказ #{order.id} — {order.status}
                </div>
                <ul className="order-products">
                  {order.products.map(p => (
                    <li key={p.id}>
                      {p.name} x {p.quantity} — {(p.price * p.quantity).toFixed(2)}₽
                    </li>
                  ))}
                  <li className="order-total">Итого: {order.total}₽</li>
                </ul>
                <div className="order-footer">Дата: {order.created_at}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
