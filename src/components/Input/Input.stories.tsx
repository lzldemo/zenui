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

// ========== 所有 story 使用内部组件，统一通过 useLocale 获取文本 ==========

const VariantsInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Input label={isZh ? '描边样式' : 'Outline'} placeholder="Outline variant" />
      <Input label={isZh ? '填充样式' : 'Filled'} variant="filled" placeholder="Filled variant" />
      <Input label={isZh ? '无边框' : 'Borderless'} variant="borderless" placeholder="Borderless variant" />
    </div>
  );
};

export const Variants: Story = {
  render: () => <VariantsInner />,
};

const SizesInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Input label={isZh ? '小号' : 'Small'} size="sm" placeholder="Small size" />
      <Input label={isZh ? '中号' : 'Medium'} size="md" placeholder="Medium size" />
      <Input label={isZh ? '大号' : 'Large'} size="lg" placeholder="Large size" />
    </div>
  );
};

export const Sizes: Story = {
  render: () => <SizesInner />,
};

const WithPrefixSuffixInner: React.FC = () => {
  const { locale } = useLocale();
  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Input
        label={locale.code === 'zh-CN' ? '搜索框' : 'Search'}
        placeholder={locale.code === 'zh-CN' ? '搜索内容...' : 'Search...'}
        prefix={<SearchIcon aria-hidden="true" size={16} />}
        suffix={<CloseIcon aria-label={locale.Input.clear} size={16} style={{ cursor: 'pointer' }} />}
      />
      <Input
        label={locale.Input.labelPassword}
        type="password"
        placeholder={locale.code === 'zh-CN' ? '请输入密码' : 'Enter password'}
        suffix={<EyeIcon aria-label={locale.Input.showPassword} size={16} style={{ cursor: 'pointer' }} />}
      />
    </div>
  );
};

export const WithPrefixSuffix: Story = {
  render: () => <WithPrefixSuffixInner />,
};

const WithAddonInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Input
        label={isZh ? '网站' : 'Website'}
        addonBefore="https://"
        addonAfter=".com"
        placeholder={isZh ? '示例' : 'example'}
      />
      <Input
        label={isZh ? '金额' : 'Amount'}
        addonBefore={isZh ? '¥' : '$'}
        placeholder="0.00"
      />
    </div>
  );
};

export const WithAddon: Story = {
  render: () => <WithAddonInner />,
};

const ErrorStateInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Input
        label={isZh ? '邮箱' : 'Email'}
        type="email"
        defaultValue="invalid"
        error
        errorMessage={isZh ? '请输入有效的邮箱地址' : 'Please enter a valid email address'}
      />
      <Input
        label={isZh ? '用户名' : 'Username'}
        errorMessage={isZh ? '用户名为必填项' : 'Username is required'}
        placeholder={isZh ? '请输入用户名' : 'Enter username'}
      />
    </div>
  );
};

export const ErrorState: Story = {
  render: () => <ErrorStateInner />,
};

const DisabledAndReadOnlyInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Input label={isZh ? '禁用' : 'Disabled'} disabled defaultValue={isZh ? '无法编辑' : 'Cannot edit'} />
      <Input label={isZh ? '只读' : 'Read Only'} readOnly defaultValue={isZh ? '只读内容' : 'Read only content'} />
    </div>
  );
};

export const DisabledAndReadOnly: Story = {
  render: () => <DisabledAndReadOnlyInner />,
};

const HelperTextInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  return (
    <div style={{ maxWidth: '300px' }}>
      <Input
        label={isZh ? '邮箱' : 'Email'}
        placeholder={isZh ? '请输入邮箱' : 'Enter your email'}
        helperText={isZh ? '我们绝不会分享您的邮箱地址。' : 'We will never share your email.'}
      />
    </div>
  );
};

export const HelperText: Story = {
  render: () => <HelperTextInner />,
};

const BlockInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  return (
    <div style={{ maxWidth: '400px' }}>
      <Input
        label={isZh ? '全宽输入框' : 'Full Width'}
        block
        placeholder={isZh ? '此输入框占满整行宽度' : 'This input spans the full width'}
      />
    </div>
  );
};

export const Block: Story = {
  render: () => <BlockInner />,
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
          : '💡 Tip: Switch text direction to RTL in the top toolbar. The prefix icon moves to the right and the suffix icon moves to the left, addon positions also swap.'}
      </p>
    </div>
  );
};

export const RTLDemo: Story = {
  name: '🔤 RTL 布局',
  render: () => <RTLDemoInner />,
};
