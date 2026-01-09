import React, { useState } from 'react';
import { apiPostForm } from '../api/api';

export default function CreateProduct() {
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const [msg, setMsg] = useState('');

  async function submit(e) {
    e.preventDefault();

    const form = new FormData();
    form.append('name', name);
    form.append('type', type);
    form.append('description', description);
    form.append('price', price);
    form.append('image', image);

    const res = await apiPostForm('/products/addProduct.php', form);

    if (res.success) {
      setMsg('Товар успешно добавлен!');
      setName('');
      setType('');
      setDescription('');
      setPrice('');
      setImage(null);
    } else {
      setMsg(res.message);
    }
  }

  return (
    <div className="container mt-4">
      <h2>Добавить товар</h2>

      {msg && <div className="alert alert-info mt-3">{msg}</div>}

      <form onSubmit={submit} className="mt-3">
        <input
          className="form-control mb-3"
          placeholder="Название товара"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          className="form-control mb-3"
          placeholder="Тип (букет, роза, тюльпан и т.д.)"
          value={type}
          onChange={e => setType(e.target.value)}
        />

        <textarea
          className="form-control mb-3"
          placeholder="Описание"
          value={description}
          onChange={e => setDescription(e.target.value)}
        ></textarea>

        <input
          className="form-control mb-3"
          type="number"
          step="0.01"
          placeholder="Цена"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />

        <input
          className="form-control mb-3"
          type="file"
          onChange={e => setImage(e.target.files[0])}
        />

        <button className="btn btn-primary">Добавить товар</button>
      </form>
    </div>
  );
}
