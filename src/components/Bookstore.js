import React, { useState, useEffect, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router';
import api, { getErrorMessage } from '../api/client';
import AlterContext from './AlterContext';

function Bookstore() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setBookstoreCount } = useContext(AlterContext);

  const loadData = useCallback(() => {
    setLoading(true);
    setError('');
    api
      .get('/book_store')
      .then((res) => {
        const rows = Array.isArray(res.data) ? res.data : [];
        setData(rows);
        setBookstoreCount(rows.length);
      })
      .catch((err) => {
        setError(getErrorMessage(err, '서점 목록을 불러오지 못했습니다.'));
      })
      .finally(() => setLoading(false));
  }, [setBookstoreCount]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const deleteData = (code) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;

    api
      .delete(`/book_store/${code}`)
      .then(() => {
        alert('삭제되었습니다.');
        loadData();
      })
      .catch((err) => {
        alert(getErrorMessage(err, '서점 삭제에 실패했습니다.'));
        if (err.response?.status === 401) navigate('/login');
      });
  };

  return (
    <main>
      <section>
        {error && <p className="status_msg error">{error}</p>}

        <table>
          <thead>
            <tr>
              <th>CODE No.</th>
              <th>NAME</th>
              <th>AREA 1</th>
              <th>AREA 2</th>
              <th>AREA 3</th>
              <th>BOOK_CNT</th>
              <th>OWNER_NM</th>
              <th>TEL</th>
              <th>EDIT</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={9}>불러오는 중...</td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={9}>등록된 서점이 없습니다.</td>
              </tr>
            ) : (
              data.map((item) => (
                <tr key={item.code}>
                  <td>{item.code}</td>
                  <td>{item.name}</td>
                  <td>{item.area1}</td>
                  <td>{item.area2}</td>
                  <td>{item.area3}</td>
                  <td>{Number(item.book_cnt).toLocaleString()}</td>
                  <td>{item.owner_nm}</td>
                  <td>{item.tel_num}</td>
                  <td>
                    <button
                      type="button"
                      className="btn update_btn"
                      onClick={() => navigate(`/bookstore/${item.code}`)}
                    >
                      EDIT
                    </button>
                    &nbsp;
                    <button
                      type="button"
                      className="btn del_btn"
                      onClick={() => deleteData(item.code)}
                    >
                      DELETE
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="btn_group">
          <button
            type="button"
            className="btn write_btn"
            onClick={() => navigate('/bookstorecreate')}
          >
            INSERT
          </button>
        </div>
      </section>
    </main>
  );
}

export default Bookstore;
