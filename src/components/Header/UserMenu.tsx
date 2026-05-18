import { useNavigate } from 'react-router-dom';
import { Dropdown, Avatar, message } from 'antd';
import { UserOutlined, LogoutOutlined, ShoppingOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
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

  const menuItems: MenuProps['items'] = [
    {
      key: 'orders',
      icon: <ShoppingOutlined />,
      label: '我的订单',
      onClick: () => navigate('/orders'),
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: handleLogout,
    },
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
