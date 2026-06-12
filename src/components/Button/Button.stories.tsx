import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Button } from './index';
import { SearchIcon } from '../Icon/index';
import { useLocale } from '../../LocaleProvider';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: {
      control: 'boolean',
    },
    loading: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: 'Button',
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px' }}>
      <Button icon={<SearchIcon aria-hidden="true" />}>Search</Button>
      <Button variant="outline" icon={<SearchIcon aria-hidden="true" />} aria-label="Search" />
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px' }}>
      <Button loading>Loading</Button>
      <Button loading variant="outline">
        Saving
      </Button>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px' }}>
      <Button disabled>Disabled</Button>
      <Button disabled variant="danger">
        Disabled
      </Button>
    </div>
  ),
};

// ========== 国际化演示 ==========
const I18nDemoInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  return (
    <div style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <Button loading>{locale.common.submit}</Button>
        <span style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
          ← {isZh ? '按钮内文本和屏幕阅读器的 loading 文本都随语言变化' : 'both the button text and the screen-reader loading text change with locale'}
        </span>
      </div>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Button variant="outline">{locale.common.cancel}</Button>
        <Button variant="danger">{locale.common.submit}</Button>
      </div>
      <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
        {isZh
          ? '💡 提示：切换顶部工具栏的语言，观察按钮文字和提交/取消文本的变化。'
          : '💡 Tip: Switch language in the top toolbar. Observe how the button text and submit/cancel labels change.'}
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
  const isZh = locale.code === 'zh-CN';
  return (
    <div style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
        <Button icon={<SearchIcon aria-hidden="true" />}>
          {isZh ? '搜索' : 'Search'}
        </Button>
        <Button variant="outline" icon={<SearchIcon aria-hidden="true" />}>
          {isZh ? '下拉菜单' : 'Dropdown'}
        </Button>
      </div>
      <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
        {isZh
          ? '💡 提示：切换顶部工具栏的文本方向为 RTL，观察图标位置自动镜像到文字右侧。'
          : '💡 Tip: Switch text direction to RTL in the top toolbar. The icon automatically mirrors to the right of the text.'}
      </p>
    </div>
  );
};

export const RTLDemo: Story = {
  name: '🔤 RTL 布局',
  render: () => <RTLDemoInner />,
};
