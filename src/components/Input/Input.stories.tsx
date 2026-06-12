import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Input } from './index';
import { SearchIcon, CloseIcon, EyeIcon } from '../Icon/index';
import { useLocale } from '../../LocaleProvider';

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
const I18nDemoInner: React.FC = () => {
  const { locale } = useLocale();
  return (
    <div style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
      <Input
        label={locale.Input.labelSearch}
        defaultValue={locale.Input.contentClearable}
        prefix={<SearchIcon aria-hidden="true" size={16} />}
        suffix={
          <CloseIcon
            aria-label={locale.Input.clear}
            size={16}
            style={{ cursor: 'pointer' }}
          />
        }
      />
      <Input
        label={locale.Input.labelPassword}
        type="password"
        defaultValue="password123"
        suffix={<EyeIcon aria-label={locale.Input.showPassword} size={16} style={{ cursor: 'pointer' }} />}
      />
      <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
        {locale.code === 'zh-CN'
          ? '💡 提示：切换顶部工具栏的语言，观察 label、placeholder、aria-label 的变化。'
          : '💡 Tip: Switch language in the top toolbar, observe how labels, placeholders and aria-labels update.'}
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
    <div style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
      <Input
        label={locale.code === 'zh-CN' ? '带前后图标' : 'With prefix & suffix icons'}
        prefix={<SearchIcon aria-hidden="true" size={16} />}
        suffix={<CloseIcon aria-label={locale.Input.clear} size={16} style={{ cursor: 'pointer' }} />}
      />
      <Input
        label={locale.code === 'zh-CN' ? '网址（带 addon）' : 'URL (with addon)'}
        addonBefore="https://"
        addonAfter=".com"
      />
      <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
        {locale.code === 'zh-CN'
          ? '💡 提示：切换顶部工具栏的文本方向为 RTL，观察 prefix 图标跑到右侧，suffix 图标跑到左侧，addon 位置也互换。'
          : '💡 Tip: Switch text direction to RTL in the top toolbar. The prefix icon moves to the right, the suffix icon moves to the left, and addon positions swap too.'}
      </p>
    </div>
  );
};

export const RTLDemo: Story = {
  name: '🔤 RTL 布局',
  render: () => <RTLDemoInner />,
};
