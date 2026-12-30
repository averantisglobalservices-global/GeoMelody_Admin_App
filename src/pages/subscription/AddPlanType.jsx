import { App, Button, Card, Form, Input, Select, Space, Typography, Upload, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import {  SubscriptionPlanTypeAddApi, SubscriptionPlanTypeDetailsApi, SubscriptionPlanTypeUpdateApi } from "../../api/authService";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
const { Text } = Typography;


export default function AddPlanType(){

 const [form] = Form.useForm();
 const [loading, setLoading] = useState(false);
 let navigate = useNavigate()
  const { id } = useParams();
 const { message } = App.useApp();
 const isEdit = !!id;


 useEffect(() => {
    if (!isEdit) return;
 
  getDetails()

  }, [id]);

  async function getDetails(){
     try{

       const response = await SubscriptionPlanTypeDetailsApi(id);

       if(response?.data?.success){
        form.setFieldsValue({
        name: response?.data?.data?.planType,
        device: response?.data?.data?.deviceLimit,
      });

     
       } else {
          form.resetFields();
       }

    }catch (error) {
    const errmessage =
      error.response?.data?.message ||
      "Something went wrong. Please try again.";

      message.error(errmessage)

  } finally {
    setLoading(false);
  }
  }

 const onFinish = async (values) => {

 setLoading(true);

 const body = {
    planType: values.name,
    deviceLimit: values.device,
  };


  

    try{

      const response = isEdit
      ? await SubscriptionPlanTypeUpdateApi({ id, payload: body })
      : await SubscriptionPlanTypeAddApi(body);

       if(response?.data?.success){
         message.success(response?.data?.message);
         navigate("/subscription/plan-type")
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
  };

 



    return (
         <Card
      title={<Text strong style={{ fontSize: 16 }}>{isEdit ? 'Edit plan type' : 'Add plan type'}</Text>}
    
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
    
      <Form.Item name="device" label="Allow Maximum Device" rules={[{ required: true }]}>
            <Select
            
            placeholder="Select a device"
            options={[
            { value:1, label: '1 Device' },
            { value: 2, label: '2 Device' },
            { value: 3, label: '3 Device' },
            { value: 4, label: '4 Device' },
            { value: 5, label: '5 Device' },
            ]}
        />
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