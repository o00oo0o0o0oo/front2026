import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import api, { getErrorMessage } from '../api/client';

function BookstoreCreate() {
  const [form, setForm] = useState({
    name: '',
    area1: '',
    area2: '',
    area3: '',
    book_cnt: '',
    owner_nm: '',
    tel_num: '',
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
      .post('/book_store', {
        ...form,
        book_cnt: Number(form.book_cnt),
      })
      .then(() => {
        alert('등록되었습니다.');
        navigate('/bookstore');
      })
      .catch((err) => {
        alert(getErrorMessage(err, '서점 등록에 실패했습니다.'));
        if (err.response?.status === 401) navigate('/login');
      });
  };

  return (
    <section className="book_create">
      <form className="book_form" name="서점 등록" onSubmit={handleSubmit}>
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
          <label htmlFor="area1">area1 :</label>
          <select id="area1" name="area1" value={form.area1} onChange={handleChange} required>
            <option value="">지역 선택</option>
            <option value="서울">서울</option>
            <option value="경기">경기</option>
            <option value="경남">경남</option>
            <option value="경북">경북</option>
            <option value="강원">강원</option>
            <option value="충북">충북</option>
            <option value="충남">충남</option>
            <option value="제주">제주</option>
          </select>
        </div>
        <div>
          <label htmlFor="area2">area2 :</label>
          <select id="area2" name="area2" value={form.area2} onChange={handleChange} required>
            <option value="">지역 선택</option>
            <option value="서초">서초</option>
            <option value="관악">관악</option>
            <option value="팔달">팔달</option>
            <option value="서귀포">서귀포</option>
          </select>
        </div>
        <div>
          <label htmlFor="area3">area3 :</label>
          <select id="area3" name="area3" value={form.area3} onChange={handleChange} required>
            <option value="">지역 선택</option>
            <option value="방배">방배</option>
            <option value="청담">청담</option>
            <option value="구기">구기</option>
            <option value="봉천">봉천</option>
            <option value="기배">기배</option>
          </select>
        </div>

        <div>
          <label htmlFor="book_cnt">book_cnt :</label>
          <input
            type="number"
            id="book_cnt"
            name="book_cnt"
            value={form.book_cnt}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="owner_nm">owner_nm :</label>
          <input
            type="text"
            id="owner_nm"
            name="owner_nm"
            value={form.owner_nm}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="tel_num">tel_num :</label>
          <input
            type="tel"
            id="tel_num"
            name="tel_num"
            value={form.tel_num}
            onChange={handleChange}
            placeholder="02-1234-5678"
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

export default BookstoreCreate;
