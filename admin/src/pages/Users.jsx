import React, { useEffect, useState } from 'react';
import { apiGet, apiPost } from '../api/api';

export default function Users() {
  const [users, setUsers] = useState([]);

  function load() {
    apiGet('/users/getUsers.php').then(res => {
      if (res.success) setUsers(res.users);
    });
  }

  useEffect(() => {
    load();
  }, []);

  async function del(id) {
    if (!window.confirm('Удалить пользователя?')) return;

    const res = await apiPost('/users/deleteUser.php', { id });

    if (res.success) load();
  }

  return (
    <div>
      <h2>Пользователи</h2>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Логин</th>
            <th>Email</th>
            <th>Роль</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => del(u.id)}>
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
