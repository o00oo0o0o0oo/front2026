import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import api, { getErrorMessage } from '../api/client';

function FruitsUpdate() {
  const { num } = useParams();
  const [form, setForm] = useState({
    name: '',
    country: '',
    price: '',
    color: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get(`/fruits/${num}`)
      .then((res) => {
        setForm(res.data);
      })
      .catch((err) => {
        alert(getErrorMessage(err, '과일 정보를 불러오지 못했습니다.'));
      });
  }, [num]);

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
      .put(`/fruits/${num}`, {
        name: form.name,
        country: form.country,
        price: Number(form.price),
        color: form.color,
      })
      .then(() => {
        alert('수정되었습니다.');
        navigate('/fruits');
      })
      .catch((err) => {
        alert(getErrorMessage(err, '과일 수정에 실패했습니다.'));
        if (err.response?.status === 401) navigate('/login');
      });
  };

  return (
    <section className="fruits_update">
      <form className="fruits_form" name="과일 수정" onSubmit={handleSubmit}>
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
          SUBMIT
        </button>
      </form>
    </section>
  );
}

export default FruitsUpdate;
