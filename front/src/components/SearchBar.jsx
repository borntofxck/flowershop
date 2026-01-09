import '../styles/modern.css';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Поиск по товарам..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}
