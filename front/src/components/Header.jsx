import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../styles/Header.css';

export default function Header() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    fetch('/api/getUsers.php', {
      credentials: 'include',
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) setUser(data.user);
        else setUser(null);
      })
      .catch(() => setUser(null));
  }, []);

  const handleLogout = async () => {
    await fetch('/api/logout.php', {
      credentials: 'include',
    });
    setUser(null);
    navigate('/login');
  };

  const hideAuthButtons = ['/login', '/register'].includes(location.pathname);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/homepage" className="logo">
          FlowerShop
        </Link>

        <div className="burger" onClick={() => setMenuOpen(!menuOpen)}>
          <span />
          <span />
          <span />
        </div>

        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <Link to="/products" onClick={() => setMenuOpen(false)}>
            Каталог
          </Link>
          <Link to="/cart" onClick={() => setMenuOpen(false)}>
            Корзина
          </Link>
          <Link to="/useful" onClick={() => setMenuOpen(false)}>
            Полезное
          </Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>
            О компании
          </Link>
          <Link to="/contacts" onClick={() => setMenuOpen(false)}>
            Контакты
          </Link>
          <Link to="/reviews" onClick={() => setMenuOpen(false)}>
            Отзывы
          </Link>
        </nav>

        <div className="header-right">
          {!user && !hideAuthButtons && (
            <>
              <Link to="/login" className="btn-link login">
                Войти
              </Link>
              <Link to="/register" className="btn-link register">
                Регистрация
              </Link>
            </>
          )}

          {user && (
            <>
              <Link to="/profile" className="avatar-link">
                <img
                  src={`/media/avatars/${user.avatar || 'default-avatar.png'}`}
                  alt="avatar"
                  className="avatar"
                />
              </Link>
              <button className="btn-link logout" onClick={handleLogout}>
                Выйти
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
