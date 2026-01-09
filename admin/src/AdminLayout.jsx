import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import AdminNavbar from './components/AdminNavbar';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import CreateOrder from './pages/CreateOrder';
import Products from './pages/Products';
import Users from './pages/Users';
import CreateUser from './pages/CreateUser';
import CreateProduct from './pages/CreateProduct';

export default function AdminLayout() {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="content flex-grow-1 p-3">
        <AdminNavbar />
        <Routes>
          <Route path="" element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/create" element={<CreateOrder />} />
          <Route path="products" element={<Products />} />
          <Route path="users" element={<Users />} />
          <Route path="users/create" element={<CreateUser />} />
          <Route path="products/create" element={<CreateProduct />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </div>
    </div>
  );
}
