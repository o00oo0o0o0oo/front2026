import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import api, { getErrorMessage } from '../api/client';

function GoodsCreate() {
  const [form, setForm] = useState({
    g_code: '',
    g_name: '',
    g_cost: '',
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
      .post('/goods', {
        ...form,
        g_cost: Number(form.g_cost),
      })
      .then(() => {
        alert('등록되었습니다.');
        navigate('/goods');
      })
      .catch((err) => {
        alert(getErrorMessage(err, '상품 등록에 실패했습니다.'));
        if (err.response?.status === 401) navigate('/login');
      });
  };

  return (
    <section className="goods_create">
      <form className="goods_form" name="상품 등록" onSubmit={handleSubmit}>
        <p>
          <label htmlFor="g_code">CODE :</label>
          <input
            type="text"
            id="g_code"
            name="g_code"
            onChange={handleChange}
            value={form.g_code}
            required
          />
        </p>

        <p>
          <label htmlFor="g_name">NAME :</label>
          <input
            type="text"
            id="g_name"
            name="g_name"
            onChange={handleChange}
            value={form.g_name}
            required
          />
        </p>

        <p>
          <label htmlFor="g_cost">COST :</label>
          <input
            type="number"
            id="g_cost"
            name="g_cost"
            onChange={handleChange}
            value={form.g_cost}
            required
          />
        </p>

        <button type="submit" className="btn write_btn">
          INSERT
        </button>
      </form>
    </section>
  );
}

export default GoodsCreate;
