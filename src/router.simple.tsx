import { createBrowserRouter } from 'react-router-dom';

// 简单的测试页面
const TestHome = () => (
  <div style={{ padding: '40px', textAlign: 'center' }}>
    <h1>在线商城系统</h1>
    <p>如果你能看到这个页面,说明基础配置正确</p>
    <a href="/login">去登录</a>
  </div>
);

const TestLogin = () => (
  <div style={{ padding: '40px', textAlign: 'center' }}>
    <h1>登录页面</h1>
    <p>登录功能开发中...</p>
    <a href="/">返回首页</a>
  </div>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: <TestHome />,
  },
  {
    path: '/login',
    element: <TestLogin />,
  },
]);

export default router;
