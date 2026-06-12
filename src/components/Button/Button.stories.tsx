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

const DefaultInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  return <Button>{isZh ? '按钮' : 'Button'}</Button>;
};

export const Default: Story = {
  render: () => <DefaultInner />,
};

const VariantsInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  return (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button variant="primary">{isZh ? '主要' : 'Primary'}</Button>
      <Button variant="secondary">{isZh ? '次要' : 'Secondary'}</Button>
      <Button variant="outline">{isZh ? '轮廓' : 'Outline'}</Button>
      <Button variant="ghost">{isZh ? '幽灵' : 'Ghost'}</Button>
      <Button variant="danger">{isZh ? '危险' : 'Danger'}</Button>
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
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Button size="sm">{isZh ? '小号' : 'Small'}</Button>
      <Button size="md">{isZh ? '中号' : 'Medium'}</Button>
      <Button size="lg">{isZh ? '大号' : 'Large'}</Button>
    </div>
  );
};

export const Sizes: Story = {
  render: () => <SizesInner />,
};

const WithIconInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  const searchText = isZh ? '搜索' : 'Search';
  return (
    <div style={{ display: 'flex', gap: '12px' }}>
      <Button icon={<SearchIcon aria-hidden="true" />}>{searchText}</Button>
      <Button variant="outline" icon={<SearchIcon aria-hidden="true" />} aria-label={searchText} />
    </div>
  );
};

export const WithIcon: Story = {
  render: () => <WithIconInner />,
};

const LoadingInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  return (
    <div style={{ display: 'flex', gap: '12px' }}>
      <Button loading>{isZh ? '加载中' : 'Loading'}</Button>
      <Button loading variant="outline">
        {isZh ? '保存中' : 'Saving'}
      </Button>
    </div>
  );
};

export const Loading: Story = {
  render: () => <LoadingInner />,
};

const DisabledInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  const disabledText = isZh ? '已禁用' : 'Disabled';
  return (
    <div style={{ display: 'flex', gap: '12px' }}>
      <Button disabled>{disabledText}</Button>
      <Button disabled variant="danger">
        {disabledText}
      </Button>
    </div>
  );
};

export const Disabled: Story = {
  render: () => <DisabledInner />,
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
