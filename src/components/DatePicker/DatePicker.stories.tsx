import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { DatePicker } from './index';

const meta: Meta<typeof DatePicker> = {
  title: 'Components/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    placeholder: {
      control: 'text',
      description: '占位符文本',
    },
    disabled: {
      control: 'boolean',
      description: '是否禁用',
    },
    allowClear: {
      control: 'boolean',
      description: '是否允许清空',
    },
  },
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
  args: {
    placeholder: '请选择日期',
  },
  render: (args) => {
    const [value, setValue] = useState('');
    return <DatePicker {...args} value={value} onChange={(val) => setValue(val)} />;
  },
};

export const WithInitialValue: Story = {
  args: {
    placeholder: '请选择日期',
  },
  render: (args) => {
    const [value, setValue] = useState('2025-06-15');
    return <DatePicker {...args} value={value} onChange={(val) => setValue(val)} />;
  },
};

export const ControlledMode: Story = {
  render: () => {
    const [value, setValue] = useState('2025-01-01');

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <DatePicker value={value} onChange={(val) => setValue(val)} />
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => setValue('2025-06-15')}>设为 2025-06-15</button>
          <button onClick={() => setValue('2025-12-25')}>设为 2025-12-25</button>
          <button onClick={() => setValue('')}>清空</button>
        </div>
        <p>当前值: {value || '未选择'}</p>
      </div>
    );
  },
};

export const DisabledWeekends: Story = {
  render: () => {
    const [value, setValue] = useState('');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
          禁用了周六和周日
        </p>
        <DatePicker
          value={value}
          onChange={(val) => setValue(val)}
          disabledDate={(d) => d.getDay() === 0 || d.getDay() === 6}
          placeholder="选择工作日"
        />
      </div>
    );
  },
};

export const DisabledDates: Story = {
  render: () => {
    const [value, setValue] = useState('');
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <p style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
          禁用了未来一周内的日期
        </p>
        <DatePicker
          value={value}
          onChange={(val) => setValue(val)}
          disabledDate={(d) => d < today || d < nextWeek}
          placeholder="选择一周后的日期"
        />
      </div>
    );
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    value: '2025-03-20',
  },
};

export const NoClear: Story = {
  render: () => {
    const [value, setValue] = useState('2025-06-15');
    return <DatePicker value={value} onChange={(val) => setValue(val)} allowClear={false} />;
  },
};

export const MultiplePickers: Story = {
  render: () => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    return (
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <DatePicker
          value={startDate}
          onChange={(val) => setStartDate(val)}
          placeholder="开始日期"
        />
        <span style={{ color: 'var(--zen-colors-textSecondary)' }}>至</span>
        <DatePicker value={endDate} onChange={(val) => setEndDate(val)} placeholder="结束日期" />
      </div>
    );
  },
};

// ========== 国际化演示 ==========
export const I18nDemo: Story = {
  name: '🌍 国际化',
  render: () => {
    const [date, setDate] = useState('');
    return (
      <div>
        <DatePicker onChange={setDate} value={date} />
        <p style={{ marginTop: 12, fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
          选中: {date || '未选择'}
        </p>
        <p style={{ marginTop: 16, fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
          💡 提示：打开日历面板，切换语言后观察月份名称和星期名称的变化。
          中文显示「一月」「周一」，英文显示「January」「Mo」。
        </p>
      </div>
    );
  },
};

// ========== RTL 布局演示 ==========
export const RTLDemo: Story = {
  name: '🔤 RTL 布局',
  render: () => (
    <div>
      <DatePicker placeholder="请选择日期" />
      <p style={{ marginTop: 16, fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
        💡 提示：打开日历面板，切换 RTL 后观察：
      </p>
      <ul style={{ fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}>
        <li>日历面板的月份切换箭头方向翻转</li>
        <li>周几表头顺序的镜像排列（由 dir 属性控制）</li>
        <li>日期网格从右到左排列</li>
      </ul>
    </div>
  ),
};
