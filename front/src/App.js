import { BrowserRouter } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AppRouter from './router';
import { CartProvider } from './hooks/useCart';
import './styles/fonts.css';

import './styles/modern.css';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="page-wrapper">
          <Header />

          <main className="page-content">
            <AppRouter />
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
