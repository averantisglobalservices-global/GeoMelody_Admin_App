
import { Button, Card, Table, Tag, Typography, Empty, Alert, App} from "antd";
import { useEffect } from "react";
import { musicGenresGetiApi } from "../../api/authService";
import TableSkeleton from "../../component/loader/TableSkeleton";
import { useApi } from "../../hooks/useApi";
import { useNavigate } from "react-router-dom";
import { DeleteOutlined, EditOutlined, ExclamationCircleFilled } from "@ant-design/icons";

const { Text } = Typography;

export default function GenreList() {
const navigate = useNavigate();
 const { message, modal } = App.useApp()


  const {
    data,
    loading,
    error,
    execute,
  } = useApi(musicGenresGetiApi);

  useEffect(() => {
    execute();
  }, [execute]);

  const list = data?.data || [];

  console.log('======', list)

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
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

    console.log('-', item)



    modal.confirm({
      title: "Are you sure you want to delete this?",
      icon: <ExclamationCircleFilled />,
      content: "This action cannot be undone.",
      okText: "Yes, delete",
      okType: "danger",
      cancelText: "Cancel",
      // Returning a promise shows a loading spinner on the OK button
      onOk: async () => {
        try {
          // await fetch(`/api/notes/${id}`, { method: "DELETE" });
          message.success("Deleted successfully");
        
        } catch (err) {
          message.error("Failed to delete");
        }
      },
    });
  };

  return (
    <Card
      title={<Text strong style={{ fontSize: 16 }}>Genre List</Text>}
       extra={
            <Button type="primary" onClick={() => navigate("/genre/add")}>
            + Add Genre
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
          pagination={{ pageSize: 20, size: "small" }}
          size="small"
          scroll={{ x: 700 }}
        />
      )}
    </Card>
  );
}
