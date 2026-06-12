import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './index';
import { SearchIcon } from '../Icon/index';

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
export const I18nDemo: Story = {
  name: '🌍 国际化',
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <Button loading>提交</Button>
        <span style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
          ← 加载文本跟随语言变化
        </span>
      </div>
      <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
        💡 提示：在顶部工具栏的「语言 / Language」菜单中切换中英文，观察按钮加载态下屏幕阅读器可读文本的变化。
      </p>
    </div>
  ),
};

// ========== RTL 布局演示 ==========
export const RTLDemo: Story = {
  name: '🔤 RTL 布局',
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
        <Button icon={<SearchIcon aria-hidden="true" />}>搜索</Button>
        <Button variant="outline" icon={<SearchIcon aria-hidden="true" />}>
          下拉菜单
        </Button>
      </div>
      <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
        💡 提示：在顶部工具栏的「文本方向 / Direction」中切换为 RTL，观察图标位置自动镜像到文字右侧（逻辑属性 margin-inline-end 自动翻转）。
      </p>
    </div>
  ),
};
