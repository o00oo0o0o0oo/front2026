import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import api, { getErrorMessage } from '../api/client';
import { saveAuth } from '../utils/auth';

function Login2() {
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

  const handleSocialLogin = (provider) => {
    alert(`${provider} 로그인은 현재 준비 중입니다.`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await api.post('/login2', form);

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
          <Link to="/register2">회원가입</Link>
        </p>

        <div className="social_login">
          <ul>
            <li>
              <button type="button" onClick={() => handleSocialLogin('네이버')}>
                <img
                  src={`${process.env.PUBLIC_URL}/images/naver_login.png`}
                  alt="네이버 로그인"
                />
              </button>
            </li>
            <li>
              <button type="button" onClick={() => handleSocialLogin('카카오')}>
                <img
                  src={`${process.env.PUBLIC_URL}/images/kakao_login.png`}
                  alt="카카오 로그인"
                />
              </button>
            </li>
            <li>
              <button type="button" onClick={() => handleSocialLogin('구글')}>
                <img
                  src={`${process.env.PUBLIC_URL}/images/google_login.png`}
                  alt="구글 로그인"
                />
              </button>
            </li>
          </ul>
        </div>
      </form>
    </section>
  );
}

export default Login2;
