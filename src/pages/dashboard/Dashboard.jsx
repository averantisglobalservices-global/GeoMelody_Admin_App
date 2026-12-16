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
  ClockCircleOutlined,
} from "@ant-design/icons";


import PlaysOverTimeChart from "./PlaysOverTimeChart"
import { playsOverTime, userGrowth, genreDistribution, topCharts, revenueTrend, tracksTable } from "../../fakeData";
import UserGrowthChart from "./UserGrowthChart";
import TopCharts from "./TopCharts";
import GenreDistribution from "./GenreDistribution";
import RevenueTrendChart from "./RevenueTrendChart";


const { Title, Text } = Typography;

export default function Dashboard() {


const stats = [
  { title: "Total Revenue",  value: 128450, prefix: "$", icon: <DollarOutlined />,      color: "#1677ff", change: 12.5,  up: true , sub:true },
  { title: "Total streams",  value: 120, prefix: "", icon: <ClockCircleOutlined />,      color: "#1677ff", change: 12.5,  up: true , sub:false },
  { title: "Last Month Revenue",  value: 6720,   prefix: "",  icon: <DollarOutlined />,     color: "#fa8c16", change: 5.7,   up: true , sub:true },
  { title: "Total Artists",   value: 3284,   prefix: "",  icon: <TeamOutlined />, color: "#52c41a", change: 8.2,   up: true, sub:true  },
  { title: "Total Users",   value: 9812,   prefix: "",  icon: <TeamOutlined />,         color: "#722ed1", change: -2.1,  up: false, sub:true },
  { title: "Last Month Artists",   value: 10,   prefix: "",  icon: <TeamOutlined />, color: "#52c41a", change:0,   up: true, sub:false  },
  { title: "Last Month Users",   value: 20,   prefix: "",  icon: <TeamOutlined />,         color: "#722ed1", change: 0,  up: false, sub:false },
  
];

const recentOrders = [
  { key: "1", id: "1", customer: "Alice Johnson", expertise: "Pop",  status: "Completed", date: "2026-04-25" },
  { key: "2", id: "2", customer: "Bob Smith",     expertise: "Melody",     status: "Processing", date: "2026-04-26" },
  { key: "3", id: "3", customer: "Carol White",   expertise: "Classical",     status: "Shipped",    date: "2026-04-26" },
  { key: "4", id: "4", customer: "David Lee",     expertise: "Jazz",   status: "Pending",    date: "2026-04-27" },
  { key: "5", id: "5", customer: "Eva Green",     expertise: "Hip-Hop", status: "Cancelled",  date: "2026-04-27" },
];

const columns = [
  { title: "Sl",  dataIndex: "id",  key: "id", render: (v) => <Text strong>{v}</Text> },
  { title: "Name",  dataIndex: "customer",  key: "customer" },
  { title: "Expertise",   dataIndex: "expertise",   key: "expertise" },
  {
    title: "Status", dataIndex: "status", key: "status",
    render: (s) => <Tag color={statusColor[s]}>{s}</Tag>,
  },
  { title: "Joining Date", dataIndex: "date", key: "date" },
  {
    title: "Action", key: "action",
    render: () => (
      <Space>
        <Button size="small" type="link">View</Button>
      </Space>
    ),
  },
];

const Trackcolumns = [
  { title: "id",  dataIndex: "id",  key: "id", render: (v) => <Text strong>{v}</Text> },
  { title: "Title",  dataIndex: "title",  key: "title" },
  { title: "Artist",   dataIndex: "artist",   key: "artist" },
  { title: "Album", dataIndex: "album", key: "album" },
  { title: "Upload Date", dataIndex: "uploadedAt", key: "uploadedAt" },
   { title: "Plays", dataIndex: "plays", key: "plays" },
  {
    title: "Status", dataIndex: "status", key: "status",
    render: (s) => <Tag color={statusColor[s]}>{s}</Tag>,
  },

];

const topProducts = [

  { name: "Alice Johnson",    sales: 74, pct: 74 },
  { name: "Bob Smith",      sales: 61, pct: 61 },
  { name: "Arijit Singh",    sales: 48, pct: 48 },
  { name: "Eva Green",  sales: 35, pct: 35 },
];


const statusColor = { Completed: "success", Processing: "processing", Shipped: "blue", Pending: "warning", Cancelled: "error" };



  return (
      <Space direction="vertical" size="large" style={{ width: "100%" }}>
      {/* Stats */}
      <Row gutter={[16, 16]}>
        {stats.map((s) => (
          <Col xs={24} sm={12} lg={6} key={s.title}>
            <Card bordered={false} style={{ borderRadius: 12, height:'130px' }}>
              <Row justify="space-between" align="middle">
                <Col>
                  <Text type="secondary" style={{ fontSize: 13 }}>{s.title}</Text>
                  <Statistic
                    value={s.value}
                    prefix={s.prefix}
                    valueStyle={{ fontWeight: 700, fontSize: 26 }}
                  />
                  {s.sub &&
                  <Space size={4}>
                    {s.up ? <ArrowUpOutlined style={{ color: "#52c41a" }} /> : <ArrowDownOutlined style={{ color: "#ff4d4f" }} />}
                    <Text style={{ color: s.up ? "#52c41a" : "#ff4d4f", fontSize: 13 }}>
                      {Math.abs(s.change)}% vs last month
                    </Text>
                  </Space>
                  }
                </Col>
                <Col>
                  <div style={{
                    width: 52, height: 52, borderRadius: "50%",
                    background: `${s.color}18`, display: "flex",
                    alignItems: "center", justifyContent: "center",
                    fontSize: 22, color: s.color,
                  }}>
                    {s.icon}
                  </div>
                </Col>
              </Row>
            </Card>
          </Col>
        ))}
      </Row>

        <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card
            title={<Text strong style={{ fontSize: 16 }}>Total Stream</Text>}
          
            bordered={false}
            style={{ borderRadius: 12 }}
          >

             <PlaysOverTimeChart data={playsOverTime} />
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card
            title={<Text strong style={{ fontSize: 16 }}>Signup Growth</Text>}
            bordered={false}
            style={{ borderRadius: 12, height: "100%" }}
          >
          <UserGrowthChart data={userGrowth} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card
            title={<Text strong style={{ fontSize: 16 }}>Total Trending</Text>}
          
            bordered={false}
            style={{ borderRadius: 12 }}
          >

             <TopCharts data={topCharts} />
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card
            title={<Text strong style={{ fontSize: 16 }}>Genre Distribution</Text>}
            bordered={false}
            style={{ borderRadius: 12, height: "100%" }}
          >
          <GenreDistribution data={genreDistribution} />
          </Card>
        </Col>
      </Row>

        <Row gutter={[16, 16]}>
        <Col xs={24} lg={24}>
          <Card
            title={<Text strong style={{ fontSize: 16 }}>Revenue</Text>}
          
            bordered={false}
            style={{ borderRadius: 12 }}
          >

             <RevenueTrendChart data={revenueTrend} />
          </Card>
        </Col>
      </Row>

      {/* Orders table + Top Products */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card
            title={<Text strong style={{ fontSize: 16 }}>Recent Artist</Text>}
            extra={<Button type="link">View All</Button>}
            bordered={false}
            style={{ borderRadius: 12 }}
          >
            <Table
              dataSource={recentOrders}
              columns={columns}
              pagination={{ pageSize: 5, size: "small" }}
              size="small"
              scroll={{ x: 700 }}
            />
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card
            title={<Text strong style={{ fontSize: 16 }}>Track</Text>}
            
            bordered={false}
            style={{ borderRadius: 12 }}
          >
            <Table
              dataSource={tracksTable}
              columns={Trackcolumns}
              pagination={{ pageSize: 5, size: "small" }}
              size="small"
              scroll={{ x: 700 }}
            />
          </Card>
        </Col>
      </Row>


     
    </Space>
  );
}
