import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './index';
import { SearchIcon, CloseIcon, EyeIcon } from '../Icon/index';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['outline', 'filled', 'borderless'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: {
      control: 'boolean',
    },
    error: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: 'Label',
    placeholder: 'Enter text...',
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Input label="Outline" placeholder="Outline variant" />
      <Input label="Filled" variant="filled" placeholder="Filled variant" />
      <Input label="Borderless" variant="borderless" placeholder="Borderless variant" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Input label="Small" size="sm" placeholder="Small size" />
      <Input label="Medium" size="md" placeholder="Medium size" />
      <Input label="Large" size="lg" placeholder="Large size" />
    </div>
  ),
};

export const WithPrefixSuffix: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Input
        label="Search"
        placeholder="Search..."
        prefix={<SearchIcon aria-hidden="true" size={16} />}
        suffix={<CloseIcon aria-label="Clear" size={16} style={{ cursor: 'pointer' }} />}
      />
      <Input
        label="Password"
        type="password"
        placeholder="Enter password"
        suffix={<EyeIcon aria-label="Show password" size={16} />}
      />
    </div>
  ),
};

export const WithAddon: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Input label="Website" addonBefore="https://" addonAfter=".com" placeholder="example" />
      <Input label="Amount" addonBefore="¥" placeholder="0.00" />
    </div>
  ),
};

export const ErrorState: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Input
        label="Email"
        type="email"
        defaultValue="invalid"
        error
        errorMessage="Please enter a valid email address"
      />
      <Input label="Username" errorMessage="Username is required" placeholder="Enter username" />
    </div>
  ),
};

export const DisabledAndReadOnly: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Input label="Disabled" disabled defaultValue="Cannot edit" />
      <Input label="Read Only" readOnly defaultValue="Read only content" />
    </div>
  ),
};

export const HelperText: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    helperText: 'We will never share your email.',
  },
};

export const Block: Story = {
  render: () => (
    <div style={{ maxWidth: '400px' }}>
      <Input label="Full Width" block placeholder="This input spans the full width" />
    </div>
  ),
};

// ========== 国际化演示 ==========
export const I18nDemo: Story = {
  name: '🌍 国际化',
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
      <Input
        label="搜索框（带清空按钮）"
        defaultValue="可清空的内容"
        prefix={<SearchIcon aria-hidden="true" size={16} />}
        suffix={
          <CloseIcon
            aria-label="Clear"
            size={16}
            style={{ cursor: 'pointer' }}
          />
        }
      />
      <Input
        label="密码框"
        type="password"
        defaultValue="password123"
        suffix={<EyeIcon aria-label="Show password" size={16} style={{ cursor: 'pointer' }} />}
      />
      <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
        💡 提示：切换语言后，使用屏幕阅读器检查清空按钮和密码切换按钮的 aria-label。
      </p>
    </div>
  ),
};

// ========== RTL 布局演示 ==========
export const RTLDemo: Story = {
  name: '🔤 RTL 布局',
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
      <Input
        label="带前后图标"
        placeholder="请输入关键词"
        prefix={<SearchIcon aria-hidden="true" size={16} />}
        suffix={<CloseIcon aria-label="Clear" size={16} style={{ cursor: 'pointer' }} />}
      />
      <Input
        label="网址（带 addon）"
        addonBefore="https://"
        addonAfter=".com"
        placeholder="your-site"
      />
      <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
        💡 提示：切换 RTL 后，搜索图标跑到右侧，清空按钮跑到左侧。addon 的 https:// 和 .com 也互换位置（CSS 逻辑属性 inset-inline-start/end 自动翻转）。
      </p>
    </div>
  ),
};
