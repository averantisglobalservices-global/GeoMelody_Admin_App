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
import React from 'react'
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
import { useLocation, useNavigate } from "react-router-dom";
const { Title, Text } = Typography;

const Appsidebar = ({ darkMode }) => {


// ─── Sidebar menu ────────────────────────────────────────────────────────────
const menuItems = [
  { key: "dashboard", icon: <DashboardOutlined />, label: "Dashboard" },
  {
    key: "users", icon: <UserOutlined />, label: "Users",
    children: [
      { key: "all-users",   label: "All Users" },
      { key: "roles",       label: "Roles & Permissions" },
    ],
  },
  {
    key: "master", icon: <ShoppingOutlined />, label: "Master",
    children: [
      { key: "genre-list",   label: "All Genres" },
      { key: "language-list", label: "All Languages" },
    ],
  },
   {
    key: "subscription", icon: <ShoppingOutlined />, label: "Subscription",
    children: [
      { key: "subscription/plan-type",   label: "Plan Type" },
      { key: "user-subscription-plan",   label: "User Plan" },
      { key: "artist-subscription-plan",   label: "Artist Plan" },
      { key: "free-trial", label: "Free trial control" },
    ],
  },
  { key: "analytics", icon: <BarChartOutlined />,  label: "Analytics" },
  { key: "settings",  icon: <SettingOutlined />,   label: "Settings" },
];


const navigate = useNavigate();
const location = useLocation();


const selectedKey = location.pathname.replace("/", "") || "dashboard";





  return (
     <Menu
          theme={darkMode ? "dark" : "light"}
          mode="inline"
          selectedKeys={[selectedKey]}
          onClick={({ key }) => navigate(key === "dashboard" ? "/" : `/${key}`)}
          defaultOpenKeys={[""]}
          items={menuItems}
          style={{ border: "none", marginTop: 8 }}
        />
  )
}

export default Appsidebar