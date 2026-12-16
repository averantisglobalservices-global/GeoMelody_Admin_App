import { useState } from "react";
import {
  Layout,
  Menu,
  theme,
  Avatar,
  Badge,
  Dropdown,
  Typography,
  Card,
  Row,
  Col,
  Statistic,
  Table,
  Tag,
  Button,
  Progress,
  Space,
  Input,
  Switch,
} from "antd";
import {
  DashboardOutlined,
  UserOutlined,
  ShoppingOutlined,
  BarChartOutlined,
  SettingOutlined,
  BellOutlined,
  SearchOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
  ProfileOutlined,
  TeamOutlined,
  DollarOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";
import Dashboard from "./pages/dashboard/Dashboard";
import { Outlet, Route, Routes } from "react-router-dom";
import Appsidebar from "./component/Appsidebar";
import UserList from "./pages/user/UserList";

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;











// ─── User dropdown ────────────────────────────────────────────────────────────
const userMenu = {
  items: [
    { key: "profile",  icon: <ProfileOutlined />, label: "My Profile" },
    { key: "settings", icon: <SettingOutlined />, label: "Settings" },
    { type: "divider" },
    { key: "logout", icon: <LogoutOutlined />, label: "Logout", danger: true },
  ],
};


// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode]   = useState(false);
  const { token } = theme.useToken();

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Sider */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={220}
        style={{
          background: darkMode ? "#141414" : "#fff",
          borderRight: `1px solid ${token.colorBorderSecondary}`,
        }}
      >
        {/* Logo */}
        <div style={{
          height: 64, display: "flex", alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          padding: collapsed ? 0 : "0 24px",
          borderBottom: `1px solid ${token.colorBorderSecondary}`,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg, #160131, #260032)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 800, fontSize: 16, flexShrink: 0,
          }}>G</div>
          {!collapsed && (
            <Text strong style={{ marginLeft: 10, fontSize: 16, whiteSpace: "nowrap" }}>
              GeoMelody
            </Text>
          )}
        </div>

       <Appsidebar darkMode={darkMode} />
      </Sider>

      <Layout>
        {/* Header */}
        <Header style={{
          padding: "0 24px", background: token.colorBgContainer,
          borderBottom: `1px solid ${token.colorBorderSecondary}`,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          position: "sticky", top: 0, zIndex: 10,
        }}>
          <Space>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{ fontSize: 16 }}
            />
           
          </Space>

          <Space size={16}>
            
            <Badge count={4} size="small">
              <Button type="text" icon={<BellOutlined style={{ fontSize: 18 }} />} shape="circle" />
            </Badge>
            <Dropdown menu={userMenu} placement="bottomRight" arrow>
              <Space style={{ cursor: "pointer" }}>
                <Avatar style={{ background: "linear-gradient(135deg, #160131, #260032)" }}>A</Avatar>
                {!collapsed && <Text strong style={{ fontSize: 13 }}>Admin</Text>}
              </Space>
            </Dropdown>
          </Space>
        </Header>

        {/* Content */}
        <Content style={{
          margin: 24,
          padding: 24,
          background: token.colorBgLayout,
          borderRadius: 12,
          minHeight: "calc(100vh - 112px)",
        }}>
         <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
