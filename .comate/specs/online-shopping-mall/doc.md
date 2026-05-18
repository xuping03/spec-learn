# 在线商城系统技术方案文档

## 一、项目概述

### 1.1 功能需求
构建一个完整的在线商城系统,包含以下核心功能:
- 用户注册与登录(邮箱+验证码)
- 首页展示
- 商品列表展示与筛选
- 购物车管理
- 商品购买流程
- 订单创建与管理
- 支付功能

### 1.2 技术栈选型
- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **状态管理**: Zustand (轻量级状态管理)
- **路由**: React Router v6
- **UI组件库**: Ant Design
- **HTTP客户端**: Axios
- **样式方案**: CSS Modules + TailwindCSS
- **后端模拟**: JSON Server (用于快速原型开发)

## 二、系统架构设计

### 2.1 目录结构
```
spec-learn/
├── src/
│   ├── pages/              # 页面组件
│   │   ├── Auth/           # 认证相关页面
│   │   │   ├── Login.tsx   # 登录页
│   │   │   └── Register.tsx# 注册页
│   │   ├── Home/           # 首页
│   │   ├── ProductList/    # 商品列表页
│   │   ├── Cart/           # 购物车页
│   │   ├── Checkout/       # 结算页
│   │   └── Order/          # 订单页
│   ├── components/         # 通用组件
│   │   ├── Header/         # 头部导航
│   │   ├── Footer/         # 底部信息
│   │   ├── ProductCard/    # 商品卡片
│   │   ├── CartItem/       # 购物车项
│   │   └── AuthRoute/      # 登录鉴权路由
│   ├── store/              # 状态管理
│   │   ├── useAuthStore.ts # 用户认证状态
│   │   ├── useCartStore.ts # 购物车状态
│   │   └── useOrderStore.ts# 订单状态
│   ├── services/           # API服务
│   │   ├── auth.ts         # 认证服务
│   │   ├── product.ts      # 商品服务
│   │   ├── cart.ts         # 购物车服务
│   │   ├── order.ts        # 订单服务
│   │   └── payment.ts      # 支付服务
│   ├── types/              # TypeScript类型定义
│   │   ├── auth.ts
│   │   ├── product.ts
│   │   ├── cart.ts
│   │   └── order.ts
│   ├── utils/              # 工具函数
│   │   ├── request.ts      # HTTP请求封装
│   │   └── format.ts       # 格式化工具
│   ├── App.tsx             # 应用根组件
│   ├── main.tsx            # 应用入口
│   └── router.tsx          # 路由配置
├── mock/                   # 模拟数据
│   └── db.json             # JSON Server数据
├── public/                 # 静态资源
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

### 2.2 数据模型设计

#### 用户 (User)
```typescript
interface User {
  id: string;
  email: string;
  nickname?: string;
  avatar?: string;
  createdAt: string;
  lastLoginAt?: string;
}
```

#### 验证码记录 (VerificationCode)
```typescript
interface VerificationCode {
  id: string;
  email: string;
  code: string;
  purpose: 'register' | 'login' | 'reset_password';
  expiresAt: string;
  createdAt: string;
  used: boolean;
}
```

#### 商品 (Product)
```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  stock: number;
  sales: number;
  rating: number;
  tags?: string[];
}
```

#### 购物车项 (CartItem)
```typescript
interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  selected: boolean;
}
```

#### 订单 (Order)
```typescript
interface Order {
  id: string;
  userId: string;
  orderNo: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled';
  paymentMethod?: string;
  shippingAddress: Address;
  createdAt: string;
  paidAt?: string;
}

interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
}

