import React from 'react';
import '../styles/modern.css';

export default function Filters({ sort, onSortChange }) {
  return (
    <div className="filters">
      <select value={sort} onChange={e => onSortChange(e.target.value)} className="sort-select">
        <option value="none">Без сортировки</option>
        <option value="price_asc">Сначала дешёвые</option>
        <option value="price_desc">Сначала дорогие</option>
      </select>
    </div>
  );
}
