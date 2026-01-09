import '../styles/modern.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        © {new Date().getFullYear()} FlowerShop — Все права защищены.
        <br />
        <a href="/privacy">Политика конфиденциальности</a>
      </div>
    </footer>
  );
}