interface Address {
  name: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  detail: string;
}
```

## 三、详细功能设计

### 3.1 用户注册功能

#### 功能描述
- 用户输入邮箱地址
- 发送验证码到邮箱
- 验证码60秒倒计时,倒计时结束后可重新发送
- 用户输入验证码完成注册
- 注册成功后自动登录

#### 涉及文件
- `/src/pages/Auth/Register.tsx` - 注册页面组件
- `/src/services/auth.ts` - 认证服务API
- `/src/store/useAuthStore.ts` - 用户认证状态管理
- `/src/types/auth.ts` - 认证相关类型定义

#### 实现细节
```typescript
// src/types/auth.ts
export interface User {
  id: string;
  email: string;
  nickname?: string;
  avatar?: string;
  createdAt: string;
  lastLoginAt?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface SendCodeParams {
  email: string;
  purpose: 'register' | 'login';
}

export interface RegisterParams {
  email: string;
  code: string;
  nickname?: string;
}

export interface LoginParams {
  email: string;
  code: string;
}
```

```typescript
// src/services/auth.ts
import request from '@/utils/request';
import { AuthResponse, SendCodeParams, RegisterParams, LoginParams } from '@/types/auth';

// 发送验证码
export const sendVerificationCode = async (params: SendCodeParams): Promise<void> => {
  return request.post('/auth/send-code', params);
};

// 注册
export const register = async (params: RegisterParams): Promise<AuthResponse> => {
  return request.post('/auth/register', params);
};

// 登录
export const login = async (params: LoginParams): Promise<AuthResponse> => {
  return request.post('/auth/login', params);
};

// 获取当前用户信息
export const getCurrentUser = async (): Promise<User> => {
  return request.get('/auth/me');
};

// 退出登录
export const logout = async (): Promise<void> => {
  return request.post('/auth/logout');
};
```

```typescript
// src/store/useAuthStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types/auth';

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      setAuth: (user, token) => {
        set({ user, token, isAuthenticated: true });
      },

      clearAuth: () => {
        set({ user: null, token: null, isAuthenticated: false });
      },

      updateUser: (userData) => {
        const currentUser = get().user;
        if (currentUser) {
          set({ user: { ...currentUser, ...userData } });
        }
      }
    }),
    { name: 'auth-storage' }
  )
);
```

```typescript
// src/pages/Auth/Register.tsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Input, Button, message } from 'antd';
import { sendVerificationCode, register } from '@/services/auth';
import { useAuthStore } from '@/store/useAuthStore';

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
        nickname: values.nickname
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
    <div className="register-page">
      <div className="register-container">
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
              { type: 'email', message: '请输入有效的邮箱地址' }
            ]}
          >
            <Input placeholder="请输入邮箱地址" size="large" />
          </Form.Item>

          <Form.Item
            name="code"
            label="验证码"
            rules={[
              { required: true, message: '请输入验证码' },
              { len: 6, message: '验证码为6位数字' }
            ]}
          >
            <Input
              placeholder="请输入验证码"
              size="large"
              maxLength={6}
              suffix={
                <Button
                  type="link"
                  onClick={handleSendCode}
                  disabled={countdown > 0 || sending}
                  loading={sending}
                >
                  {countdown > 0 ? `${countdown}秒后重试` : '获取验证码'}
                </Button>
              }
            />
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
```

#### 数据流
1. 用户输入邮箱地址
2. 点击"获取验证码"按钮调用 `sendVerificationCode` API
3. 后端生成6位随机数字验证码,存储到数据库并设置10分钟过期时间
4. 后端发送验证码到用户邮箱(模拟环境下直接返回验证码)
5. 前端开始60秒倒计时
6. 用户输入验证码和可选昵称
7. 提交表单调用 `register` API
8. 后端验证邮箱和验证码的有效性
9. 验证通过后创建用户账号,生成JWT token
10. 前端接收用户信息和token,存储到Zustand Store和localStorage
11. 自动跳转到首页

#### 边界条件处理
- 邮箱格式验证(前后端双重验证)
- 验证码必须为6位数字
- 验证码10分钟内有效
- 验证码只能使用一次
- 同一邮箱60秒内只能发送一次验证码
- 邮箱已注册时提示用户直接登录
- 昵称长度限制20个字符

### 3.2 用户登录功能

#### 功能描述
- 用户输入已注册的邮箱地址
- 发送验证码到邮箱
- 验证码60秒倒计时
- 用户输入验证码完成登录
- 登录成功后跳转到原页面或首页

#### 涉及文件
- `/src/pages/Auth/Login.tsx` - 登录页面组件
- `/src/services/auth.ts` - 认证服务API
- `/src/store/useAuthStore.ts` - 用户认证状态管理

#### 实现细节
```typescript
// src/pages/Auth/Login.tsx
import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Form, Input, Button, message } from 'antd';
import { sendVerificationCode, login } from '@/services/auth';
import { useAuthStore } from '@/store/useAuthStore';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setAuth } = useAuthStore();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [sending, setSending] = useState(false);

  // 获取跳转前的页面路径
  const from = (location.state as any)?.from?.pathname || '/';

  // 发送验证码
  const handleSendCode = async () => {
    try {
      const email = form.getFieldValue('email');
      if (!email) {
        message.error('请输入邮箱地址');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        message.error('请输入有效的邮箱地址');
        return;
      }

      setSending(true);
      await sendVerificationCode({ email, purpose: 'login' });
      message.success('验证码已发送到您的邮箱');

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

  // 提交登录
  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const { user, token } = await login({
        email: values.email,
        code: values.code
      });

      setAuth(user, token);
      message.success('登录成功!');
      navigate(from, { replace: true });
    } catch (error: any) {
      message.error(error.message || '登录失败,请检查验证码是否正确');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>用户登录</h2>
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
              { type: 'email', message: '请输入有效的邮箱地址' }
            ]}
          >
            <Input placeholder="请输入邮箱地址" size="large" />
          </Form.Item>

          <Form.Item
            name="code"
            label="验证码"
            rules={[
              { required: true, message: '请输入验证码' },
              { len: 6, message: '验证码为6位数字' }
            ]}
          >
            <Input
              placeholder="请输入验证码"
              size="large"
              maxLength={6}
              suffix={
                <Button
                  type="link"
                  onClick={handleSendCode}
                  disabled={countdown > 0 || sending}
                  loading={sending}
                >
                  {countdown > 0 ? `${countdown}秒后重试` : '获取验证码'}
                </Button>
              }
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={loading}
            >
              登录
            </Button>
          </Form.Item>

          <div className="form-footer">
            还没有账号? <Link to="/register">立即注册</Link>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default LoginPage;
