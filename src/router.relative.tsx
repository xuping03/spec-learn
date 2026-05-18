import { createBrowserRouter } from 'react-router-dom';

// 直接使用相对路径导入,测试是否是路径别名的问题
import LoginPage from './pages/Auth/Login';
import RegisterPage from './pages/Auth/Register';
import Layout from './components/Layout';
import HomePage from './pages/Home';

const router = createBrowserRouter([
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
