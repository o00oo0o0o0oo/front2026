import React, { useState, useEffect, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router';
import api, { getErrorMessage } from '../api/client';
import AlterContext from './AlterContext';

function Noodle() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setNoodleCount } = useContext(AlterContext);

  const loadData = useCallback(() => {
    setLoading(true);
    setError('');
    api
      .get('/noodle')
      .then((res) => {
        const rows = Array.isArray(res.data) ? res.data : [];
        setData(rows);
        setNoodleCount(rows.length);
      })
      .catch((err) => {
        setError(getErrorMessage(err, '라면 목록을 불러오지 못했습니다.'));
      })
      .finally(() => setLoading(false));
  }, [setNoodleCount]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const deleteData = (num) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;

    api
      .delete(`/noodle/${num}`)
      .then(() => {
        alert('삭제되었습니다.');
        loadData();
      })
      .catch((err) => {
        alert(getErrorMessage(err, '라면 삭제에 실패했습니다.'));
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
              <th>No.</th>
              <th>NAME</th>
              <th>COMPANY</th>
              <th>KIND</th>
              <th>PRICE</th>
              <th>E_DATE</th>
              <th>REG_DATE</th>
              <th>EDIT</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={8}>불러오는 중...</td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={8}>등록된 라면이 없습니다.</td>
              </tr>
            ) : (
              data.map((item) => (
                <tr key={item.num}>
                  <td>{item.num}</td>
                  <td>{item.name}</td>
                  <td>{item.company}</td>
                  <td>{item.kind}</td>
                  <td>{Number(item.price).toLocaleString()}</td>
                  <td>{item.e_date}</td>
                  <td>{item.reg_date}</td>
                  <td>
                    <button
                      type="button"
                      className="btn update_btn"
                      onClick={() => navigate(`/noodle/${item.num}`)}
                    >
                      EDIT
                    </button>
                    &nbsp;
                    <button
                      type="button"
                      className="btn del_btn"
                      onClick={() => deleteData(item.num)}
                    >
                      DELETE
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
      <div className="btn_group">
        <button
          type="button"
          className="btn write_btn"
          onClick={() => navigate('/noodlecreate')}
        >
          INSERT
        </button>
      </div>
    </main>
  );
}

export default Noodle;
