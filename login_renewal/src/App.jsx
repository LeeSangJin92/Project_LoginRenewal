import React from 'react';
import LoginPage from './page/login/LoginPage';
import MainPage from './page/main/MainPage';
import useUserStore from './store/userStore';

function App() {
  // Zustand 스토어를 통한 인증 정보 바로 읽기
  const { isLoggedIn, logout } = useUserStore();

  // Zustand 로그인 상태가 변경되면 자동으로 리렌더링되어 페이지가 스위칭 됩니다
  return (
    <>
      {isLoggedIn ? (
        <MainPage onLogout={logout} />
      ) : (
        <LoginPage />
      )}
    </>
  );
}

export default App;
