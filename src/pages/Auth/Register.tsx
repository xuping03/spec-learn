import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Input, Button, message } from 'antd';
import { sendVerificationCode, register } from '@/services/auth';
import { useAuthStore } from '@/store/useAuthStore';
import './Auth.css';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [sending, setSending] = useState(false);

  // 发送验证码
  const handleSendCode = async () => {
    try {
      const email = form.getFieldValue('email');
      if (!email) {
        message.error('请输入邮箱地址');
        return;
      }

      // 邮箱格式验证
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        message.error('请输入有效的邮箱地址');
        return;
      }

      setSending(true);
      await sendVerificationCode({ email, purpose: 'register' });
      message.success('验证码已发送到您的邮箱');

      // 开始60秒倒计时
      setCountdown(60);
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (error: any) {
      message.error(error.message || '发送验证码失败');
    } finally {
      setSending(false);
    }
  };

  // 提交注册
  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const { user, token } = await register({
        email: values.email,
        code: values.code,
        nickname: values.nickname,
      });

      setAuth(user, token);
      message.success('注册成功!');
      navigate('/');
    } catch (error: any) {
      message.error(error.message || '注册失败,请检查验证码是否正确');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>用户注册</h2>
        <Form
          form={form}
          onFinish={handleSubmit}
          layout="vertical"
          autoComplete="off"
        >
          <Form.Item
            name="email"
            label="邮箱地址"
            rules={[
              { required: true, message: '请输入邮箱地址' },
              { type: 'email', message: '请输入有效的邮箱地址' },
            ]}
          >
            <Input placeholder="请输入邮箱地址" size="large" />
          </Form.Item>

          <Form.Item
            name="code"
            label="验证码"
            rules={[
              { required: true, message: '请输入验证码' },
              { len: 6, message: '验证码为6位数字' },
            ]}
          >
            <div className="code-input-wrapper">
              <Input
                placeholder="请输入验证码"
                size="large"
                maxLength={6}
                style={{ flex: 1 }}
              />
              <Button
                onClick={handleSendCode}
                disabled={countdown > 0 || sending}
                loading={sending}
                size="large"
              >
                {countdown > 0 ? `${countdown}秒后重试` : '获取验证码'}
              </Button>
            </div>
          </Form.Item>

          <Form.Item name="nickname" label="昵称(可选)">
            <Input placeholder="请输入昵称" size="large" maxLength={20} />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={loading}
            >
              注册
            </Button>
          </Form.Item>

          <div className="form-footer">
            已有账号? <Link to="/login">立即登录</Link>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default RegisterPage;
