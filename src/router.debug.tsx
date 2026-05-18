import { createBrowserRouter } from 'react-router-dom';

// 临时测试:逐步导入组件,找出问题所在

// 测试页面
const TestPage = () => <div style={{ padding: '20px' }}><h1>测试页面</h1></div>;

// 第一步:测试导入 LoginPage
let LoginPage;
try {
  LoginPage = require('@/pages/Auth/Login').default;
  console.log('✅ LoginPage 导入成功');
} catch (e) {
  console.error('❌ LoginPage 导入失败:', e);
  LoginPage = () => <div>LoginPage 加载失败</div>;
}

// 第二步:测试导入 RegisterPage  
let RegisterPage;
try {
  RegisterPage = require('@/pages/Auth/Register').default;
  console.log('✅ RegisterPage 导入成功');
} catch (e) {
  console.error('❌ RegisterPage 导入失败:', e);
  RegisterPage = () => <div>RegisterPage 加载失败</div>;
}

// 第三步:测试导入 Layout
let Layout;
try {
  Layout = require('@/components/Layout').default;
  console.log('✅ Layout 导入成功');
} catch (e) {
  console.error('❌ Layout 导入失败:', e);
  Layout = ({ children }: any) => <div>Layout 加载失败: {children}</div>;
}

// 第四步:测试导入 HomePage
let HomePage;
try {
  HomePage = require('@/pages/Home').default;
  console.log('✅ HomePage 导入成功');
} catch (e) {
  console.error('❌ HomePage 导入失败:', e);
  HomePage = () => <div>HomePage 加载失败</div>;
}

const router = createBrowserRouter([
  {
    path: '/test',
    element: <TestPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
    ],
  },
]);

export default router;
