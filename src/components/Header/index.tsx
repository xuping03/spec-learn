import { Link } from 'react-router-dom';
import { Button, Badge } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import UserMenu from './UserMenu';
import './Header.css';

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
            <Badge count={cartCount} offset={[10, 0]}>
              <ShoppingCartOutlined style={{ fontSize: 24 }} />
            </Badge>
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
