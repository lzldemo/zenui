import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { DatePicker } from './index';
import { useLocale } from '../../LocaleProvider';

const meta: Meta<typeof DatePicker> = {
  title: 'Components/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState('');
    return <DatePicker {...args} value={value} onChange={(val) => setValue(val)} />;
  },
};

export const WithInitialValue: Story = {
  render: (args) => {
    const [value, setValue] = useState('2025-06-15');
    return <DatePicker {...args} value={value} onChange={(val) => setValue(val)} />;
  },
};

export const MultiplePickers: Story = {
  render: () => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const { locale } = useLocale();
    const isZh = locale.code === 'zh-CN';
    return (
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
        <DatePicker
          value={startDate}
          onChange={(val) => setStartDate(val)}
          placeholder={isZh ? '开始日期' : 'Start date'}
        />
        <span style={{ color: 'var(--zen-colors-textSecondary)' }}>{isZh ? '至' : 'to'}</span>
        <DatePicker
          value={endDate}
          onChange={(val) => setEndDate(val)}
          placeholder={isZh ? '结束日期' : 'End date'}
        />
      </div>
    );
  },
};

export const ControlledMode: Story = {
  render: () => {
    const [value, setValue] = useState('2025-01-01');
    const { locale } = useLocale();
    const isZh = locale.code === 'zh-CN';
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <DatePicker value={value} onChange={(val) => setValue(val)} />
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => setValue('2025-06-15')}>
            {isZh ? '设为 2025-06-15' : 'Set to 2025-06-15'}
          </button>
          <button onClick={() => setValue('2025-12-25')}>
            {isZh ? '设为 2025-12-25' : 'Set to 2025-12-25'}
          </button>
          <button onClick={() => setValue('')}>{isZh ? '清空' : 'Clear'}</button>
        </div>
        <p>
          {isZh ? `当前值: ${value || '未选择'}` : `Current: ${value || 'Not selected'}`}
        </p>
      </div>
    );
  },
};

export const DisabledWeekends: Story = {
  render: () => {
    const [value, setValue] = useState('');
    const { locale } = useLocale();
    const isZh = locale.code === 'zh-CN';
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
          {isZh ? '禁用周六和周日' : 'Saturday and Sunday disabled'}
        </p>
        <DatePicker
          value={value}
          onChange={(val) => setValue(val)}
          disabledDate={(d) => d.getDay() === 0 || d.getDay() === 6}
          placeholder={isZh ? '选择工作日' : 'Select weekday'}
        />
      </div>
    );
  },
};

// ========== 国际化演示 ==========
const I18nDemoInner: React.FC = () => {
  const { locale } = useLocale();
  const isZh = locale.code === 'zh-CN';
  const [date, setDate] = useState('');
  return (
    <div>
      <DatePicker onChange={(val) => setDate(val)} value={date} />
      <p style={{ marginTop: 12, fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
        {isZh ? `选中: ${date || '未选择'}` : `Selected: ${date || 'Not selected'}`}
      </p>
      <p style={{ marginTop: 16, fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
        {isZh
          ? '💡 提示：打开日历面板，切换语言后观察月份名称、周几名称、placeholder 和日期显示格式的变化。'
          : '💡 Tip: Open the calendar panel, switch language to see month names, weekday names, placeholder and date display format change.'}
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
    <div>
      <DatePicker />
      <p style={{ marginTop: 16, fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
        {isZh
          ? '💡 提示：打开日历面板，切换为 RTL 后，观察月份切换箭头方向翻转、周几表头和日期网格从右到左排列。'
          : '💡 Tip: Open the calendar panel, switch to RTL to see month-navigation arrows flip, weekday headers and date grid flow right to left.'}
      </p>
    </div>
  );
};

export const RTLDemo: Story = {
  name: '🔤 RTL 布局',
  render: () => <RTLDemoInner />,
};