```

#### 数据流
1. 用户输入邮箱地址
2. 点击"获取验证码"调用 `sendVerificationCode` API
3. 后端验证邮箱是否已注册
4. 未注册时提示用户先注册
5. 已注册时生成验证码并发送到邮箱
6. 前端开始60秒倒计时
7. 用户输入验证码
8. 提交表单调用 `login` API
9. 后端验证邮箱和验证码
10. 验证通过后生成JWT token
11. 更新用户最后登录时间
12. 前端存储用户信息和token
13. 跳转到登录前的页面或首页

#### 边界条件处理
- 邮箱必须已注册才能登录
- 验证码必须有效且未使用
- 60秒内不能重复发送验证码
- 登录成功后记录最后登录时间
- Token过期时自动跳转到登录页

### 3.3 路由鉴权与请求拦截

#### 功能描述
- 需要登录的页面进行鉴权
- 未登录时跳转到登录页
- HTTP请求自动携带token
- Token过期时自动跳转登录页

#### 涉及文件
- `/src/components/AuthRoute/index.tsx` - 鉴权路由组件
- `/src/utils/request.ts` - HTTP请求拦截器
- `/src/router.tsx` - 路由配置

#### 实现细节
```typescript
// src/components/AuthRoute/index.tsx
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';

interface AuthRouteProps {
  children: React.ReactNode;
}

const AuthRoute: React.FC<AuthRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    // 保存当前位置,登录后跳转回来
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default AuthRoute;
```

```typescript
// src/utils/request.ts
import axios from 'axios';
import { message } from 'antd';
import { useAuthStore } from '@/store/useAuthStore';

const request = axios.create({
  baseURL: 'http://localhost:3000/api',
  timeout: 10000
});

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    const { token } = useAuthStore.getState();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      
      if (status === 401) {
        // Token过期或无效
        useAuthStore.getState().clearAuth();
        message.error('登录已过期,请重新登录');
        window.location.href = '/login';
      } else if (status === 403) {
        message.error('没有权限访问');
      } else if (status === 404) {
        message.error('请求的资源不存在');
      } else if (status >= 500) {
        message.error('服务器错误,请稍后重试');
      } else {
        message.error(data.message || '请求失败');
      }
    } else if (error.request) {
      message.error('网络错误,请检查网络连接');
    } else {
      message.error('请求失败');
    }
    
    return Promise.reject(error);
  }
);

