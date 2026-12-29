import { createContext, useState, useEffect } from 'react';
import api from '../api/client';

export const AlterContext = createContext();

export function AlterProvider({ children }) {
  const [goodsCount, setGoodsCount] = useState(0);
  const [fruitsCount, setFruitsCount] = useState(0);
  const [bookstoreCount, setBookstoreCount] = useState(0);
  const [noodleCount, setNoodleCount] = useState(0);

  // 초기 데이터 개수를 병렬 조회 (개별 실패가 다른 카운트에 영향을 주지 않도록 allSettled 사용)
  useEffect(() => {
    let active = true;

    Promise.allSettled([
      api.get('/goods'),
      api.get('/fruits'),
      api.get('/book_store'),
      api.get('/noodle'),
    ]).then(([goodsRes, fruitsRes, bookstoreRes, noodleRes]) => {
      if (!active) return;

      if (goodsRes.status === 'fulfilled' && Array.isArray(goodsRes.value.data)) {
        setGoodsCount(goodsRes.value.data.length);
      }
      if (fruitsRes.status === 'fulfilled' && Array.isArray(fruitsRes.value.data)) {
        setFruitsCount(fruitsRes.value.data.length);
      }
      if (bookstoreRes.status === 'fulfilled' && Array.isArray(bookstoreRes.value.data)) {
        setBookstoreCount(bookstoreRes.value.data.length);
      }
      if (noodleRes.status === 'fulfilled' && Array.isArray(noodleRes.value.data)) {
        setNoodleCount(noodleRes.value.data.length);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <AlterContext.Provider
      value={{
        goodsCount,
        setGoodsCount,
        fruitsCount,
        setFruitsCount,
        bookstoreCount,
        setBookstoreCount,
        noodleCount,
        setNoodleCount,
      }}
    >
      {children}
    </AlterContext.Provider>
  );
}

export default AlterContext;
