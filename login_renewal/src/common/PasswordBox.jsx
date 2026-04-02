import React from 'react';
import { Form, Input } from 'antd';
import { LockOutlined } from '@ant-design/icons';

const PasswordBox = ({ value, onChange, disabled }) => {
  return (
    <Form.Item
      rules={[{ required: true, message: '비밀번호를 입력해주세요!' }]}
    >
      <Input.Password 
        prefix={<LockOutlined />} 
        placeholder="비밀번호" 
        size="large" 
        value={value} 
        onChange={onChange} 
        disabled={disabled}
      />
    </Form.Item>
  );
};

export default PasswordBox;