export default request;
```

```typescript
// src/router.tsx
import { createBrowserRouter } from 'react-router-dom';
import AuthRoute from '@/components/AuthRoute';
import Layout from '@/components/Layout';
import LoginPage from '@/pages/Auth/Login';
import RegisterPage from '@/pages/Auth/Register';
import HomePage from '@/pages/Home';
import ProductListPage from '@/pages/ProductList';
import CartPage from '@/pages/Cart';
import CheckoutPage from '@/pages/Checkout';
import OrderListPage from '@/pages/Order/OrderList';
import OrderDetailPage from '@/pages/Order/OrderDetail';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />
  },
  {
    path: '/register',
    element: <RegisterPage />
  },
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: 'products',
        element: <ProductListPage />
      },
      {
        path: 'cart',
        element: (
          <AuthRoute>
            <CartPage />
          </AuthRoute>
        )
      },
      {
        path: 'checkout',
        element: (
          <AuthRoute>
            <CheckoutPage />
          </AuthRoute>
        )
      },
      {
        path: 'orders',
        element: (
          <AuthRoute>
            <OrderListPage />
          </AuthRoute>
        )
      },
      {
        path: 'order/:id',
        element: (
          <AuthRoute>
            <OrderDetailPage />
          </AuthRoute>
        )
      }
    ]
  }
]);

export default router;
```

#### 数据流
1. 用户访问需要登录的页面
2. `AuthRoute` 组件检查 `isAuthenticated` 状态
3. 未登录时跳转到登录页,并保存当前路径
4. 所有HTTP请求通过拦截器自动添加 `Authorization` header
5. 响应401状态码时清除认证信息并跳转登录页

### 3.4 Header导航栏用户信息展示

#### 功能描述
- 未登录时显示"登录/注册"按钮
- 已登录时显示用户头像和昵称
- 点击头像显示下拉菜单(个人中心、订单、退出登录)

#### 涉及文件
- `/src/components/Header/index.tsx` - 头部导航组件
- `/src/components/Header/UserMenu.tsx` - 用户菜单组件

#### 实现细节
```typescript
// src/components/Header/UserMenu.tsx
import { useNavigate } from 'react-router-dom';
import { Dropdown, Avatar, message } from 'antd';
import { UserOutlined, LogoutOutlined, ShoppingOutlined } from '@ant-design/icons';
import { useAuthStore } from '@/store/useAuthStore';
import { logout } from '@/services/auth';

const UserMenu = () => {
  const navigate = useNavigate();
  const { user, clearAuth } = useAuthStore();

  const handleLogout = async () => {
    try {
      await logout();
      clearAuth();
      message.success('已退出登录');
      navigate('/');
    } catch (error) {
      clearAuth();
      navigate('/');
    }
  };

  const menuItems = [
    {
      key: 'orders',
      icon: <ShoppingOutlined />,
      label: '我的订单',
      onClick: () => navigate('/orders')
    },
    {
      type: 'divider'
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: handleLogout
    }
  ];

  return (
    <Dropdown menu={{ items: menuItems }} placement="bottomRight">
      <div className="user-info">
        <Avatar src={user?.avatar} icon={<UserOutlined />} />
        <span className="username">{user?.nickname || user?.email}</span>
      </div>
    </Dropdown>
  );
};

export default UserMenu;
```

```typescript
// src/components/Header/index.tsx (部分代码)
import { Link } from 'react-router-dom';
import { Button } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import UserMenu from './UserMenu';

