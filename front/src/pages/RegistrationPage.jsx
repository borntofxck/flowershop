import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/RegistrationPagestyle.css';

export default function RegistrationPage() {
  const navigate = useNavigate();
  const [login, setLogin] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [email, setEmail] = React.useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Пароли не совпадают!');
      return;
    }

    try {
      const res = await fetch('/api/register.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: login, email, password, confirmPassword }),
      });

      const data = await res.json();

      if (data.success) {
        alert('Регистрация успешна!');
        navigate('/profile/');
      } else {
        alert('Ошибка: ' + data.message);
      }
    } catch (err) {
      console.error(err);
      alert('Ошибка при регистрации');
    }
  };

  return (
    <div className="RegistrationForm">
      <div className="reg_form_container">
        <form onSubmit={handleSubmit} className="reg-form">
          <h2>Регистрация</h2>
          <input
            type="text"
            name="login"
            placeholder="Логин"
            value={login}
            onChange={e => setLogin(e.target.value)}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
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
          <input
            type="password"
            name="confirm_password"
            placeholder="Подтвердите пароль"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-button">
            Зарегистрироваться
          </button>
          <p className="login-link">
            Уже есть аккаунт? <Link to="/login">Войти</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
