import React from 'react';
import { API_URL } from '../api/api';

export default function AdminNavbar() {
  function logout() {
    fetch(`${API_URL}/logout.php`, {
      method: 'POST',
      credentials: 'include',
    }).then(() => (window.location.href = '/admin/login'));
  }

  return (
    <nav className="navbar navbar-light bg-light shadow-sm mb-3">
      <div className="container-fluid">
        <span className="navbar-brand mb-0 h1">Flowershop Admin</span>

        <button className="btn btn-outline-danger" onClick={logout}>
          Выйти
        </button>
      </div>
    </nav>
  );
}
