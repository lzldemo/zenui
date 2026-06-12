import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Form, type FormInstance } from './index';
import { Input } from '../Input/index';
import { Button } from '../Button/index';

const meta: Meta<typeof Form> = {
  title: 'Components/Form',
  component: Form,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof Form>;

export const Basic: Story = {
  render: () => {
    const onFinish = (values: { username: string; password: string }) => {
      console.log('Form values:', values);
    };

    const onFinishFailed = (errors: Record<string, string | undefined>) => {
      console.log('Form errors:', errors);
    };

    return (
      <Form onFinish={onFinish} onFinishFailed={onFinishFailed}>
        <Form.Item
          name="username"
          label="Username"
          rules={[{ required: true, message: 'Please enter username' }]}
        >
          <Input placeholder="Enter username" />
        </Form.Item>
        <Form.Item
          name="password"
          label="Password"
          rules={[
            { required: true, message: 'Please enter password' },
            { min: 6, message: 'Password must be at least 6 characters' },
          ]}
        >
          <Input type="password" placeholder="Enter password" />
        </Form.Item>
        <Button type="submit">Submit</Button>
      </Form>
    );
  },
};

export const WithInitialValues: Story = {
  render: () => {
    const onFinish = (values: { email: string; remember: boolean }) => {
      console.log('Form values:', values);
    };

    return (
      <Form initialValues={{ email: 'test@example.com', remember: true }} onFinish={onFinish}>
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Please enter email' },
            { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email format' },
          ]}
        >
          <Input type="email" placeholder="Enter email" />
        </Form.Item>
        <Form.Item name="remember" label="Remember me">
          <input type="checkbox" />
        </Form.Item>
        <Button type="submit">Submit</Button>
      </Form>
    );
  },
};

export const CustomValidator: Story = {
  render: () => {
    const onFinish = (values: { password: string; confirmPassword: string }) => {
      console.log('Form values:', values);
    };

    return (
      <Form onFinish={onFinish}>
        <Form.Item
          name="password"
          label="Password"
          rules={[
            { required: true, message: 'Please enter password' },
            { min: 6, message: 'Password must be at least 6 characters' },
          ]}
        >
          <Input type="password" placeholder="Enter password" />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          label="Confirm Password"
          rules={[
            { required: true, message: 'Please confirm password' },
            {
              validator: (value, formValues) => {
                if (value !== formValues.password) {
                  return 'Passwords do not match';
                }
                return true;
              },
            },
          ]}
        >
          <Input type="password" placeholder="Confirm password" />
        </Form.Item>
        <Button type="submit">Submit</Button>
      </Form>
    );
  },
};

export const HorizontalLayout: Story = {
  render: () => {
    const onFinish = (values: { firstName: string; lastName: string }) => {
      console.log('Form values:', values);
    };

    return (
      <Form layout="horizontal" onFinish={onFinish}>
        <Form.Item name="firstName" label="First Name" rules={[{ required: true }]}>
          <Input placeholder="Enter first name" />
        </Form.Item>
        <Form.Item name="lastName" label="Last Name" rules={[{ required: true }]}>
          <Input placeholder="Enter last name" />
        </Form.Item>
        <Button type="submit">Submit</Button>
      </Form>
    );
  },
};

export const InlineLayout: Story = {
  render: () => {
    const onFinish = (values: { search: string }) => {
      console.log('Search:', values);
    };

    return (
      <Form layout="inline" onFinish={onFinish}>
        <Form.Item name="search" label="Search" rules={[{ required: true }]}>
          <Input placeholder="Search..." />
        </Form.Item>
        <Button type="submit">Search</Button>
      </Form>
    );
  },
};

export const WithRef: Story = {
  render: () => {
    const formRef = React.useRef<FormInstance<{ name: string }>>(null);

    const handleReset = () => {
      formRef.current?.resetFields();
    };

    const handleGetValues = () => {
      const values = formRef.current?.getFieldsValue();
      console.log('Current values:', values);
    };

    return (
      <>
        <Form ref={formRef} initialValues={{ name: 'Initial value' }}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input placeholder="Enter name" />
          </Form.Item>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button type="submit">Submit</Button>
            <Button variant="outline" onClick={handleReset}>
              Reset
            </Button>
            <Button variant="outline" onClick={handleGetValues}>
              Get Values
            </Button>
          </div>
        </Form>
      </>
    );
  },
};

// ========== 国际化演示 ==========
export const I18nDemo: Story = {
  name: '🌍 国际化',
  render: () => {
    const onFinish = (values: { name: string; email: string }) => {
      console.log('Form values:', values);
    };

    return (
      <div style={{ maxWidth: 400 }}>
        <Form
          initialValues={{ name: '', email: '' }}
          onFinish={onFinish}
        >
          <Form.Item
            name="name"
            label="姓名"
            rules={[{ required: true, message: '此项为必填' }]}
          >
            <Input placeholder="请输入姓名" />
          </Form.Item>

          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '此项为必填' },
              { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '请输入有效的邮箱' },
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>

          <Form.Item name="submit">
            <div style={{ display: 'flex', gap: 12 }}>
              <Button type="submit">提交</Button>
              <Button type="button" variant="outline">重置</Button>
            </div>
          </Form.Item>
        </Form>
        <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)', marginTop: 16 }}>
          💡 提示：不填任何内容直接点提交，观察错误提示的中英文变化。
        </p>
      </div>
    );
  },
};

// ========== RTL 布局演示 ==========
export const RTLDemo: Story = {
  name: '🔤 RTL 布局',
  render: () => {
    const onFinish = (values: { name: string; email: string }) => {
      console.log('Form values:', values);
    };

    return (
      <div style={{ maxWidth: 500 }}>
        <Form
          layout="horizontal"
          initialValues={{ name: '', email: '' }}
          onFinish={onFinish}
        >
          <Form.Item
            name="name"
            label="姓名"
            rules={[{ required: true }]}
          >
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item
            name="email"
            label="邮箱"
            rules={[{ required: true }]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>
        </Form>
        <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)', marginTop: 16 }}>
          💡 提示：horizontal 布局下，切换 RTL 后 label 与输入框对齐方式自动翻转（text-align: end）。
        </p>
      </div>
    );
  },
};
