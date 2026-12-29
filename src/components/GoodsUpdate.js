import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import api, { getErrorMessage } from '../api/client';

function GoodsUpdate() {
  const { g_code } = useParams();
  const [form, setForm] = useState({
    g_code: '',
    g_name: '',
    g_cost: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get(`/goods/${g_code}`)
      .then((res) => {
        setForm(res.data);
      })
      .catch((err) => {
        alert(getErrorMessage(err, '상품 정보를 불러오지 못했습니다.'));
      });
  }, [g_code]);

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
      .put(`/goods/${g_code}`, {
        g_name: form.g_name,
        g_cost: Number(form.g_cost),
      })
      .then(() => {
        alert('수정되었습니다.');
        navigate('/goods');
      })
      .catch((err) => {
        alert(getErrorMessage(err, '상품 수정에 실패했습니다.'));
        if (err.response?.status === 401) navigate('/login');
      });
  };

  return (
    <section className="goods_update">
      <form onSubmit={handleSubmit} className="goods_form">
        <p>
          <label htmlFor="g_code">CODE :</label>
          <input
            type="text"
            name="g_code"
            id="g_code"
            value={form.g_code}
            readOnly
          />
        </p>
        <p>
          <label htmlFor="g_name">NAME :</label>
          <input
            type="text"
            name="g_name"
            id="g_name"
            value={form.g_name}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <label htmlFor="g_cost">COST :</label>
          <input
            type="number"
            name="g_cost"
            id="g_cost"
            value={form.g_cost}
            onChange={handleChange}
            required
          />
        </p>
        <button type="submit" className="btn write_btn">
          SUBMIT
        </button>
      </form>
    </section>
  );
}

export default GoodsUpdate;
