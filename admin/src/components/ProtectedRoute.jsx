import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { apiGet } from '../api/api';

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await apiGet('/getAdmin.php');
        setAuthorized(!!res.success);
      } catch (err) {
        setAuthorized(false);
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, []);

  if (loading) return <p>Загрузка...</p>;
  if (!authorized) return <Navigate to="/login" replace />;

  return children;
}