const Header = () => {
  const { isAuthenticated } = useAuthStore();
  const { getTotalCount } = useCartStore();
  const cartCount = getTotalCount();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          在线商城
        </Link>

        <nav className="nav">
          <Link to="/">首页</Link>
          <Link to="/products">商品列表</Link>
        </nav>

        <div className="header-actions">
          <Link to="/cart" className="cart-btn">
            <ShoppingCartOutlined />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>

          {isAuthenticated ? (
            <UserMenu />
          ) : (
            <div className="auth-btns">
              <Link to="/login">
                <Button>登录</Button>
              </Link>
              <Link to="/register">
                <Button type="primary">注册</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
```

### 3.5 首页 (Home Page)

#### 功能描述
- 展示轮播广告/Banner
- 展示热门分类
- 展示推荐商品
- 展示热销商品

#### 涉及文件
- `/src/pages/Home/index.tsx` - 首页主组件
- `/src/pages/Home/Banner.tsx` - 轮播组件
- `/src/pages/Home/CategorySection.tsx` - 分类区域
- `/src/pages/Home/ProductSection.tsx` - 商品展示区域
- `/src/services/product.ts` - 获取推荐商品API

#### 实现细节
```typescript
// src/pages/Home/index.tsx
import { useEffect, useState } from 'react';
import { getRecommendProducts, getHotProducts } from '@/services/product';
import Banner from './Banner';
import CategorySection from './CategorySection';
import ProductSection from './ProductSection';

const HomePage = () => {
  const [recommendProducts, setRecommendProducts] = useState([]);
  const [hotProducts, setHotProducts] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [recommend, hot] = await Promise.all([
      getRecommendProducts(),
      getHotProducts()
    ]);
    setRecommendProducts(recommend);
    setHotProducts(hot);
  };

  return (
    <div className="home-page">
      <Banner />
      <CategorySection />
      <ProductSection title="推荐商品" products={recommendProducts} />
      <ProductSection title="热销商品" products={hotProducts} />
    </div>
  );
};
```

#### 数据流
1. 组件挂载时调用 `loadData()`
2. 并发请求推荐商品和热销商品API
3. 更新组件状态触发重新渲染
4. 点击商品卡片跳转到商品详情

### 3.2 商品列表页 (Product List Page)

#### 功能描述
- 展示商品列表(支持分页)
- 按分类筛选商品
- 按价格、销量、评分排序
- 价格区间筛选
- 搜索商品

#### 涉及文件
- `/src/pages/ProductList/index.tsx` - 商品列表主组件
- `/src/pages/ProductList/FilterBar.tsx` - 筛选栏组件
- `/src/pages/ProductList/SortBar.tsx` - 排序栏组件
- `/src/components/ProductCard/index.tsx` - 商品卡片组件
- `/src/services/product.ts` - 商品查询API

#### 实现细节
```typescript
// src/pages/ProductList/index.tsx
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '@/services/product';
import FilterBar from './FilterBar';
import SortBar from './SortBar';
import ProductCard from '@/components/ProductCard';
import { Pagination } from 'antd';

const ProductListPage = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    keyword: searchParams.get('keyword') || '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'default',
    page: 1,
    pageSize: 20
  });

  useEffect(() => {
    loadProducts();
  }, [filters]);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const { data, total } = await getProducts(filters);
      setProducts(data);
      setTotal(total);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters, page: 1 });
  };

  return (
    <div className="product-list-page">
      <FilterBar filters={filters} onChange={handleFilterChange} />
      <SortBar sortBy={filters.sortBy} onChange={(sortBy) => 
        setFilters({ ...filters, sortBy })
      } />
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Pagination 
        current={filters.page}
        pageSize={filters.pageSize}
        total={total}
        onChange={(page) => setFilters({ ...filters, page })}
      />
    </div>
  );
};
```

#### 数据流
1. 从URL参数读取初始筛选条件
2. 根据筛选条件调用商品查询API
3. 用户修改筛选/排序条件触发重新请求
4. 分页切换触发数据加载

### 3.3 购物车页 (Shopping Cart Page)

#### 功能描述
- 展示购物车商品列表
- 修改商品数量
- 删除商品
- 全选/取消全选
- 计算选中商品总价
- 跳转到结算页

#### 涉及文件
- `/src/pages/Cart/index.tsx` - 购物车主组件
- `/src/components/CartItem/index.tsx` - 购物车项组件
- `/src/store/useCartStore.ts` - 购物车状态管理
- `/src/services/cart.ts` - 购物车API

#### 实现细节
```typescript
// src/store/useCartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '@/types';

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  toggleSelect: (itemId: string) => void;
  toggleSelectAll: () => void;
  clearSelected: () => void;
  getSelectedItems: () => CartItem[];
  getTotalPrice: () => number;
  getTotalCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product, quantity = 1) => {
        const items = get().items;
        const existItem = items.find(item => item.productId === product.id);
        
        if (existItem) {
          set({
            items: items.map(item =>
              item.productId === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          });
        } else {
          set({
            items: [...items, {
              id: Date.now().toString(),
              productId: product.id,
              product,
              quantity,
              selected: true
            }]
          });
        }
      },
      
      removeItem: (itemId) => {
        set({ items: get().items.filter(item => item.id !== itemId) });
      },
      
      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        set({
          items: get().items.map(item =>
            item.id === itemId ? { ...item, quantity } : item
          )
        });
      },
      
      toggleSelect: (itemId) => {
        set({
          items: get().items.map(item =>
            item.id === itemId ? { ...item, selected: !item.selected } : item
          )
        });
      },
      
      toggleSelectAll: () => {
        const items = get().items;
        const allSelected = items.every(item => item.selected);
        set({
          items: items.map(item => ({ ...item, selected: !allSelected }))
        });
      },
      
      clearSelected: () => {
        set({ items: get().items.filter(item => !item.selected) });
      },
      
      getSelectedItems: () => {
        return get().items.filter(item => item.selected);
      },
      
      getTotalPrice: () => {
        return get().items
          .filter(item => item.selected)
          .reduce((sum, item) => sum + item.product.price * item.quantity, 0);
      },
      
      getTotalCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      }
    }),
    { name: 'cart-storage' }
  )
);
```

```typescript
// src/pages/Cart/index.tsx
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '@/store/useCartStore';
import CartItem from '@/components/CartItem';
import { Button, Checkbox, Empty } from 'antd';

