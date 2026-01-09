import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiPost } from '../api/api';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function login(e) {
    e.preventDefault();
    setError('');

    try {
      const res = await apiPost('/login.php', {
        username,
        password,
      });

      if (!res.success) {
        setError(res.message || 'Ошибка авторизации');
        return;
      }

      // 🔒 запрет, если не admin
      if (!res.user || res.user.role !== 'admin') {
        setError('Доступ разрешён только администраторам');
        return;
      }

      // ✅ всё ок — идём в админку
      navigate('/');
    } catch (err) {
      setError('Ошибка сервера');
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
      <div className="card p-4 shadow" style={{ width: 350 }}>
        <h3 className="text-center mb-3">Вход в админку</h3>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={login}>
          <input
            className="form-control mb-3"
            placeholder="Логин"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />

          <input
            className="form-control mb-3"
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button className="btn btn-primary w-100">Войти</button>
        </form>
      </div>
    </div>
  );
}
