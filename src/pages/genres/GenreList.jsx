
import { Button, Card, Table, Tag, Typography, Empty, Alert } from "antd";
import { useEffect } from "react";
import { musicGenresGetiApi } from "../../api/authService";
import TableSkeleton from "../../component/loader/TableSkeleton";
import { useApi } from "../../hooks/useApi";
import { useNavigate } from "react-router-dom";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

const { Text } = Typography;

export default function GenreList() {
const navigate = useNavigate();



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
      render: () => {
        return (
            <>
            <Button color="primary" variant="outlined" style={{marginRight:'5px'}}><EditOutlined /></Button>
            <Button color="danger" variant="outlined"><DeleteOutlined /></Button>
            </>
        )
      },
    },
  ];

  return (
    <Card
      title={<Text strong style={{ fontSize: 16 }}>Genre List</Text>}
       extra={
            <Button type="primary" onClick={() => navigate("/genres/add")}>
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
