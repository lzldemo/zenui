// src/components/Overview/Overview.stories.tsx
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../Button';
import { Input } from '../Input';
import { SearchIcon } from '../Icon';

/**
 * 全局演示：展示主题、语言、文本方向的组合效果。
 *
 * 面试官可以在这个页面上同时切换三种设置，直观感受 ZenUI 的国际化能力。
 */
const OverviewDemo: React.FC = () => {
  return (
    <div style={{ maxWidth: 600 }}>
      <h1 style={{ marginBottom: 24 }}>ZenUI 国际化演示</h1>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ marginBottom: 12, fontSize: '18px' }}>1. 主题 + 语言的组合</h2>
        <p style={{ marginBottom: 16, color: 'var(--zen-colors-textSecondary)' }}>
          切换工具栏的「主题」和「语言」，观察按钮样式和文案的同步变化。
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Button variant="primary" loading>提交</Button>
          <Button variant="secondary">取消</Button>
          <Button variant="danger">删除</Button>
        </div>
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ marginBottom: 12, fontSize: '18px' }}>2. RTL + 语言的组合</h2>
        <p style={{ marginBottom: 16, color: 'var(--zen-colors-textSecondary)' }}>
          切换工具栏的「文本方向 / Direction」为 RTL，观察输入框前后图标的位置变化。
        </p>
        <div style={{ display: 'flex', gap: 16, flexDirection: 'column' }}>
          <Input
            label="搜索框"
            placeholder="请输入关键词"
            prefix={<SearchIcon aria-hidden="true" size={16} />}
          />
          <Input
            label="网址"
            addonBefore="https://"
            addonAfter=".com"
            placeholder="your-site"
          />
        </div>
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ marginBottom: 12, fontSize: '18px' }}>3. 三者组合</h2>
        <p style={{ marginBottom: 16, color: 'var(--zen-colors-textSecondary)' }}>
          暗色主题 + 英文 + RTL 的组合效果。
        </p>
        <div
          style={{
            padding: 24,
            backgroundColor: 'var(--zen-colors-backgroundSecondary)',
            borderRadius: 'var(--zen-borderRadius-lg)',
            border: '1px solid var(--zen-colors-border)',
          }}
        >
          <p>这是暗色模式下的英文 RTL 布局示例。</p>
          <p style={{ marginTop: 8 }}>This is an example of dark theme with English and RTL layout.</p>
        </div>
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ marginBottom: 12, fontSize: '18px' }}>4. 组件展示</h2>
        <p style={{ marginBottom: 16, color: 'var(--zen-colors-textSecondary)' }}>
          以下是常用组件的综合展示，可随主题/语言/方向切换。
        </p>
        <div style={{ display: 'flex', gap: 16, flexDirection: 'column' }}>
          <Button icon={<SearchIcon aria-hidden="true" />}>搜索</Button>
          <Button variant="outline">次要操作</Button>
          <Input label="用户名" placeholder="请输入用户名" />
          <Input label="密码" type="password" placeholder="请输入密码" />
        </div>
      </section>

      <p style={{ fontSize: '13px', color: 'var(--zen-colors-textSecondary)' }}>
        💡 顶部工具栏切换：主题（🌞 / 🌙）、语言（🇨🇳 / 🇬🇧）、文本方向（LTR / RTL）。
      </p>
    </div>
  );
};

const meta: Meta = {
  title: '全局演示/国际化与主题',
  component: OverviewDemo,
  parameters: {
    docs: {
      description: {
        component:
          '集中展示 ZenUI 的主题系统、国际化、RTL 布局的组合能力。使用顶部工具栏切换不同设置。',
      },
    },
  },
};

export default meta;

export const Default: StoryObj = {
  render: () => <OverviewDemo />,
};
