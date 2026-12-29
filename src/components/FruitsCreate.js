import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import api, { getErrorMessage } from '../api/client';

function FruitsCreate() {
  const [form, setForm] = useState({
    name: '',
    country: '',
    price: '',
    color: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api
      .post('/fruits', {
        ...form,
        price: Number(form.price),
      })
      .then(() => {
        alert('등록되었습니다.');
        navigate('/fruits');
      })
      .catch((err) => {
        alert(getErrorMessage(err, '과일 등록에 실패했습니다.'));
        if (err.response?.status === 401) navigate('/login');
      });
  };

  return (
    <section className="fruits_create">
      <form className="fruits_form" name="과일 등록" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">NAME :</label>
          <input
            type="text"
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="country">COUNTRY :</label>
          <input
            type="text"
            id="country"
            name="country"
            value={form.country}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="price">PRICE :</label>
          <input
            type="number"
            id="price"
            name="price"
            value={form.price}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="color">COLOR :</label>
          <input
            type="text"
            id="color"
            name="color"
            value={form.color}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn write_btn">
          INSERT
        </button>
      </form>
    </section>
  );
}

export default FruitsCreate;
