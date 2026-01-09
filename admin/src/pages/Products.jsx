import React, { useEffect, useState } from 'react';
import { apiGet, apiPost } from '../api/api';

export default function Products() {
  const [products, setProducts] = useState([]);

  function load() {
    apiGet('/products/getProducts.php').then(res => {
      if (res.success) setProducts(res.products);
    });
  }

  useEffect(() => {
    load();
  }, []);

  async function del(id) {
    if (!window.confirm('Удалить товар?')) return;

    const res = await apiPost('/products/deleteProduct.php', { id });

    if (res.success) load();
  }

  return (
    <div>
      <h2>Товары</h2>

      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Название</th>
            <th>Тип</th>
            <th>Цена</th>
            <th>Изображение</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.type}</td>
              <td>{p.price} ₽</td>
              <td>
                <img src={`/images/${p.image}`} height="40" alt={p.name} />
              </td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => del(p.id)}>
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
