import { PlusOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input,  Space,Select,  Typography } from "antd";
const { Text } = Typography;


export default function FreeTrialControl(){

 const [form] = Form.useForm();

const handleChange = (value) => {
  console.log(`selected ${value}`);
};


    return (
           <Card
      title={<Text strong style={{ fontSize: 16 }}>Free Trial Control</Text>}
    
      bordered={false}
      style={{ borderRadius: 12 }}
    >

            <Form
      layout="vertical"
      form={form}
      name="control-hooks"
      //onFinish={onFinish}
      style={{ maxWidth: 600 }}
    >
      
      <Form.Item name="name" label="For India" rules={[{ required: false }]}>
          <Select
      defaultValue="30"
      style={{ width:300 }}
      onChange={handleChange}
      options={[
        { value: '0', label: 'No Free Trial' },
        { value: '30', label: '1 Month' },
         { value:'60', label: '2 Month' },
          { value:'90', label: '3 Month' },
          { value:'120', label: '4 Month' },
           { value:'150', label: '5 Month' },
            { value:'180', label: '6 Month' },
      ]}
    />
      </Form.Item>
      <Form.Item>
        <Space>
           <Button
                type="primary"
                htmlType="submit"
                size="large"
                //loading={loading}
                block
                className="custom-bttn"
               
              >
               Update
              </Button>       
        
        </Space>
      </Form.Item>
    </Form>

     <Form
      layout="vertical"
      form={form}
      name="control-hooks"
      //onFinish={onFinish}
      style={{ maxWidth: 600 }}
    >
      
      <Form.Item name="name" label="For USA" rules={[{ required: false }]}>
          <Select
      defaultValue="30"
      style={{ width:300 }}
      onChange={handleChange}
      options={[
         { value: '0', label: 'No Free Trial' },
        { value: '30', label: '1 Month' },
         { value:'60', label: '2 Month' },
          { value:'90', label: '3 Month' },
      ]}
    />
      </Form.Item>
      <Form.Item>
        <Space>
           <Button
                type="primary"
                htmlType="submit"
                size="large"
                //loading={loading}
                block
                className="custom-bttn"
               
              >
               Update
              </Button>       
        
        </Space>
      </Form.Item>
    </Form>
     
    </Card>
    )
}