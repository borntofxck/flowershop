import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/AuthFormstyle.css';

function AuthForm() {
  const navigate = useNavigate();
  const [login, setLogin] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleSubmit = async e => {
    e.preventDefault();

    const res = await fetch('/api/login.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: login, password: password }),
      credentials: 'include',
    });

    const data = await res.json();

    if (data.success) {
      navigate('/profile/');
      window.location.reload();
    } else {
      alert('Ошибка: ' + data.message);
    }
  };

  return (
    <div className="AuthForm">
      <div className="auth_form_container">
        <form onSubmit={handleSubmit} className="login-form">
          <div className="formtext">
            <span>Здравствуйте</span>
            <p>Авторизируйтесь, чтобы продолжить</p>
          </div>
          <input
            type="text"
            name="login"
            placeholder="Логин"
            value={login}
            onChange={e => setLogin(e.target.value)}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Пароль"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-button">
            Войти
          </button>
          <p className="register-link">
            Нет аккаунта? <Link to="/register">Зарегистрируйтесь</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default AuthForm;
