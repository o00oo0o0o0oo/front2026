import React, { useState } from 'react';
import api, { getErrorMessage } from '../api/client';

function Join() {
  const [form, setForm] = useState({
    username: '',
    password: '',
    confirmPassword: '',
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
      await api.post('/register', {
        username: form.username.trim(),
        password: form.password,
      });

      setSuccess('회원가입 완료');
      setForm({
        username: '',
        password: '',
        confirmPassword: '',
      });
    } catch (err) {
      setError(getErrorMessage(err, '회원가입 실패'));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="join">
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
        <input type="submit" value="JOIN" className="btn write_btn" />
      </p>

      {error && <p className="status_msg error">{error}</p>}
      {success && <p style={{ color: 'cyan', textAlign: 'center' }}>{success}</p>}
    </form>
  );
}

export default Join;
