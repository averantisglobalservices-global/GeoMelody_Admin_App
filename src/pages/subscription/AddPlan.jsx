
import { useEffect, useState } from 'react';
import CountrySelect from '../../hooks/CountrySelect'
import { Button, Card, Col, Descriptions, Flex, Form, Input, Radio, Row, Select, Space, Switch, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { musicLanguageAddApi, SubscriptionActivePlanTypeGetApi } from '../../api/authService';
import { CloseOutlined } from '@ant-design/icons';
import { useApi } from '../../hooks/useApi';
const { Text } = Typography;

export default function AddPlan(){
  const [code, setCode] = useState("US");
  const [isrecomended, setIsrecomended] = useState(false)



 const [form] = Form.useForm();
 const [bttnLoading, setBttnLoading] = useState(false);
 let navigate = useNavigate()


const PLANS = [
  { key: "quarterly", title: "Quarterly", months: 3, discounts: [1, 2, 3, 4, 5] },
  { key: "halfYearly", title: "Half yearly", months: 6, discounts: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15] },
  { key: "yearly", title: "Yearly", months: 12, discounts: [16, 17, 18, 19, 20] },
];

const calculate = (monthly, months, discount) => {
  const price = Number(monthly);
  if (!price || discount == null) return null;

  const original = price * months;
  const saved = (original * discount) / 100;
  const total = original - saved;

  return {
    original: original.toFixed(2),
    saved: saved.toFixed(2),
    total: total.toFixed(2),
    perMonth: (total / months).toFixed(2),
  };
};

const buildPlan = (prefix, monthly, months, discount) => {
  const r = calculate(monthly, months, discount);
  return {
    [`${prefix}CurrentPrice`]: Number(r.original),
    [`${prefix}DiscountPrice`]: Number(r.total),
    [`${prefix}UserSavePrice`]: Number(r.saved),
    [`${prefix}PerMonthPrice`]: Number(r.perMonth),
    [`${prefix}Discount`]: discount,
  };
};

const symbol = code === "US" ? "$" : "₹";
const currency = code === "US" ? "USD" : "INR";

const monthly = Form.useWatch("monthly", form);
const watched = {
  quarterly: Form.useWatch("quarterly", form),
  halfYearly: Form.useWatch("halfYearly", form),
  yearly: Form.useWatch("yearly", form),
};


  const {
    data,
    loading,
    error,
    execute,
  } = useApi(SubscriptionActivePlanTypeGetApi);

  useEffect(() => {
    execute();
  }, [execute]);

  const list = data?.data || [];

 const tempArr = list.map((item) => ({
  label: `${item.planType} - ${item.deviceLabel}`,
  value: item.id,
}));



  const onFinish = async (values) => {

    const features = values.items.map((item) => item.title);

const body = {
    countryCode:code,
    planType:values.plantype,
    name: values.name,
    description:values.description,
    price: Number(values.monthly),
    monthlyPrice: Number(values.monthly),
   quarterly: buildPlan("quarterly", values.monthly, 3, values.quarterly),
    halfYearly: buildPlan("halfYearly", values.monthly, 6, values.halfYearly),
    yearly: buildPlan("yearly", values.monthly, 12, values.yearly),
    features:values.items,
    isRecommended:isrecomended,
    currency:currency
  };

    console.log("===", body)

    return
   
 setBttnLoading(true);
  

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
    setBttnLoading(false);
  }
  };

 const handleKeyDown = (e) => {
  const allowedKeys = [
    "Backspace",
    "Delete",
    "ArrowLeft",
    "ArrowRight",
    "Tab",
    "Home",
    "End",
  ];

  // allow shortcuts like Ctrl/Cmd + A, C, V, X
  if (e.ctrlKey || e.metaKey) return;

  // allow a single dot only
  if (e.key === ".") {
    if (e.target.value.includes(".")) e.preventDefault();
    return;
  }

  if (!/[0-9]/.test(e.key) && !allowedKeys.includes(e.key)) {
    e.preventDefault();
  }
};

const RecomendedonChange = (checked) => {
  setIsrecomended(checked)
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
      style={{ maxWidth: 800 }}
    >
       


      <Form.Item  label="Select Country" >       
       <CountrySelect value={code} onChange={(c) => setCode(c.code)} />
      </Form.Item>

      <Form.Item name="plantype" label="Plan Type" rules={[{ required: true }]}>
            <Select
            
            placeholder="Select plan type"
            options={tempArr}
        />
      </Form.Item>


       <Form.Item name="name" label="Plan Name" rules={[{ required: true }]}>
        <Input placeholder="Enter Plan Name" />
      </Form.Item>
       <Form.Item name="description" label="Plan Description" rules={[{ required: true }]}>
        <Input placeholder="Enter plan name" />
      </Form.Item>

      <Form.Item
      name="monthly"
      label={`Monthly Plan Amount ${code === "US" ? "(DOLLAR $)" : "(INR ₹)"}`}
      rules={[
    { required: true, message: "Enter plan amount" },
    { pattern: /^\d+(\.\d{1,2})?$/, message: "Enter a valid amount (max 2 decimals)" },
  ]}
    >
      <Input
        suffix={symbol}
        placeholder="Enter plan amount"
        onKeyDown={handleKeyDown}
      />
    </Form.Item>
       <Row gutter={16}>
      {PLANS.map(({ key, title, months, discounts }) => {
        const result = calculate(monthly, months, watched[key]);

        return (
          <Col xs={24} md={8} key={key}>
            <Form.Item
              name={key}
              label={`${title} Discount`}
              rules={[{ required: true, message: "Select a discount" }]}
            >
              <Select
                placeholder="Select a discount"
                options={discounts.map((d) => ({ value: d, label: `${d}%` }))}
              />
            </Form.Item>

            {result && (
              <div style={{ marginTop: -12, marginBottom: 16 }}>
                <div>
                  <Text delete type="secondary">
                    {symbol}{result.original}
                  </Text>{" "}
                  <Text strong>{symbol}{result.total}</Text>
                </div>
                <Text type="secondary">
                  user save {symbol}{result.saved} · {symbol}{result.perMonth}/month
                </Text>
              </div>
            )}
          </Col>
        );
      })}
    </Row>
      

    <Form.Item label="Features">
  <Form.List
    name="items"
    rules={[
      {
        validator: async (_, items) => {
          if (!items || items.length < 1) {
            return Promise.reject(new Error("Please add at least one feature"));
          }
        },
      },
    ]}
  >
    {(fields, { add, remove }, { errors }) => (
      <div style={{ display: "flex", rowGap: 16, flexDirection: "column" }}>
        {fields.map(({ key, name, ...restField }) => (
          <Card
            size="small"
            title={`Feature ${name + 1}`}
            key={key}
            extra={<CloseOutlined onClick={() => remove(name)} />}
          >
            <Form.Item
              {...restField}
              label="Title"
              name={[name, "title"]}
              rules={[
                { required: true, whitespace: true, message: "Please enter a title" },
                { min: 2, message: "Title must be at least 2 characters" },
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
                loading={bttnLoading}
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