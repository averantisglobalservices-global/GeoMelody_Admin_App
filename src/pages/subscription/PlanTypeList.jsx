
import { Button, Card, Table, Tag, Typography, Empty, Alert, App, Image} from "antd";
import { useEffect } from "react";
import { SubscriptionPlanTypeDeleteApi, SubscriptionPlanTypeGetApi, SubscriptionPlanTypeStatusApi } from "../../api/authService";
import TableSkeleton from "../../component/loader/TableSkeleton";
import { useApi } from "../../hooks/useApi";
import { useNavigate } from "react-router-dom";
import { DeleteOutlined, EditOutlined, ExclamationCircleFilled } from "@ant-design/icons";

const { Text } = Typography;

export default function PlanTypeList() {
const navigate = useNavigate();
 const { message, modal } = App.useApp()


  const {
    data,
    loading,
    error,
    execute,
  } = useApi(SubscriptionPlanTypeGetApi);

  useEffect(() => {
    execute();
  }, [execute]);

  const list = data?.data || [];
  const columns = [
    {
      title: "Plan Type",
      dataIndex: "planType",
      key: "planType",
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: "Device Limit",
      dataIndex: "deviceLabel",
      key: "deviceLabel",
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: "Status",
      key: "status",
      render: (item) => {
            return item.status == 1
                ? <Button color="green" variant="outlined" onClick={()=>showStatusChangeConfirm(item, 0)}>Active</Button>
                : <Button color="danger" variant="outlined" onClick={()=>showStatusChangeConfirm(item, 1)}>Inactive</Button>
            },
    },
    {
      title: "Actions",
      key: "actions",
      render: (item) => {
        return (
            <>
            <Button color="primary" variant="outlined" style={{marginRight:'5px'}} onClick={()=>navigate(`/subscription/plan-type/edit/${item.id}`)}><EditOutlined /></Button>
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

          let response = await SubscriptionPlanTypeDeleteApi(item.id)
          message.success(response?.data?.message)
          execute();
        
        } catch (err) {
          message.error("Failed to delete");
        }
      },
    });
  };

  const showStatusChangeConfirm = (item,status) => {

    let payload = {
      id:item.id,
      status:{
          status:status
      }
  
    }

    modal.confirm({
      title: `Are you sure you want to ${status == 0 ? 'Inactive' : 'Active'} this?`,
      icon: <ExclamationCircleFilled />,
      content: "This action cannot be undone.",
      okText: "Yes, change",
      okType: "danger",
      cancelText: "Cancel",
      
      onOk: async () => {
        try {



          let response = await SubscriptionPlanTypeStatusApi(payload)
          message.success(response?.data?.message)
          execute();
        
        } catch (err) {
          message.error("Failed to delete");
        }
      },
    });
  };

  return (
    <Card
      title={<Text strong style={{ fontSize: 16 }}>Plan Type List</Text>}
       extra={
            <Button type="primary" className="custom-bttn" onClick={() => navigate("/subscription/plan-type/add")}>
            + Add Plan Type
            </Button>
        }
      bordered={false}
      style={{ borderRadius: 12 }}
    >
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
    </Card>
  );
}
