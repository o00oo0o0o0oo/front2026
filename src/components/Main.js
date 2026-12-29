import React from 'react';
import { Link, useNavigate } from 'react-router';
import mainImg from '../assets/images/main.png';
import { clearAuth, getStoredUsername, getValidToken } from '../utils/auth';

function Main() {
  const token = getValidToken();
  const username = getStoredUsername();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuth();
    navigate('/login');
  };

  return (
    <main className="main_home">
      <div className="main_user">
        {token ? (
          <>
            <p className="welcome">
              <strong>{username || '회원'}</strong>
              님, 환영합니다.
            </p>

            <button
              type="button"
              onClick={handleLogout}
              className="btn logout_btn"
            >
              LOGOUT
            </button>
          </>
        ) : (
          <>
            <p className="welcome">로그인이 필요합니다.</p>

            <Link to="/login" className="btn login_btn">
              LOGIN
            </Link>
          </>
        )}
      </div>

      <div className="main_visual">
        <img src={mainImg} alt="welcome!" />
      </div>
    </main>
  );
}

export default Main;
