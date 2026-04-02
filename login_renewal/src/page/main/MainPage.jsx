import React, { useEffect } from 'react';
import { Typography, Button } from 'antd';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import useUserStore from '../../store/userStore';
import './MainPage.css';

const { Title, Text } = Typography;
const USERINFO_API_URL = 'https://devrestapi.deliverycatch.com/v2/auth/userinfo';

const MainPage = ({ onLogout }) => {
  // Zustand에서 선언한 전역 변수 정보 로드
  const { username, setUsername } = useUserStore();

  // React Query를 활용한 userInfo 통신 설정
  const { data: fetchResult, isSuccess } = useQuery({
    queryKey: ['userInfo'],
    queryFn: async () => {
      // 세션 스토리지의 토큰 로드
      const token = sessionStorage.getItem('AccessToken');
      if (!token) throw new Error('No AccessToken found');

      // POST로 빈 객체({}) 전송, 헤더에 토큰 세팅
      const response = await axios.post(
        USERINFO_API_URL,
        {}, 
        {
          headers: {
            // 통상적인 Bearer 인증 구조를 사용합니다. 
            // 만약 API명세 상 'Authorization' 대신 'AccessToken' 등의 커스텀 헤더를 쓰거나 Bearer 없이 쓰면 해당 부분 수정 필요
            Authorization: `Bearer ${token}` 
          }
        }
      );
      
      // 응답 데이터 안의 username 리턴 (구조에 맞춰 유연하게 파싱)
      return response.data?.data?.username || response.data?.username;
    },
    // 활성화 상태를 통해 메인페이지 진입 시 조건 없이 단발성 자동 호출 
    enabled: true,
    retry: false
  });

  // Query 통신 성공 후 전역 변수(Zustand)에 저장
  useEffect(() => {
    if (isSuccess && fetchResult) {
      setUsername(fetchResult);
    }
  }, [isSuccess, fetchResult, setUsername]);

  return (
    <div className="main-page-container">
      <div className="main-content">
        <Title level={2} className="success-text">로그인 성공</Title>
        
        {/* 유저 정보 렌더링 영역 */}
        <div style={{ marginBottom: '24px' }}>
          <Text strong style={{ fontSize: '18px' }}>
            {username ? `환영합니다! ${username}님` : '사용자 정보를 불러오는 중입니다...'}
          </Text>
        </div>
        
        {/* 로그아웃 액션 버튼 */}
        <Button type="primary" danger size="large" onClick={onLogout}>
          로그아웃
        </Button>
      </div>
    </div>
  );
};

export default MainPage;
