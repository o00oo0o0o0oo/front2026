import axios from 'axios';
import { clearAuth, getValidToken } from '../utils/auth';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'https://port-0-backend-my83vhmnd21fffd4.sel3.cloudtype.app',
});

// 유효한 토큰이 있으면 Authorization 헤더 자동 첨부
api.interceptors.request.use((config) => {
  const token = getValidToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 만료/위조 토큰으로 401 응답 시 저장된 인증 정보 정리
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem('token')) {
      clearAuth();
    }
    return Promise.reject(error);
  }
);

export function getErrorMessage(err, fallback = '요청 처리에 실패했습니다.') {
  return err.response?.data?.error || fallback;
}

export default api;
