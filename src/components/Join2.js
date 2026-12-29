import React, { useState } from 'react';
import api, { getErrorMessage } from '../api/client';

function Join2() {
  const [form, setForm] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    tel: '',
    email: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.username.trim()) {
      setError('아이디를 입력해주세요.');
      return;
    }
    if (form.password.length < 4) {
      setError('비밀번호는 4자 이상이어야 합니다.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('비밀번호가 일치하지 않습니다.');
      return;
    }

    try {
      await api.post('/register2', {
        username: form.username.trim(),
        password: form.password,
        tel: form.tel.trim(),
        email: form.email.trim(),
      });

      setSuccess('회원가입 완료');
      setForm({
        username: '',
        password: '',
        confirmPassword: '',
        tel: '',
        email: '',
      });
    } catch (err) {
      setError(getErrorMessage(err, '회원가입 실패'));
    }
  };

  const handleReset = () => {
    setForm({
      username: '',
      password: '',
      confirmPassword: '',
      tel: '',
      email: '',
    });
    setError('');
    setSuccess('');
  };

  return (
    <section>
      <form className="join" onSubmit={handleSubmit}>
        <p>
          <label htmlFor="username">ID</label>
          <input
            type="text"
            id="username"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="아이디"
            autoComplete="username"
            required
          />
        </p>
        <p>
          <label htmlFor="password">PW</label>
          <input
            type="password"
            id="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="비밀번호"
            autoComplete="new-password"
            required
          />
        </p>
        <p>
          <label htmlFor="confirmPassword">PW 확인</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="비밀번호 확인"
            autoComplete="new-password"
            required
          />
        </p>
        <p>
          <label htmlFor="tel">TEL</label>
          <input
            type="tel"
            id="tel"
            name="tel"
            value={form.tel}
            onChange={handleChange}
            placeholder="010-0000-0000"
            required
          />
        </p>
        <p>
          <label htmlFor="email">E-MAIL</label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="id@naver.com"
            required
          />
        </p>
        <p>
          <input type="submit" value="JOIN" className="btn write_btn" />
          <input
            type="button"
            value="RESET"
            className="btn write_btn"
            onClick={handleReset}
          />
        </p>

        {error && <p className="status_msg error">{error}</p>}
        {success && <p style={{ color: 'cyan', textAlign: 'center' }}>{success}</p>}
      </form>
    </section>
  );
}

export default Join2;