const CartPage = () => {
  const navigate = useNavigate();
  const { 
    items, 
    toggleSelectAll, 
    getSelectedItems,
    getTotalPrice 
  } = useCartStore();
  
  const selectedItems = getSelectedItems();
  const totalPrice = getTotalPrice();
  const allSelected = items.length > 0 && items.every(item => item.selected);

  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      message.warning('请选择要结算的商品');
      return;
    }
    navigate('/checkout');
  };

  if (items.length === 0) {
    return <Empty description="购物车是空的" />;
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <Checkbox checked={allSelected} onChange={toggleSelectAll}>
          全选
        </Checkbox>
        <span>商品</span>
        <span>单价</span>
        <span>数量</span>
        <span>小计</span>
        <span>操作</span>
      </div>
      
      <div className="cart-list">
        {items.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
      
      <div className="cart-footer">
        <div className="total-info">
          <span>已选择 {selectedItems.length} 件商品</span>
          <span className="total-price">
            合计: ¥{totalPrice.toFixed(2)}
          </span>
        </div>
        <Button 
          type="primary" 
          size="large"
          onClick={handleCheckout}
          disabled={selectedItems.length === 0}
        >
          去结算
        </Button>
      </div>
    </div>
  );
};
```

#### 数据流
1. 从 Zustand Store 读取购物车数据
2. 用户操作(增删改查)触发 Store 更新
3. Store 数据持久化到 localStorage
4. 点击结算跳转到结算页,携带选中商品信息

### 3.4 订单结算与支付

#### 功能描述
- 确认订单信息
- 填写/选择收货地址
- 选择支付方式
- 创建订单
- 调用支付接口
- 跳转到订单详情页

#### 涉及文件
- `/src/pages/Checkout/index.tsx` - 结算页主组件
- `/src/pages/Checkout/AddressForm.tsx` - 地址表单组件
- `/src/pages/Order/OrderDetail.tsx` - 订单详情页
- `/src/pages/Order/OrderList.tsx` - 订单列表页
- `/src/services/order.ts` - 订单API
- `/src/services/payment.ts` - 支付API
- `/src/store/useOrderStore.ts` - 订单状态管理

#### 实现细节
```typescript
// src/pages/Checkout/index.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Radio, Button, message } from 'antd';
import { useCartStore } from '@/store/useCartStore';
import { createOrder } from '@/services/order';
import { createPayment } from '@/services/payment';
import AddressForm from './AddressForm';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { getSelectedItems, clearSelected } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  
  const selectedItems = getSelectedItems();
  const totalAmount = selectedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity, 
    0
  );

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      // 1. 创建订单
      const orderData = {
        items: selectedItems.map(item => ({
          productId: item.productId,
          productName: item.product.name,
          productImage: item.product.image,
          price: item.product.price,
          quantity: item.quantity
        })),
        totalAmount,
        shippingAddress: values.address,
        paymentMethod: values.paymentMethod
      };
      
      const order = await createOrder(orderData);
      
      // 2. 调用支付接口
      const paymentResult = await createPayment({
        orderId: order.id,
        amount: totalAmount,
        method: values.paymentMethod
      });
      
      // 3. 支付成功后清空购物车选中项
      if (paymentResult.success) {
        clearSelected();
        message.success('支付成功!');
        navigate(`/order/${order.id}`);
      } else {
        message.error('支付失败,请重试');
      }
    } catch (error) {
      message.error('订单创建失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <Form form={form} onFinish={handleSubmit} layout="vertical">
        <div className="section">
          <h3>收货地址</h3>
          <Form.Item name="address" rules={[{ required: true }]}>
            <AddressForm />
          </Form.Item>
        </div>
        
        <div className="section">
          <h3>商品信息</h3>
          {selectedItems.map(item => (
            <div key={item.id} className="order-item">
              <img src={item.product.image} alt={item.product.name} />
              <span>{item.product.name}</span>
              <span>¥{item.product.price}</span>
              <span>x{item.quantity}</span>
              <span>¥{(item.product.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        
        <div className="section">
          <h3>支付方式</h3>
          <Form.Item 
            name="paymentMethod" 
            initialValue="alipay"
            rules={[{ required: true }]}
          >
            <Radio.Group>
              <Radio value="alipay">支付宝</Radio>
              <Radio value="wechat">微信支付</Radio>
              <Radio value="unionpay">银联支付</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
        
        <div className="checkout-footer">
          <div className="total">
            实付款: <span className="amount">¥{totalAmount.toFixed(2)}</span>
          </div>
          <Button 
            type="primary" 
            size="large" 
            htmlType="submit"
            loading={loading}
          >
            提交订单
          </Button>
        </div>
      </Form>
    </div>
  );
};
```

```typescript
// src/services/order.ts
import request from '@/utils/request';
import { Order } from '@/types/order';

export const createOrder = async (data: any): Promise<Order> => {
  const orderNo = 'ORD' + Date.now();
  const order = {
    ...data,
    orderNo,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  return request.post('/orders', order);
};

export const getOrderDetail = async (orderId: string): Promise<Order> => {
  return request.get(`/orders/${orderId}`);
};

export const getOrderList = async (): Promise<Order[]> => {
  return request.get('/orders');
};

export const cancelOrder = async (orderId: string): Promise<void> => {
  return request.patch(`/orders/${orderId}`, { status: 'cancelled' });
};
```

```typescript
// src/services/payment.ts
import request from '@/utils/request';

interface PaymentParams {
  orderId: string;
  amount: number;
  method: string;
}

interface PaymentResult {
  success: boolean;
  transactionId?: string;
  message?: string;
}

export const createPayment = async (params: PaymentParams): Promise<PaymentResult> => {
  // 模拟支付流程
  return new Promise((resolve) => {
    setTimeout(() => {
      // 模拟90%支付成功率
      const success = Math.random() > 0.1;
      resolve({
        success,
        transactionId: success ? 'TXN' + Date.now() : undefined,
        message: success ? '支付成功' : '支付失败'
      });
    }, 1500);
  });
};
```

#### 数据流
1. 从购物车 Store 获取选中商品
2. 用户填写收货地址和选择支付方式
3. 提交表单创建订单 -> 调用 `/orders` POST API
4. 订单创建成功后调用支付接口 -> 模拟支付流程
5. 支付成功后更新订单状态为 `paid`
6. 清空购物车选中项
7. 跳转到订单详情页

### 3.5 订单管理

#### 功能描述
- 查看订单列表
- 查看订单详情
- 取消订单

#### 涉及文件
- `/src/pages/Order/OrderList.tsx` - 订单列表页
- `/src/pages/Order/OrderDetail.tsx` - 订单详情页
- `/src/services/order.ts` - 订单API

#### 实现细节
```typescript
// src/pages/Order/OrderList.tsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tabs, Empty, Tag } from 'antd';
import { getOrderList } from '@/services/order';
import { Order } from '@/types/order';

const OrderListPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const data = await getOrderList();
    setOrders(data);
  };

  const getStatusText = (status: string) => {
    const map = {
      pending: '待支付',
      paid: '已支付',
      shipped: '已发货',
      completed: '已完成',
      cancelled: '已取消'
    };
    return map[status] || status;
  };

  const filteredOrders = activeTab === 'all' 
    ? orders 
    : orders.filter(order => order.status === activeTab);

  return (
    <div className="order-list-page">
      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <Tabs.TabPane tab="全部" key="all" />
        <Tabs.TabPane tab="待支付" key="pending" />
        <Tabs.TabPane tab="已支付" key="paid" />
        <Tabs.TabPane tab="已发货" key="shipped" />
        <Tabs.TabPane tab="已完成" key="completed" />
      </Tabs>
      
      {filteredOrders.length === 0 ? (
        <Empty description="暂无订单" />
      ) : (
        <div className="order-list">
          {filteredOrders.map(order => (
            <div 
              key={order.id} 
              className="order-card"
              onClick={() => navigate(`/order/${order.id}`)}
            >
              <div className="order-header">
                <span>订单号: {order.orderNo}</span>
                <Tag>{getStatusText(order.status)}</Tag>
              </div>
              <div className="order-items">
                {order.items.map((item, index) => (
                  <img key={index} src={item.productImage} alt={item.productName} />
                ))}
              </div>
              <div className="order-footer">
                <span>共{order.items.length}件商品</span>
                <span className="amount">¥{order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
```

## 四、API接口设计

### 4.1 商品相关接口

```
GET    /products              获取商品列表
GET    /products/:id          获取商品详情
GET    /products/recommend    获取推荐商品
GET    /products/hot          获取热销商品
```

### 4.2 购物车相关接口
由于购物车使用本地状态管理(Zustand + localStorage),暂不需要后端接口。如需支持多端同步,后续可扩展:
```
GET    /cart                  获取购物车
POST   /cart/items            添加商品到购物车
PUT    /cart/items/:id        更新购物车项
DELETE /cart/items/:id        删除购物车项
```

### 4.3 订单相关接口

```
POST   /orders                创建订单
GET    /orders                获取订单列表
GET    /orders/:id            获取订单详情
PATCH  /orders/:id            更新订单状态
DELETE /orders/:id            取消订单
```

### 4.4 支付相关接口

```
POST   /payments              创建支付
GET    /payments/:id          查询支付状态
```

## 五、异常处理与边界条件

### 5.1 库存处理
- 加入购物车时检查库存
- 结算时再次验证库存
- 库存不足时给出提示并限制购买数量

### 5.2 价格一致性
- 订单创建时使用当时的商品价格
- 订单中保存价格快照,避免后续价格变动影响

### 5.3 支付异常
- 支付超时处理
- 支付失败重试机制
- 订单状态回滚

### 5.4 网络异常
- 请求超时处理
- 请求失败重试
- 错误提示友好化

### 5.5 表单验证
- 收货地址完整性验证
- 手机号格式验证
- 必填字段验证

## 六、性能优化方案

### 6.1 前端优化
- 商品列表虚拟滚动(数据量大时)
- 图片懒加载
- 路由懒加载
- 组件按需加载
- 使用 React.memo 避免不必要的重渲染

### 6.2 请求优化
- API请求防抖节流
- 接口数据缓存
- 并发请求优化

### 6.3 状态管理优化
- 使用 Zustand 轻量级状态管理
- 购物车数据持久化到 localStorage
- 避免过度的全局状态

## 七、后续扩展方向

### 7.1 功能扩展
- 用户登录注册
- 商品详情页
- 商品评价系统
- 收藏/关注功能
- 优惠券系统
- 物流跟踪

### 7.2 技术扩展
- 接入真实支付网关
- 后端服务开发(Node.js/Java/Go)
- 数据库设计与实现
- 用户认证与授权
- CDN静态资源加速

## 八、开发规范

### 8.1 代码规范
- 使用 ESLint + Prettier 统一代码风格
- TypeScript 严格模式
- 组件和函数使用 JSDoc 注释
- 遵循 React Hooks 最佳实践

### 8.2 命名规范
- 组件使用 PascalCase
- 函数和变量使用 camelCase
- 常量使用 UPPER_SNAKE_CASE
- CSS类名使用 kebab-case

### 8.3 Git提交规范
- 使用 Conventional Commits 规范
- feat: 新功能
- fix: 修复bug
- docs: 文档更新
- style: 代码格式调整
- refactor: 重构
- test: 测试相关
- chore: 构建/工具链相关

## 九、测试策略

### 9.1 单元测试
- 使用 Vitest 进行单元测试
- Store 逻辑测试
- 工具函数测试

### 9.2 集成测试
- 关键业务流程测试
- API接口测试

### 9.3 E2E测试
- 使用 Playwright 进行端到端测试
- 完整购物流程测试

## 十、部署方案

### 10.1 前端部署
- 使用 Vite 构建生产版本
- 部署到静态服务器(Nginx/Vercel/Netlify)
- 配置 CDN 加速

### 10.2 Mock服务部署
- JSON Server 部署到云服务器
- 或使用 Mock Service Worker (MSW)
