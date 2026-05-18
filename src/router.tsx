import { createBrowserRouter } from 'react-router-dom';
import AuthRoute from '@/components/AuthRoute';
import Layout from '@/components/Layout';
import LoginPage from '@/pages/Auth/Login';
import RegisterPage from '@/pages/Auth/Register';
import HomePage from '@/pages/Home';
import ProductListPage from '@/pages/ProductList';
import ProductStoreListPage from '@/pages/ProductStoreList';
import CartPage from '@/pages/Cart';
import CheckoutPage from '@/pages/Checkout';
import OrderListPage from '@/pages/Order/OrderList';
import OrderDetailPage from '@/pages/Order/OrderDetail';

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
      {
        path: 'products',
        element: <ProductListPage />,
      },
      {
        path: 'product-stores',
        element: <ProductStoreListPage />,
      },
      {
        path: 'cart',
        element: (
          <AuthRoute>
            <CartPage />
          </AuthRoute>
        ),
      },
      {
        path: 'checkout',
        element: (
          <AuthRoute>
            <CheckoutPage />
          </AuthRoute>
        ),
      },
      {
        path: 'orders',
        element: (
          <AuthRoute>
            <OrderListPage />
          </AuthRoute>
        ),
      },
      {
        path: 'order/:id',
        element: (
          <AuthRoute>
            <OrderDetailPage />
          </AuthRoute>
        ),
      },
    ],
  },
]);

export default router;
