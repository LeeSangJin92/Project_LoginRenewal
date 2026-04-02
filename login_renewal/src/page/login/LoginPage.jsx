import React, { useState, useEffect } from 'react';
import { Form, Button, Checkbox, Typography } from 'antd';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import Cookies from 'js-cookie';
import UsernameBox from '../../common/UsernameBox';
import PasswordBox from '../../common/PasswordBox';
import useUserStore from '../../store/userStore';
import './LoginPage.css';

const { Title } = Typography;
const LOGIN_API_URL = 'https://devrestapi.deliverycatch.com/v2/auth/login/admin';

const LoginPage = () => {
  const { login } = useUserStore();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // 최근 로그인 모드 활성화 여부를 관리하는 상태
  const [isRecentAccountMode, setIsRecentAccountMode] = useState(false);

  // 화면이 최초 로드될 때 쿠키에서 데이터 읽어서 UI 분기 처리
  useEffect(() => {
    const cookieAccessToken = Cookies.get('AccessToken');
    const cookieRefreshToken = Cookies.get('RefreshToken');

    if (cookieAccessToken && cookieRefreshToken) {
      setIsRecentAccountMode(true);
    }
  }, []);

  const loginMutation = useMutation({
    mutationFn: (loginData) => {
      const { remember, ...apiData } = loginData;
      return axios.post(LOGIN_API_URL, apiData);
    },
    onSuccess: (response, variables) => {
      const data = response.data.data ? response.data.data : response.data;
      const accessToken = data.AccessToken;
      const refreshToken = data.RefreshToken;

      login(accessToken, refreshToken, variables.remember);
    },
    onError: (error) => {
      const errorMsg = error.response?.data?.message || '로그인에 실패하였습니다.';
      alert(errorMsg);
    }
  });

  const onFinish = (values) => {
    loginMutation.mutate({ username, password, role: 'admin', remember: values?.remember || false });
  };

  // 최근 계정 재로그인: 쿠키 값을 사용해 별도 API 없이 바로 로그인 진행
  const handleRecentLogin = () => {
    // 1. 쿠키(Cookie)에서 액세스(Access) 토큰 및 리프레시(Refresh) 토큰 불러오기
    const cookieAccessToken = Cookies.get('AccessToken');
    const cookieRefreshToken = Cookies.get('RefreshToken');
    
    // 2. 로그인(login) 액션 호출을 통해 쿠키 토큰들을 세션 스토리지(Session Storage)로 자동 복사 및 저장
    login(cookieAccessToken, cookieRefreshToken, true);
  };

  // 다른 계정 로그인: 폼을 초기화하고 다시 접근할 수 있게 모드 변경
  const handleOtherAccountLogin = () => {
    setIsRecentAccountMode(false);
    setUsername('');
    setPassword(''); // 비밀번호 입력칸은 보안을 위해 비움
  };

  return (
    <div className="login-page-container">
      <div className="login-box">
        <Title level={2} className="login-title">로그인</Title>
        
        <Form
          name="login_form"
          className="login-form"
          initialValues={{ remember: true }}
          onFinish={onFinish}
        >
          {/* RecentAccountMode 시 비활성화 */}
          <UsernameBox 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            disabled={isRecentAccountMode}
          />

          <PasswordBox 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            disabled={isRecentAccountMode}
          />

          {/* 기본 모드일 때만 로그인 정보 저장 체크박스 보임 */}
          {!isRecentAccountMode && (
            <Form.Item>
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>로그인 정보 저장</Checkbox>
              </Form.Item>
            </Form.Item>
          )}

          {/* 최근 계정 모드일 때 버튼 2개 조건부 렌더링, 아닐 때는 원래 1개 */}
          <Form.Item style={{ marginTop: isRecentAccountMode ? '24px' : '0' }}>
            {isRecentAccountMode ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <Button type="primary" size="large" onClick={handleRecentLogin} block>
                  최근 계정 재로그인
                </Button>
                <Button size="large" onClick={handleOtherAccountLogin} block>
                  다른 계정 로그인
                </Button>
              </div>
            ) : (
              <Button 
                type="primary" 
                htmlType="submit" 
                className="login-form-button" 
                size="large" 
                loading={loginMutation.isPending}
                block
              >
                로그인
              </Button>
            )}
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default LoginPage;
