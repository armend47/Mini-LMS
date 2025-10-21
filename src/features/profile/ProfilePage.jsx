import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Card, 
  Avatar, 
  Typography, 
  Form, 
  Input, 
  Button, 
  Space, 
  Divider, 
  message,
  Row,
  Col 
} from 'antd';
import { UserOutlined, EditOutlined, SaveOutlined, CloseOutlined } from '@ant-design/icons';
import { setAuth } from '../auth/authSlice';

const { Title, Text } = Typography;

function ProfilePage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        name: user.name,
        avatar: user.avatar || '',
      });
    }
  }, [user, form]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    form.resetFields();
    if (user) {
      form.setFieldsValue({
        name: user.name,
        avatar: user.avatar || '',
      });
    }
  };

  const onFinish = async (values) => {
    setLoading(true);
    try {
      // Update user profile in API
      const response = await fetch(`http://localhost:4000/me`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: user.id,
          email: user.email, // Keep existing email
          ...values,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const updatedUser = await response.json();

      // Update Redux state using setAuth and preserve token from localStorage
      const token = localStorage.getItem('token') || 'fake-jwt-token';
      dispatch(setAuth({
        token,
        user: updatedUser,
      }));

      message.success('Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      message.error('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div style={{ padding: 24, textAlign: 'center' }}>
        <Text>No user information available</Text>
      </div>
    );
  }

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto', backgroundColor: 'white', minHeight: '100vh' }}>
      <Title level={2}>Profile</Title>
      
      <Card>
        <Row gutter={24}>
          <Col xs={24} sm={8} style={{ textAlign: 'center' }}>
            <Avatar
              size={120}
              src={user.avatar}
              icon={<UserOutlined />}
              style={{ marginBottom: 16 }}
            />
            <div>
              <Title level={4} style={{ marginBottom: 0 }}>
                {user.name}
              </Title>
              <Text type="secondary">{user.email}</Text>
            </div>
          </Col>
          
          <Col xs={24} sm={16}>
            {!isEditing ? (
              <div>
                <div style={{ marginBottom: 16 }}>
                  <Text strong>Name:</Text>
                  <br />
                  <Text>{user.name}</Text>
                </div>
                
                <div style={{ marginBottom: 16 }}>
                  <Text strong>Email:</Text>
                  <br />
                  <Text>{user.email}</Text>
                </div>
                
                <div style={{ marginBottom: 24 }}>
                  <Text strong>Avatar URL:</Text>
                  <br />
                  <Text type="secondary">
                    {user.avatar || 'No avatar set'}
                  </Text>
                </div>
                
                <Button
                  type="primary"
                  icon={<EditOutlined />}
                  onClick={handleEdit}
                >
                  Edit Profile
                </Button>
              </div>
            ) : (
              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
              >
                <Form.Item
                  name="name"
                  label="Full Name"
                  rules={[
                    { required: true, message: 'Please enter your name!' },
                    { min: 2, message: 'Name must be at least 2 characters!' },
                  ]}
                >
                  <Input placeholder="Enter your full name" />
                </Form.Item>

                <Form.Item
                  label="Email"
                >
                  <Input
                    value={user.email}
                    disabled
                    placeholder="Email cannot be changed"
                  />
                </Form.Item>

                <Form.Item
                  name="avatar"
                  label="Avatar URL"
                  rules={[
                    { type: 'url', message: 'Please enter a valid URL!' },
                  ]}
                >
                  <Input placeholder="Enter avatar image URL (optional)" />
                </Form.Item>

                <Form.Item style={{ marginBottom: 0 }}>
                  <Space>
                    <Button
                      type="primary"
                      htmlType="submit"
                      loading={loading}
                      icon={<SaveOutlined />}
                    >
                      Save Changes
                    </Button>
                    <Button
                      onClick={handleCancel}
                      icon={<CloseOutlined />}
                    >
                      Cancel
                    </Button>
                  </Space>
                </Form.Item>
              </Form>
            )}
          </Col>
        </Row>
      </Card>

      <Divider />
      
      <Card title="Account Information" size="small">
        <Row gutter={16}>
          <Col span={12}>
            <Text strong>User ID:</Text>
            <br />
            <Text type="secondary">{user.id}</Text>
          </Col>
          <Col span={12}>
            <Text strong>Account Status:</Text>
            <br />
            <Text type="success">Active</Text>
          </Col>
        </Row>
      </Card>
    </div>
  );
}

export default ProfilePage;