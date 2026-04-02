import { create } from 'zustand';
import Cookies from 'js-cookie';

const useUserStore = create((set) => ({
  isLoggedIn: false, // 로그인 인증 상태를 전역으로 관리
  username: null, // 조회한 사용자 정보 식별자 보관

  // 화면으로부터 유저네임(username) 데이터를 갱신받는 전역 액션
  setUsername: (username) => {
    set({ username });
  },

  // 로그인 성공 시 호출 액션 (remember 여부 추가)
  login: (accessToken, refreshToken, remember = false) => {
    // 1. 세션 스토리지(Session Storage)에는 기본적으로 토큰 저장
    sessionStorage.setItem('AccessToken', accessToken);
    sessionStorage.setItem('RefreshToken', refreshToken);
    
    // 2. 쿠키(Cookie)에는 로그인 정보 저장 체크박스(remember)가 true일 때만 저장
    if (remember) {
      Cookies.set('AccessToken', accessToken, { path: '/' });
      Cookies.set('RefreshToken', refreshToken, { path: '/' });
    }
    
    // 3. 상태 업데이트 (로그인 여부 갱신)
    set({ isLoggedIn: true });
  },

  // 로그아웃 시 호출 액션
  logout: () => {
    // 현재 저장된 리프레시 토큰(Refresh Token) 불러오기
    const sessionRefresh = sessionStorage.getItem('RefreshToken');
    const cookieRefresh = Cookies.get('RefreshToken');

    // 세션 스토리지 무조건 제거
    sessionStorage.removeItem('AccessToken');
    sessionStorage.removeItem('RefreshToken');
    
    // 세션 토큰과 쿠키 토큰 내용이 일치할 경우에만 쿠키(Cookie) 제거
    if (sessionRefresh && sessionRefresh === cookieRefresh) {
      Cookies.remove('AccessToken', { path: '/' });
      Cookies.remove('RefreshToken', { path: '/' });
    }
    
    // 상태 초기화
    set({ isLoggedIn: false, username: null });
  }
}));

export default useUserStore;
