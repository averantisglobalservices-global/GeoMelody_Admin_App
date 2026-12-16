import { useState } from "react";
import { Form, Input, Button, Checkbox, Typography, Divider, message } from "antd";
import {
  UserOutlined,
  LockOutlined,
  EyeTwoTone,
  EyeInvisibleOutlined,
  GithubOutlined,
  GoogleOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { setToken } from "../utils/token";
import logo from '../../assets/image/g-logo.png'
import { loginApi } from "../api/authService";

const { Title, Text, Link } = Typography;

export default function Login() {
  const [loading, setLoading] = useState(false);
   const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

const onFinish = async (values) => {
  setLoading(true);

  try {
    const response = await loginApi(values);

    console.log("Login Response:", response.data);

    // Example: Save authentication token
    const token = response.data?.accessToken;

    if (token) {
      setToken(token);
        login({ name: "Admin", email: values.email, role: "admin" });
        message.success("Welcome back, Admin!");
        navigate(from, { replace: true });
    }

    // Redirect after successful login
    // window.location.href = "/dashboard";

  } catch (error) {
    const errmessage =
      error.response?.data?.message ||
      "Something went wrong. Please try again.";

      message.error(errmessage)

    console.error("Login failed:", message);

  } finally {
    setLoading(false);
  }
};
// setTimeout(() => {
//       setLoading(false);
//       if (values.email === "admin@example.com" && values.password === "admin123") {
//         setToken("fake-jwt-token-for-admin");
//         login({ name: "Admin", email: values.email, role: "admin" });
//         message.success("Welcome back, Admin!");
//         navigate(from, { replace: true });
//       } else {
//         message.error("Invalid credentials. Try admin@example.com / admin123");
//       }
//     }, 1200);

  return (
    <div style={styles.root}>
      {/* Left panel — branding */}
      <div style={styles.left}>
        <div style={styles.leftInner}>
         <img src={logo} />
         
        </div>
      </div>

      {/* Right panel — form */}
      <div style={styles.right}>
        <div style={styles.formCard}>
          {/* Header */}
          <div style={{ marginBottom: 32 }}>
            <Title level={3} style={{ margin: 0, fontFamily: "'DM Sans', sans-serif" }}>
              Sign in
            </Title>
            <Text type="secondary" style={{ fontSize: 14 }}>
              Enter your credentials to access the dashboard
            </Text>
          </div>


       

          {/* Form */}
          <Form
            name="login"
            layout="vertical"
            onFinish={onFinish}
            requiredMark={false}
            initialValues={{ remember: true }}
          >
            <Form.Item
              name="email"
              label={<Text strong style={{ fontSize: 13 }}>Email address</Text>}
              rules={[
                { required: true, message: "Please enter your email" },
                { type: "email", message: "Enter a valid email" },
              ]}
            >
              <Input
                prefix={<UserOutlined style={{ color: "#bfbfbf" }} />}
                placeholder="admin@example.com"
                size="large"
                style={{ borderRadius: 8 }}
              />
            </Form.Item>

            <Form.Item
              name="password"
              label={<Text strong style={{ fontSize: 13 }}>Password</Text>}
              rules={[{ required: true, message: "Please enter your password" }]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: "#bfbfbf" }} />}
                placeholder="••••••••"
                size="large"
                style={{ borderRadius: 8 }}
                iconRender={(visible) =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
              />
            </Form.Item>

            {/* <Form.Item style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox>Remember me</Checkbox>
                </Form.Item>
                <Link href="#" style={{ fontSize: 13 }}>Forgot password?</Link>
              </div>
            </Form.Item> */}

            <Form.Item style={{ marginTop: 24 }}>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={loading}
                block
                style={{
                  height: 46,
                  borderRadius: 8,
                  fontWeight: 600,
                  fontSize: 15,
                  background: "linear-gradient(135deg, #170131, #260032)",
                  border: "none",
                  boxShadow: "0 4px 16px rgba(148, 18, 255, 0.35)",
                }}
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>

         

          {/* Demo hint */}
          <div style={styles.hint}>
            <Text style={{ fontSize: 12, color: "#8c8c8c" }}>
              🔑 Demo: <strong>superadmin@geomelody.local</strong> / <strong>DLBgZ4SpH59uJrR</strong>
            </Text>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  root: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "'DM Sans', sans-serif",
  },
  left: {
    flex: "0 0 45%",
    background: "linear-gradient(145deg, #170132 0%, #270132 60%, #270132 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 48,
    position: "relative",
    overflow: "hidden",
  },
  leftInner: {
    position: "relative",
    zIndex: 2,
    maxWidth: 380,
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 14,
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(8px)",
    border: "1px solid rgba(255,255,255,0.25)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 26,
    fontWeight: 800,
    color: "#fff",
  },
  dots: {
    display: "grid",
    gridTemplateColumns: "repeat(6, 1fr)",
    gap: 12,
    margin: "40px 0",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "#fff",
  },
  statsRow: {
    display: "flex",
    gap: 32,
    marginTop: 8,
  },
  statItem: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
  right: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f5f6fa",
    padding: 24,
  },
  formCard: {
    background: "#fff",
    borderRadius: 16,
    padding: "40px 40px 32px",
    width: "100%",
    maxWidth: 420,
    boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
  },
  hint: {
    marginTop: 20,
    padding: "10px 14px",
    background: "#f9f9f9",
    borderRadius: 8,
    border: "1px dashed #e0e0e0",
    textAlign: "center",
  },
};
