import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Form, type FormInstance } from './index';
import { Input } from '../Input/index';
import { Button } from '../Button/index';
import { useLocale } from '../../LocaleProvider';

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

export const Default: Story = {
  render: () => (
    <Form
      initialValues={{ name: '', email: '' }}
      onFinish={(values) => console.log('Submitted:', values)}
    >
      <Form.Item
        name="name"
        label="Name"
        rules={[{ required: true }]}
      >
        <Input placeholder="Enter your name" />
      </Form.Item>
      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true },
          { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
        ]}
      >
        <Input placeholder="Enter your email" />
      </Form.Item>
      <Form.Item name="submit">
        <Button type="submit">Submit</Button>
      </Form.Item>
    </Form>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <div style={{ maxWidth: 500 }}>
      <Form
        layout="horizontal"
        initialValues={{ name: '', email: '' }}
        onFinish={(values) => console.log('Submitted:', values)}
      >
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true }]}
        >
          <Input placeholder="Enter your name" />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true }]}
        >
          <Input placeholder="Enter your email" />
        </Form.Item>
      </Form>
    </div>
  ),
};

// ========== 国际化演示 ==========
const I18nDemoInner: React.FC = () => {
  const { locale } = useLocale();
  return (
    <div style={{ maxWidth: 400 }}>
      <Form
        initialValues={{ name: '', email: '' }}
        onFinish={(values) => console.log('Submitted:', values)}
      >
        <Form.Item
        name="name"
        label={locale.Form.labelName}
        rules={[{ required: true }]}
      >
        <Input placeholder={locale.Form.placeholderName} />
      </Form.Item>

      <Form.Item
        name="email"
        label={locale.Form.labelEmail}
        rules={[
          { required: true },
          { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
        ]}
      >
        <Input placeholder={locale.Form.placeholderEmail} />
      </Form.Item>

      <Form.Item name="submit">
        <div style={{ display: 'flex', gap: 12 }}>
          <Button type="submit">{locale.Form.submit}</Button>
          <Button type="button" variant="outline">
            {locale.Form.reset}
          </Button>
        </div>
      </Form.Item>
      </Form>
      <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)', marginTop: 16 }}>
        {locale.Form.i18nHint}
      </p>
    </div>
  );
};

export const I18nDemo: Story = {
  name: '🌍 国际化',
  render: () => <I18nDemoInner />,
};

// ========== RTL 布局演示 ==========
const RTLDemoInner: React.FC = () => {
  const { locale } = useLocale();
  return (
    <div style={{ maxWidth: 500 }}>
      <Form
        layout="horizontal"
        initialValues={{ name: '', email: '' }}
      >
        <Form.Item
          name="name"
          label={locale.Form.labelName}
          rules={[{ required: true }]}
        >
          <Input placeholder={locale.Form.placeholderName} />
        </Form.Item>
        <Form.Item
          name="email"
          label={locale.Form.labelEmail}
          rules={[{ required: true }]}
        >
          <Input placeholder={locale.Form.placeholderEmail} />
        </Form.Item>
      </Form>
      <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)', marginTop: 16 }}>
        {locale.Form.rtlHint}
      </p>
    </div>
  );
};

export const RTLDemo: Story = {
  name: '🔤 RTL 布局',
  render: () => <RTLDemoInner />,
};
