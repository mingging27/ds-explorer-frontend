// API 서버 주소와 목업 모드 설정을 한곳에서 관리합니다.
// .env.example 을 .env 로 복사한 뒤 값을 바꿔 쓰세요.
export const API_BASE_URL = (process.env.REACT_APP_API_BASE_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

// true 이면 백엔드 없이 목업 데이터(src/data/mockData.js)로 화면을 띄웁니다.
export const USE_MOCK = process.env.REACT_APP_USE_MOCK === "true";

// 백엔드가 돌려주는 상대 경로(/media/...)를 전체 주소로 바꿉니다.
export const mediaUrl = (path) => {
  if (!path) return "";
  return /^https?:\/\//.test(path) ? path : `${API_BASE_URL}${path}`;
};
