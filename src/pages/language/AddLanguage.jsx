import { Button, Card, Form, Input, Space, Typography, Upload, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { musicLanguageAddApi } from "../../api/authService";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

export default function AddLanguage(){

 const [form] = Form.useForm();
 const [loading, setLoading] = useState(false);
 let navigate = useNavigate()


 const onFinish = async (values) => {
     const file = values.image?.[0]?.originFileObj;

    const formData = new FormData();
    formData.append("name", values.name);
     formData.append("code", values.code);
    if (file) formData.append("image", file);
 setLoading(true);
  

    try{

       const response = await musicLanguageAddApi(formData);

       if(response?.data?.success){
         message.success(response?.data?.message);
         navigate("/language-list")
       } else {
           message.error(response?.data?.message)
       }

    }catch (error) {
    const errmessage =
      error.response?.data?.message ||
      "Something went wrong. Please try again.";

      message.error(errmessage)

  } finally {
    setLoading(false);
  }
;
  };

 



    return (
         <Card
      title={<Text strong style={{ fontSize: 16 }}>Add Language</Text>}
    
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
      <Form.Item name="name" label="Name" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
       <Form.Item name="code" label="Short Name" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
    <Form.Item
        name="image"
        label="Language Image"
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
           <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={loading}
                block
                className="custom-bttn"
               
              >
               Submit
              </Button>
        
        
        </Space>
      </Form.Item>
    </Form>
     
    </Card>
    )
}