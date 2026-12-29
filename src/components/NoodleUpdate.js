import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import api, { getErrorMessage } from '../api/client';

function NoodleUpdate() {
  const { num } = useParams();
  const [form, setForm] = useState({
    name: '',
    company: '',
    kind: '',
    price: '',
    e_date: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get(`/noodle/${num}`)
      .then((res) => {
        setForm({
          ...res.data,
          e_date: res.data.e_date === undefined || res.data.e_date === null ? '' : String(res.data.e_date),
        });
      })
      .catch((err) => {
        alert(getErrorMessage(err, '라면 정보를 불러오지 못했습니다.'));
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
      .put(`/noodle/${num}`, {
        name: form.name,
        company: form.company,
        kind: form.kind,
        price: Number(form.price),
        e_date: form.e_date,
      })
      .then(() => {
        alert('수정되었습니다.');
        navigate('/noodle');
      })
      .catch((err) => {
        alert(getErrorMessage(err, '라면 수정에 실패했습니다.'));
        if (err.response?.status === 401) navigate('/login');
      });
  };

  return (
    <section className="noodle_update">
      <form className="noodle_form" name="라면 수정" onSubmit={handleSubmit}>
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
          SUBMIT
        </button>
      </form>
    </section>
  );
}

export default NoodleUpdate;
