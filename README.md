# 在线商城系统

一个基于 React + TypeScript 的在线商城系统,包含用户注册登录、商品展示、购物车、订单管理等功能。

## 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **状态管理**: Zustand (轻量级状态管理)
- **路由**: React Router v6
- **UI组件库**: Ant Design
- **HTTP客户端**: Axios
- **样式方案**: CSS Modules

## 功能特性

### 已实现功能

- ✅ 用户注册(邮箱 + 验证码)
- ✅ 用户登录(邮箱 + 验证码)
- ✅ 路由鉴权保护
- ✅ Token 自动管理
- ✅ 购物车状态管理
- ✅ 响应式导航栏
- ✅ 用户菜单

### 待实现功能

- ⏳ 商品列表展示与筛选
- ⏳ 购物车详细功能
- ⏳ 订单创建与支付
- ⏳ 订单管理
- ⏳ Mock 后端服务

## 项目结构

```
src/
├── components/       # 通用组件
│   ├── AuthRoute/    # 路由鉴权
│   ├── Header/       # 头部导航
│   ├── Footer/       # 底部
│   └── Layout/       # 页面布局
├── pages/            # 页面组件
│   ├── Auth/         # 登录注册
│   ├── Home/         # 首页
│   ├── ProductList/  # 商品列表
│   ├── Cart/         # 购物车
│   ├── Checkout/     # 结算
│   └── Order/        # 订单
├── services/         # API 服务
│   ├── auth.ts       # 认证服务
│   ├── product.ts    # 商品服务
│   ├── order.ts      # 订单服务
│   └── payment.ts    # 支付服务
├── store/            # 状态管理
│   ├── useAuthStore.ts   # 用户状态
│   └── useCartStore.ts   # 购物车状态
├── types/            # TypeScript 类型
├── utils/            # 工具函数
└── router.tsx        # 路由配置
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

项目将在 http://localhost:5173 启动(如果端口被占用会自动使用其他端口)

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 开发说明

### 路径别名

项目配置了路径别名 `@` 指向 `src` 目录,可以使用以下方式导入:

```typescript
import { useAuthStore } from '@/store/useAuthStore';
import { Product } from '@/types/product';
```

### 状态管理

使用 Zustand 进行状态管理,支持持久化:

```typescript
// 用户认证状态
const { user, setAuth, clearAuth } = useAuthStore();

// 购物车状态
const { items, addItem, removeItem } = useCartStore();
```

### 路由鉴权

需要登录才能访问的路由使用 `AuthRoute` 组件包裹:

```typescript
<Route 
  path="/cart" 
  element={
    <AuthRoute>
      <CartPage />
    </AuthRoute>
  } 
/>
```

### API 请求

所有 API 请求通过 `src/utils/request.ts` 统一处理:

- 自动添加 Authorization header
- 自动处理 401 错误(跳转登录页)
- 统一错误提示

## Mock 后端服务

项目预留了 Mock 服务脚本,使用 JSON Server:

```bash
# 安装 json-server (如果还没安装)
npm install -D json-server

# 启动 Mock 服务
npm run mock
```

Mock 服务将在 http://localhost:3000 启动

## 待办事项

查看 `.comate/specs/online-shopping-mall/tasks.md` 了解详细的开发任务列表

## 项目文档

- 技术方案文档: `.comate/specs/online-shopping-mall/doc.md`
- 任务列表: `.comate/specs/online-shopping-mall/tasks.md`  
- 进度总结: `.comate/specs/online-shopping-mall/summary.md`

## 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## License

MIT

