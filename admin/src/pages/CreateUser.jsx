import React, { useState } from 'react';
import { apiPost } from '../api/api';

export default function CreateUser() {
  const [username, setUsername] = useState('');
  const [pass, setPass] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('user');

  async function create() {
    const res = await apiPost('/users/createUser.php', {
      username,
      password: pass,
      email,
      role,
    });

    if (res.success) {
      alert('Пользователь создан');
      window.location.href = '/admin/users';
    }
  }

  return (
    <div>
      <h2>Создание пользователя</h2>

      <div className="card p-3 shadow-sm mt-3">
        <input
          className="form-control mb-2"
          placeholder="Логин"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <input
          type="email"
          className="form-control mb-2"
          placeholder="Электронная почта"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-2"
          placeholder="Пароль"
          value={pass}
          onChange={e => setPass(e.target.value)}
        />

        <select className="form-control mb-2" value={role} onChange={e => setRole(e.target.value)}>
          <option value="user">Пользователь</option>
          <option value="admin">Администратор</option>
        </select>

        <button className="btn btn-primary" onClick={create}>
          Создать
        </button>
      </div>
    </div>
  );
}
