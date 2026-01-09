import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      const res = await fetch('/api/getUsers.php', {
        credentials: 'include',
      });
      const data = await res.json();
      setAuthorized(data.success);
      setLoading(false);
    }

    checkAuth();
  }, []);

  if (loading) return <p className="container">Загрузка...</p>;

  if (!authorized) return <Navigate to="/login" replace />;

  return children;
}
