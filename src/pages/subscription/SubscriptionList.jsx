import { Button, Card, Table, Tag, Typography, Empty, Alert, App, Image, Tabs } from "antd";
import { useEffect } from "react";
import { musicLanguageDeleteApi, SubscriptionUserGetApi } from "../../api/authService";
import TableSkeleton from "../../component/loader/TableSkeleton";
import { useApi } from "../../hooks/useApi";
import { useNavigate } from "react-router-dom";
import { DeleteOutlined, EditOutlined, ExclamationCircleFilled } from "@ant-design/icons";


const { Text } = Typography;

export default function SubscriptionList(){




const onChange = key => {
  console.log(key);
};


const navigate = useNavigate();
 const { message, modal } = App.useApp()


  const {
    data,
    loading,
    error,
    execute,
  } = useApi(SubscriptionUserGetApi);

  useEffect(() => {
    execute();
  }, [execute]);

  const list = data?.data || [];

  
  const columns = [
    {
      title: "Plan Type",
      dataIndex: "name",
      key: "name",
      render: (v) => <Text strong>{v}</Text>,
    },
   {
      title: "Plan Name",
      dataIndex: "name",
      key: "name",
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: "Plan Price (Monthly)",
      dataIndex: "code",
      key: "code",
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: "Plan Price (Quarterly)",
      dataIndex: "code",
      key: "code",
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: "Plan Price (Half yearly)",
      dataIndex: "code",
      key: "code",
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: "Plan Price (Yearly)",
      dataIndex: "code",
      key: "code",
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: "Features",
      dataIndex: "code",
      key: "code",
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: "Recomended",
      dataIndex: "status",
      key: "status",
      render: (v) => {
            return v == 1
                ? <Tag color="green">Active</Tag>
                : <Tag color="red">Inactive</Tag>;
            },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v) => {
            return v == 1
                ? <Tag color="green">Active</Tag>
                : <Tag color="red">Inactive</Tag>;
            },
    },
    {
      title: "Actions",
      key: "actions",
      render: (item) => {
        return (
            <>
            <Button color="primary" variant="outlined" style={{marginRight:'5px'}}><EditOutlined /></Button>
            <Button color="danger" variant="outlined" onClick={()=>showDeleteConfirm(item)}><DeleteOutlined /></Button>
            </>
        )
      },
    },
  ];

  const showDeleteConfirm = (item) => {

    modal.confirm({
      title: "Are you sure you want to delete this?",
      icon: <ExclamationCircleFilled />,
      content: "This action cannot be undone.",
      okText: "Yes, delete",
      okType: "danger",
      cancelText: "Cancel",
      
      onOk: async () => {
        try {

          let response = await musicLanguageDeleteApi(item.id)
          message.success(response?.data?.message)
          execute();
        
        } catch (err) {
          message.error("Failed to delete");
        }
      },
    });
  };


    const items = [
  {
    key: '1',
    label: 'USA',
    children: <div>

         {loading ? (
        <TableSkeleton rows={5} columns={4} />
      ) : error ? (
        <Alert
          type="error"
          message="Unable to load data"
          description={error}
          showIcon
        />
      ) : list.length === 0 ? (
        <Empty description="No data found" />
      ) : (
        <Table
          rowKey={(record) => record.id}
          dataSource={list}
          columns={columns}
          pagination={{ pageSize: 6, size: "small" }}
          size="small"
          scroll={{ x: 700 }}
        />
      )}
    </div>,
  },
  {
    key: '2',
    label: 'India',
    children: <div>

         {loading ? (
        <TableSkeleton rows={5} columns={4} />
      ) : error ? (
        <Alert
          type="error"
          message="Unable to load data"
          description={error}
          showIcon
        />
      ) : list.length === 0 ? (
        <Empty description="No data found" />
      ) : (
        <Table
          rowKey={(record) => record.id}
          dataSource={list}
          columns={columns}
          pagination={{ pageSize: 6, size: "small" }}
          size="small"
          scroll={{ x: 700 }}
        />
      )}
    </div>,
  },

];




    return (
 <Card
      title={<Text strong style={{ fontSize: 16 }}>User Subscription List</Text>}
       extra={
            <Button type="primary" className="custom-bttn" onClick={() => navigate("/subscription/user-plan/add")}>
            + Add User Plan
            </Button>
        }
      bordered={false}
      style={{ borderRadius: 12 }}
    >

<Tabs defaultActiveKey="1" items={items} onChange={onChange}  

/>


    </Card>
    )
}