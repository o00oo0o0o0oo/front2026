import React, { useState, useEffect, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router';
import api, { getErrorMessage } from '../api/client';
import { AlterContext } from './AlterContext';

function Goods() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setGoodsCount } = useContext(AlterContext);

  const loadData = useCallback(() => {
    setLoading(true);
    setError('');
    api
      .get('/goods')
      .then((res) => {
        const rows = Array.isArray(res.data) ? res.data : [];
        setData(rows);
        setGoodsCount(rows.length);
      })
      .catch((err) => {
        setError(getErrorMessage(err, '상품 목록을 불러오지 못했습니다.'));
      })
      .finally(() => setLoading(false));
  }, [setGoodsCount]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const deleteData = (g_code) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;

    api
      .delete(`/goods/${g_code}`)
      .then(() => {
        alert('삭제되었습니다.');
        loadData();
      })
      .catch((err) => {
        alert(getErrorMessage(err, '상품 삭제에 실패했습니다.'));
        if (err.response?.status === 401) navigate('/login');
      });
  };

  return (
    <main>
      {error && <p className="status_msg error">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>CODE No.</th>
            <th>NAME</th>
            <th>PRICE</th>
            <th>EDIT</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan={4}>불러오는 중...</td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={4}>등록된 상품이 없습니다.</td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={item.g_code}>
                <td>{item.g_code}</td>
                <td>{item.g_name}</td>
                <td>{Number(item.g_cost).toLocaleString()}</td>
                <td>
                  <button
                    type="button"
                    className="btn update_btn"
                    onClick={() => navigate(`/goods/${item.g_code}`)}
                  >
                    EDIT
                  </button>
                  &nbsp;
                  <button
                    type="button"
                    className="btn del_btn"
                    onClick={() => deleteData(item.g_code)}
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
          onClick={() => navigate('/goodscreate')}
        >
          INSERT
        </button>
      </div>
    </main>
  );
}

export default Goods;
