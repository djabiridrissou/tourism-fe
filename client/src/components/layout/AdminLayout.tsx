import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { 
  MenuFoldOutlined, 
  MenuUnfoldOutlined, 
  DashboardOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  SettingOutlined,
  BellOutlined,
  LogoutOutlined,
  GlobalOutlined,
  CarryOutOutlined,
  ExpandOutlined,
  CarOutlined,
  DollarOutlined,
  HomeOutlined

} from '@ant-design/icons';
import { 
  Layout, 
  Menu, 
  Button, 
  theme, 
  Avatar, 
  Dropdown, 
  Badge,
  Breadcrumb
} from 'antd';

const { Header, Sider, Content } = Layout;

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  
  const { token: { colorBgContainer, borderRadiusLG } } = theme.useToken();
  const email = localStorage.getItem('email');
  if (!email || email === 'undefined') {
    navigate('/login');
  }
  
  // Menu items pour la sidebar
  const sidebarItems = [
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: 'Tableau de bord',
      onClick: () => navigate('/admin/dashboard')
    },
    {
      key: 'destinations',
      icon: <CarryOutOutlined />,
      label: 'Destinations',
      onClick: () => navigate('/admin/destinations')
    },
    {
      key: 'clients',
      icon: <UserOutlined />,
      label: 'Clients',
      onClick: () => navigate('/admin/clients')
    },
    {
      key: 'finances',
      icon: <DollarOutlined />,
      label: 'Finances',
      onClick: () => navigate('/admin/finances')
    },
    {
      key: 'hostings',
      icon: <HomeOutlined />,
      label: 'Hébergements',
      onClick: () => navigate('/admin/hostings')
    },
    {
      key: 'transports',
      icon: <CarOutlined />,
      label: 'Transports',
      onClick: () => navigate('/admin/transports')
    }
  ];
  
  // Menu items pour le dropdown du profil
  const profileMenuItems = [
    {
      key: '1',
      label: 'Mon profil',
      icon: <UserOutlined />,
      onClick: () => navigate('/admin/profile')
    },
    {
      key: '2',
      label: 'Paramètres',
      icon: <SettingOutlined />,
      onClick: () => navigate('/admin/settings')
    },
    {
      type: 'divider' 
    },
    {
      key: '3',
      label: 'Déconnexion',
      icon: <LogoutOutlined />,
      danger: true,
      onClick: () => {
        // Logique de déconnexion à implémenter
        navigate('/login');
      }
    },
  ];
  
  // Menu items pour les notifications
  const notificationItems = [
    {
      key: '1',
      label: 'Nouvelle réservation #12345',
      onClick: () => navigate('/admin/bookings/12345')
    },
    {
      key: '2',
      label: 'Demande de support de Jean D.',
      onClick: () => navigate('/admin/support/54321')
    },
    {
      key: '3',
      label: 'Voir toutes les notifications',
      onClick: () => navigate('/admin/notifications')
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* Sidebar */}
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed}
        theme="light"
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          boxShadow: '2px 0 8px 0 rgba(29,35,41,.05)'
        }}
      >
        <div className="flex justify-center items-center h-16 border-b border-gray-200">
          <h1 onClick={() => navigate('/')} className={`cursor-pointer text-xl font-bold text-orange-700 ${collapsed ? 'px-2' : 'px-6'}`}>
            {collapsed ? 'MW' : <img src="/images/logo.png" alt="Logo" />}
          </h1>
        </div>
        <Menu
          theme="light"
          mode="inline"
          defaultSelectedKeys={['dashboard']}
          items={sidebarItems}
        />
      </Sider>
      
      {/* Content area */}
      <Layout style={{ marginLeft: collapsed ? 80 : 200, transition: 'all 0.2s' }}>
        {/* Header/Navbar */}
        <Header 
          style={{ 
            padding: 0, 
            background: colorBgContainer,
            boxShadow: '0 1px 4px rgba(0,21,41,.08)',
            position: 'sticky',
            top: 0,
            zIndex: 1,
            width: '100%',
          }}
        >
          <div className="flex justify-between items-center px-6 h-full">
            <div className="flex items-center">
              <Button
                type="text"
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={() => setCollapsed(!collapsed)}
                className="text-lg"
              />
              <Breadcrumb 
                className="ml-6"
                items={[
                 
                ]}
              />
            </div>

            <Button 
              type="primary" 
              icon={<UserOutlined />}
              onClick={() => navigate('/login')}
              className="bg-orange-500 hover:bg-orange-600 border-orange-500"
            >
              Se connecter
            </Button>
            
            <div className="flex items-center space-x-4">
              {/* Notifications */}
             {/*  <Dropdown
                menu={{ items: notificationItems }}
                placement="bottomRight"
                arrow
              >
                <Badge count={3} size="small">
                  <Button 
                    type="text" 
                    shape="circle" 
                    icon={<BellOutlined style={{ fontSize: '18px' }} />} 
                  />
                </Badge>
              </Dropdown> */}
              
              {/* User profile */}
              <Dropdown 
                menu={{ items: profileMenuItems }}
                placement="bottomRight"
                arrow
              >
                <div className="flex items-center cursor-pointer">
                  <Avatar icon={<UserOutlined />} className="bg-orange-500" />
                  <span className="ml-2 hidden sm:inline">{email || 'Utilisateur'}</span>
                </div>
              </Dropdown>
            </div>
          </div>
        </Header>
        
        {/* Main content */}
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          {/* C'est ici que les routes enfants seront rendues */}
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;