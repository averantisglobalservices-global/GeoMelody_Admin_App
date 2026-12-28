
import { useState } from 'react';
import CountrySelect from '../../hooks/CountrySelect'
import { Button, Card, Flex, Form, Input, Radio, Select, Space, Switch, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { musicLanguageAddApi } from '../../api/authService';
import { CloseOutlined } from '@ant-design/icons';
const { Text } = Typography;

export default function AddPlan(){
  const [code, setCode] = useState("US");
  const [planInterval, setPlanInterval] = useState("MONTHLY")
  const [planType, setPlanType] = useState("paid")

const [featureList, seFeatureList] = useState([
    {
        id:1,
        text:''
    }
])


 const [form] = Form.useForm();
 const [loading, setLoading] = useState(false);
 let navigate = useNavigate()

  const onFinish = async (values) => {


    console.log("===", values)

    return
   
 setLoading(true);
  

    try{

       const response = await musicLanguageAddApi();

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
  };

    const handleKeyDown = (e) => {
  if (
    !/[0-9]/.test(e.key) &&
    e.key !== "Backspace" &&
    e.key !== "Delete" &&
    e.key !== "ArrowLeft" &&
    e.key !== "ArrowRight" &&
    e.key !== "Tab"
  ) {
    e.preventDefault();
  }
};

const RecomendedonChange = (checked) => {
  console.log(`switch to ${checked}`);
};

    return (
           <Card
      title={<Text strong style={{ fontSize: 16 }}>Add Plan</Text>}
    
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
       <Form.Item label="Plan Type">
         <Radio.Group value={planType} >
            <Radio value={'paid'} onChange={()=>setPlanType('paid')}>Paid Plan</Radio>
            <Radio value={'free'} onChange={()=>setPlanType('free')}>Free Trial</Radio>
        </Radio.Group>
        </Form.Item> 


      <Form.Item  label="Select Country" >       
       <CountrySelect value={code} onChange={(c) => setCode(c.code)} />
      </Form.Item>
       <Form.Item name="plan" label="Plan Name" rules={[{ required: true }]}>
        <Input placeholder="Enter Plan Name" />
      </Form.Item>
       <Form.Item name="description" label="Plan Description" rules={[{ required: true }]}>
        <Input placeholder="Enter plan name" />
      </Form.Item>

       <Form.Item label="Plan Interval">
         <Radio.Group value={planInterval} >
            <Radio value={'MONTHLY'} onChange={()=>setPlanInterval('MONTHLY')}>Monthly</Radio>
            <Radio value={'YEARLY'} onChange={()=>setPlanInterval('YEARLY')} disabled>Yearly</Radio>
        </Radio.Group>
        </Form.Item>
        
          <Form.Item name="amount" label={`Plan Amount ${code == 'US' ? '(DOLAR $)' : '(INR ₹)'}`} rules={[{ required: true }]}>
        <Input suffix={code == 'US' ? '$' :  '₹'} placeholder={`${code == 'US' ? 'Enter plan amount' : 'Enter plan amount' }`}
           onKeyDown={handleKeyDown}
        />
      </Form.Item>
      <Form.Item name="device" label="Allow Maximum Device" rules={[{ required: true }]}>
            <Select
            
            placeholder="Select a device"
            options={[
            { value: '1', label: '1 Device' },
            { value: '2', label: '2 Device' },
            { value: '3', label: '3 Device' },
            { value: '4', label: '4 Device' },
            { value: '5', label: '5 Device' },
            ]}
        />
      </Form.Item>

       <Form.Item  label="Features">

          <Form.List name="items" rules={[
    {
      validator: async (_, items) => {
        if (!items || items.length < 1) {
          throw new Error("Please add at least one item");
        }
      },
    },
  ]}>
       {(fields, { add, remove }, { errors }) => (
    <div style={{ display: "flex", rowGap: 16, flexDirection: "column" }}>
      {fields.map((field) => (
        <Card
          size="small"
          title={`Feature ${field.name + 1}`}
          key={field.key}
          extra={<CloseOutlined onClick={() => remove(field.title)} />}
        >
          <Form.Item
            label="Title"
            name={[field.title, "title"]}
            rules={[
              { required: true, whitespace: true, message: "Please enter a title" },
              { min: 2, message: "Name must be at least 2 characters" },
            ]}
          >
            <Input />
          </Form.Item>
        </Card>
      ))}

            <Button type="dashed" onClick={() => add()} block>
              + Add Feature
            </Button>
             <Form.ErrorList errors={errors} />
          </div>
        )}
      </Form.List>
        
      </Form.Item>


        <Form.Item  >  
            <Flex  align="flex-center" justify="flex-start" style={{gap:10}}>     
           <Switch   onChange={RecomendedonChange} />
           <Text style={{ fontSize: 14 }}>Recomended</Text>
        </Flex>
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