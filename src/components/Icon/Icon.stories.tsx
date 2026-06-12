import type { Meta, StoryObj } from '@storybook/react';
import {
  SearchIcon,
  CloseIcon,
  ArrowDownIcon,
  CheckIcon,
  InfoIcon,
  WarningIcon,
  CalendarIcon,
  EditIcon,
  DeleteIcon,
  EyeIcon,
} from './index';
import { useLocale } from '../../LocaleProvider';

const meta: Meta = {
  title: 'Components/Icon',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;

export const AllIcons: StoryObj = {
  render: () => (
    <div
      style={{
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        fontSize: '32px',
      }}
    >
      <SearchIcon aria-label="Search" />
      <CloseIcon aria-label="Close" />
      <ArrowDownIcon aria-label="Arrow Down" />
      <CheckIcon aria-label="Check" />
      <InfoIcon aria-label="Info" />
      <WarningIcon aria-label="Warning" />
      <CalendarIcon aria-label="Calendar" />
      <EditIcon aria-label="Edit" />
      <DeleteIcon aria-label="Delete" />
      <EyeIcon aria-label="Eye" />
    </div>
  ),
};

export const DifferentSizes: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <SearchIcon size={16} aria-label="Small" />
      <SearchIcon size={24} aria-label="Medium" />
      <SearchIcon size={32} aria-label="Large" />
      <SearchIcon size="2rem" aria-label="Extra Large" />
    </div>
  ),
};

export const DifferentColors: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', fontSize: '32px' }}>
      <div style={{ color: 'var(--zen-colors-primary)' }}>
        <InfoIcon aria-label="Primary" />
      </div>
      <div style={{ color: 'var(--zen-colors-danger)' }}>
        <WarningIcon aria-label="Danger" />
      </div>
      <div style={{ color: 'var(--zen-colors-success)' }}>
        <CheckIcon aria-label="Success" />
      </div>
    </div>
  ),
};

// ========== RTL 布局演示 ==========
export const RTLDemo: StoryObj = {
  name: '🔤 RTL 布局',
  render: () => {
    const { locale } = useLocale();
    const isZh = locale.code === 'zh-CN';
    return (
      <div style={{ display: 'flex', gap: '24px', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', fontSize: '24px' }}>
          <ArrowDownIcon aria-label={isZh ? '下拉箭头' : 'Dropdown arrow'} size={24} />
          <span style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
            ← {isZh ? '这个箭头在 RTL 下保持不变（纯视觉元素）' : 'this arrow stays the same in RTL (pure visual)'}
          </span>
        </div>
        <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
          {isZh
            ? '💡 提示：Icon 使用 currentColor 继承颜色，本身不包含文本，无需国际化。但在 RTL 布局中，带有方向语义的上下文（如分页按钮中的箭头）会由父组件处理镜像。'
            : '💡 Tip: Icons inherit color via currentColor and contain no text, so no i18n needed. However, directional context (e.g., arrow in pagination) is mirrored by parent components in RTL.'}
        </p>
      </div>
    );
  },
};
