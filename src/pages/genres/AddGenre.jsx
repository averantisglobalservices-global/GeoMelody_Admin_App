import { Button, Card, Form, Input, Space, Typography, Upload, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
const { Text } = Typography;
const normFile = (e) => (Array.isArray(e) ? e : e?.fileList);

const beforeUpload = (file) => {
  const isImage = file.type.startsWith("image/");
  if (!isImage) {
    message.error("You can only upload image files!");
    return Upload.LIST_IGNORE; // don't add to the list
  }
  const isLt5M = file.size / 1024 / 1024 < 5;
  if (!isLt5M) {
    message.error("Image must be smaller than 5MB!");
    return Upload.LIST_IGNORE;
  }
  return false; // prevent auto-upload; file is sent on form submit
};

export default function AddGenre(){

 const [form] = Form.useForm();


 const onFinish = (values) => {
     const file = values.image?.[0]?.originFileObj; // the actual File object

    const formData = new FormData();
    formData.append("note", values.note);
    if (file) formData.append("image", file);

    console.log(values.note, file);
  };

  const onReset = () => {
    form.resetFields();
  };

  const onFill = () => {
    form.setFieldsValue({ note: 'Hello world!', gender: 'male' });
  };



    return (
         <Card
      title={<Text strong style={{ fontSize: 16 }}>Add Genre</Text>}
    
      bordered={false}
      style={{ borderRadius: 12 }}
    >

            <Form
      layout="vertical"
      form={form}
      name="control-hooks"
      onFinish={onFinish}
      style={{ maxWidth: 600 }}
    >
      <Form.Item name="note" label="Title" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
    <Form.Item
        name="image"
        label="Genre Image"
        valuePropName="fileList"
        getValueFromEvent={normFile}
         rules={[{ required: true, message: "Please upload an image" }]}
      >
        <Upload
          listType="picture-card"
          maxCount={1}
          accept="image/*"
          beforeUpload={beforeUpload}
        >
          <div>
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>Upload</div>
          </div>
        </Upload>
      </Form.Item>
     
      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        
        </Space>
      </Form.Item>
    </Form>
     
    </Card>
    )
}