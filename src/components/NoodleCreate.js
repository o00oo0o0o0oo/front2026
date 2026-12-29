import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import api, { getErrorMessage } from '../api/client';

function NoodleCreate() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    kind: '',
    price: '',
    e_date: '',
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
      .post('/noodle', {
        ...form,
        price: Number(form.price),
      })
      .then(() => {
        alert('등록되었습니다.');
        navigate('/noodle');
      })
      .catch((err) => {
        alert(getErrorMessage(err, '라면 등록에 실패했습니다.'));
        if (err.response?.status === 401) navigate('/login');
      });
  };

  return (
    <section className="noodle_create">
      <form className="noodle_form" name="라면 등록" onSubmit={handleSubmit}>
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
          <label htmlFor="company">COMPANY :</label>
          <input
            type="text"
            id="company"
            name="company"
            value={form.company}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="kind">KIND :</label>
          <select id="kind" name="kind" value={form.kind} onChange={handleChange} required>
            <option value="">종류 선택</option>
            <option value="M">M</option>
            <option value="C">C</option>
          </select>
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
          <label htmlFor="e_date">E_DATE :</label>
          {/* DB 컬럼 호환성(YYYYMMDD)을 유지하면서 숫자 8자리 형식 검증 */}
          <input
            type="text"
            inputMode="numeric"
            pattern="\d{8}"
            maxLength={8}
            id="e_date"
            name="e_date"
            value={form.e_date}
            onChange={handleChange}
            placeholder="19990915"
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

export default NoodleCreate;
