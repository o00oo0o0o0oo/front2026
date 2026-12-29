import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import api, { getErrorMessage } from '../api/client';
import { saveAuth } from '../utils/auth';

function Login() {
  const [form, setForm] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await api.post('/login', form);

      if (!res.data.token) {
        setError('인증 토큰을 받지 못했습니다.');
        return;
      }

      saveAuth(res.data.token, form.username.trim());
      alert('로그인 성공!');
      navigate('/');
    } catch (err) {
      setError(getErrorMessage(err, '로그인 실패'));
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
          autoComplete="current-password"
          required
        />
      </p>

      <p>
        <input type="submit" value="LOGIN" className="btn write_btn" />
      </p>

      {error && <p className="status_msg error">{error}</p>}

      <p className="login_links">
        <Link to="/id_search">아이디 찾기</Link>
        &#10072;
        <Link to="/pw_search">비밀번호 찾기</Link>
        &#10072;
        <Link to="/register">회원가입</Link>
      </p>
    </form>
  );
}

export default Login;
