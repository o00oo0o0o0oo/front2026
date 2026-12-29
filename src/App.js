import './App.css';
import { useContext } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Link } from 'react-router';

// 메인
import Main from './components/Main';

// 상품
import Goods from './components/Goods';
import GoodsCreate from './components/GoodsCreate';
import GoodsUpdate from './components/GoodsUpdate';

// 서점
import Bookstore from './components/Bookstore';
import BookstoreCreate from './components/BookstoreCreate';
import BookstoreUpdate from './components/BookstoreUpdate';

// 과일
import Fruits from './components/Fruits';
import FruitsCreate from './components/FruitsCreate';
import FruitsUpdate from './components/FruitsUpdate';

// 라면
import Noodle from './components/Noodle';
import NoodleCreate from './components/NoodleCreate';
import NoodleUpdate from './components/NoodleUpdate';

// 로그인 및 회원가입
import Login from './components/Login';
import Join from './components/Join';
import Login2 from './components/Login2';
import Join2 from './components/Join2';

// 문의사항
import Question from './components/Question';

// Context
import { AlterProvider, AlterContext } from './components/AlterContext';

function PageNotice({ title, message, linkTo = '/', linkLabel = '메인으로 이동' }) {
  return (
    <section className="page_notice">
      <h2>{title}</h2>
      <p>{message}</p>
      <Link to={linkTo} className="notice_link">
        {linkLabel}
      </Link>
    </section>
  );
}

// ==========================================
// 01. AppContent
// ==========================================

function AppContent() {
  const { goodsCount, fruitsCount, noodleCount, bookstoreCount } = useContext(AlterContext);

  return (
    <BrowserRouter>
      <header>
        <h1>Frontend(React) + Backend(MySQL) Setting, DB CRUD</h1>

        <nav>
          <ul>
            <li>
              <NavLink to="/" end>Main</NavLink>
            </li>

            <li>
              <NavLink to="/goods">
                Goods
                {goodsCount > 0 && <span className="nav_badge">{goodsCount}</span>}
              </NavLink>
            </li>

            <li>
              <NavLink to="/bookstore">
                Bookstore
                {bookstoreCount > 0 && <span className="nav_badge">{bookstoreCount}</span>}
              </NavLink>
            </li>

            <li>
              <NavLink to="/fruits">
                Fruits
                {fruitsCount > 0 && <span className="nav_badge">{fruitsCount}</span>}
              </NavLink>
            </li>

            <li>
              <NavLink to="/noodle">
                Noodle
                {noodleCount > 0 && <span className="nav_badge">{noodleCount}</span>}
              </NavLink>
            </li>

            <li>
              <NavLink to="/login">LOGIN</NavLink>
            </li>

            <li>
              <NavLink to="/login2">LOGIN2</NavLink>
            </li>

            <li>
              <NavLink to="/question">Question</NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <Routes>
        {/* 메인 */}
        <Route path="/" element={<Main />} />

        {/* 상품 */}
        <Route path="/goods" element={<Goods />} />
        <Route path="/goodscreate" element={<GoodsCreate />} />
        <Route path="/goods/:g_code" element={<GoodsUpdate />} />

        {/* 서점 */}
        <Route path="/bookstore" element={<Bookstore />} />
        <Route path="/bookstorecreate" element={<BookstoreCreate />} />
        <Route path="/bookstore/:code" element={<BookstoreUpdate />} />

        {/* 과일 */}
        <Route path="/fruits" element={<Fruits />} />
        <Route path="/fruitscreate" element={<FruitsCreate />} />
        <Route path="/fruits/:num" element={<FruitsUpdate />} />

        {/* 라면 */}
        <Route path="/noodle" element={<Noodle />} />
        <Route path="/noodlecreate" element={<NoodleCreate />} />
        <Route path="/noodle/:num" element={<NoodleUpdate />} />

        {/* 로그인 및 회원가입 */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Join />} />
        <Route path="/login2" element={<Login2 />} />
        <Route path="/register2" element={<Join2 />} />
        <Route
          path="/id_search"
          element={
            <PageNotice
              title="아이디 찾기"
              message="아이디 찾기 기능은 현재 준비 중입니다."
              linkTo="/login"
              linkLabel="로그인으로 돌아가기"
            />
          }
        />
        <Route
          path="/pw_search"
          element={
            <PageNotice
              title="비밀번호 찾기"
              message="비밀번호 찾기 기능은 현재 준비 중입니다."
              linkTo="/login"
              linkLabel="로그인으로 돌아가기"
            />
          }
        />

        {/* 문의사항 */}
        <Route path="/question" element={<Question />} />

        {/* 404 폴백 */}
        <Route
          path="*"
          element={
            <PageNotice
              title="404 - 페이지를 찾을 수 없습니다"
              message="요청하신 주소가 존재하지 않거나 이동되었습니다."
            />
          }
        />
      </Routes>

      <footer>
        <address>
          Copyrights &copy; 2026 React Frontend_Backend + MySQL. All rights reserved.
        </address>
      </footer>
    </BrowserRouter>
  );
}

// ==========================================
// 02. App
// ==========================================

function App() {
  return (
    <AlterProvider>
      <AppContent />
    </AlterProvider>
  );
}

export default App;
