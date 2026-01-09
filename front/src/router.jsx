import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import ProductList from './pages/ProductList';
import ProductPage from './pages/ProductPage';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import HomePage from './pages/HomePage';
import Reviews from './pages/Reviews';
import Useful from './pages/Useful';
import Contacts from './pages/Contacts';
import About from './pages/About';
import RegistrationPage from './pages/RegistrationPage';

import AuthForm from './components/AuthForm';
import ProtectedRoute from './components/ProtectedRoute';

import NotFound from './pages/NotFound';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/homepage" replace />} />
      <Route path="/homepage" element={<HomePage />} />

      <Route path="/products" element={<ProductList />} />
      <Route path="/product/:id" element={<ProductPage />} />

      <Route path="/cart" element={<Cart />} />

      <Route path="/reviews" element={<Reviews />} />
      <Route path="/useful" element={<Useful />} />
      <Route path="/contacts" element={<Contacts />} />
      <Route path="/about" element={<About />} />

      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route path="/login" element={<AuthForm />} />
      <Route path="/register" element={<RegistrationPage />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
