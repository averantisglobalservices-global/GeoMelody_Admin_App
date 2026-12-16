import { Button, Card, Table, Tag, Typography } from "antd";
const { Title, Text } = Typography;

export default function UserList() {

    const userData = [
        { key: "1", name: "Alice Johnson", email: "alice.johnson@example.com" },
        { key: "2", name: "Bob Smith", email: "bob.smith@example.com" },
        { key: "3", name: "Charlie Brown", email: "charlie.brown@example.com" },
        { key: "4", name: "David Wilson", email: "david.wilson@example.com" },
        { key: "5", name: "Eve Davis", email: "eve.davis@example.com" },
    ];

    const columns = [
        { title: "Name", dataIndex: "name", key: "name", render: (v) => <Text strong>{v}</Text> },
        { title: "Email", dataIndex: "email", key: "email" },
        { title: "Role", dataIndex: "role", key: "role", render: () => <Tag color="blue">User</Tag> },
        { title: "Status", dataIndex: "status", key: "status", render: () => <Tag color="green">Active</Tag> },
        { title: "Actions", key: "actions", render: () => <Button type="link">Edit</Button> },
    ];

  return (
     <Card
            title={<Text strong style={{ fontSize: 16 }}>User List</Text>}
          
            bordered={false}
            style={{ borderRadius: 12 }}
          >
            <Table
              dataSource={userData}
              columns={columns}
              pagination={{ pageSize: 5, size: "small" }}
              size="small"
              scroll={{ x: 700 }}
            />
          </Card>
  );
}