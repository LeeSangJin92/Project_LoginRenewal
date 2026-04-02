import React from 'react';
import { Form, Input } from 'antd';
import { UserOutlined } from '@ant-design/icons';

const UsernameBox = ({ value, onChange, disabled }) => {
  return (
    <Form.Item
      rules={[{ required: true, message: '아이디를 입력해주세요!' }]}
    >
      <Input 
        prefix={<UserOutlined />} 
        placeholder="아이디" 
        size="large" 
        value={value} 
        onChange={onChange} 
        disabled={disabled}
      />
    </Form.Item>
  );
};

export default UsernameBox;
