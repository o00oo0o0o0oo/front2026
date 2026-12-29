import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router';
import api, { getErrorMessage } from '../api/client';
import { getValidToken } from '../utils/auth';

function maskName(name) {
  if (!name) return '-';
  if (name.length === 1) return name;
  if (name.length === 2) return `${name[0]}*`;
  return `${name[0]}${'*'.repeat(name.length - 2)}${name[name.length - 1]}`;
}

function maskPhone(phone) {
  if (!phone) return '-';
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length >= 10) {
    return `${digits.slice(0, 3)}-****-${digits.slice(-4)}`;
  }
  return '****';
}

function maskEmail(email) {
  if (!email) return '-';
  const [local, domain] = String(email).split('@');
  if (!domain) return '-';
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}***@${domain}`;
}

function QuestionList({ refreshKey }) {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [requiresAuth, setRequiresAuth] = useState(false);

  const itemsPerPage = 5;

  const loadData = useCallback(() => {
    if (!getValidToken()) {
      setData([]);
      setRequiresAuth(true);
      setError('');
      return;
    }

    setRequiresAuth(false);
    setLoading(true);
    setError('');

    api
      .get('/api/question')
      .then((res) => {
        setData(Array.isArray(res.data) ? res.data : []);
        setCurrentPage(1);
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          setRequiresAuth(true);
          setData([]);
          return;
        }
        setError(getErrorMessage(err, '문의 목록을 불러오지 못했습니다.'));
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData, refreshKey]);

  const formatDate = (date) => {
    if (!date) return '-';
    const d = new Date(date);
    return Number.isNaN(d.getTime()) ? '-' : d.toLocaleDateString('ko-KR');
  };

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const currentData = data.slice(firstIndex, lastIndex);
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <section className="question_list">
      <h3>MESSAGE LOG</h3>

      {requiresAuth ? (
        <p className="status_msg">
          개인정보 보호를 위해 문의 내역은{' '}
          <Link to="/login" className="notice_inline_link">
            로그인
          </Link>{' '}
          후 확인할 수 있습니다.
        </p>
      ) : loading ? (
        <p className="status_msg">불러오는 중...</p>
      ) : error ? (
        <p className="status_msg error">{error}</p>
      ) : (
        <>
          <p className="total_count">TOTAL : {data.length}</p>

          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>NAME</th>
                <th>PHONE</th>
                <th>EMAIL</th>
                <th>Q</th>
                <th>DATE</th>
              </tr>
            </thead>

            <tbody>
              {currentData.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{maskName(item.name)}</td>
                  <td>{maskPhone(item.phone)}</td>
                  <td>{maskEmail(item.email)}</td>
                  <td>{item.content}</td>
                  <td>{formatDate(item.date)}</td>
                </tr>
              ))}

              {data.length === 0 && (
                <tr>
                  <td colSpan={6}>등록된 문의사항이 없습니다.</td>
                </tr>
              )}
            </tbody>
          </table>

          {totalPages > 0 && (
            <div className="pagination">
              <button
                type="button"
                className="prev_btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
              >
                &#10094; PREV
              </button>

              {pageNumbers.map((number) => (
                <button
                  type="button"
                  key={number}
                  className={`page_btn ${currentPage === number ? 'active' : ''}`}
                  onClick={() => setCurrentPage(number)}
                  aria-current={currentPage === number ? 'page' : undefined}
                >
                  {number}
                </button>
              ))}

              <button
                type="button"
                className="next_btn"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
              >
                NEXT &#10095;
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default QuestionList;
