import React from 'react';
import { Button } from 'react-bootstrap';

export default function Logout() {
  const handleLogout = async () => {
    await fetch('/api/logout.php', { credentials: 'include' });
    window.location.href = '/';
  };

  return (
    <Button variant="danger" onClick={handleLogout}>
      Выйти
    </Button>
  );
}
