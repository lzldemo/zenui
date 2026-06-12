# 🎨 ZenUI

> 规范驱动、AI 辅助的 React 组件库 — 展示现代前端系统设计能力

[![CI](https://github.com/lzldemo/zenui/actions/workflows/ci.yml/badge.svg)](https://github.com/lzldemo/zenui/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@deda/zenui)](https://www.npmjs.com/package/@deda/zenui)
[![license](https://img.shields.io/npm/l/@deda/zenui)](https://github.com/lzldemo/zenui/blob/main/LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.x-61dafb)](https://react.dev/)

---

## 📖 目录

- [为什么是 ZenUI](#-为什么是-zenui)
- [快速开始](#-快速开始)
- [组件清单](#-组件清单)
- [架构亮点](#-架构亮点)
- [工程化体系](#-工程化体系)
- [本地开发](#-本地开发)
- [项目统计](#-项目统计)
- [规范文档](#-规范文档)
- [许可证](#-许可证)

---

## 🤔 为什么是 ZenUI

这不是又一个"快速搭建组件库"的教程项目。ZenUI 展示的是**如何系统性地设计、开发、测试和交付一个生产级组件库**。

### 核心理念

> **"流程即交付物"** — 代码只是流程的一次实例化。真正有价值的是这套可复制的生产模式。

### 与传统模式的区别

| 维度 | 常见组件库开发模式 | ZenUI 模式 |
|---|---|---|
| 驱动力 | 业务驱动，被动生长 | **规范驱动**，主动设计 |
| 设计 | 先写代码，后补设计稿 | **Design Tokens 先行**，设计即代码 |
| 文档 | 滞后于代码，接口不稳定 | **Storybook 同步**，即写即文档 |
| 测试 | 覆盖不均，核心路径遗漏 | **分层策略**，核心路径 + A11y 全覆盖 |
| 质量 | 靠 Code Review 约束 | **门禁前置**，pre-commit + CI 自动化 |
| 样式 | CSS-in-JS 混用或硬编码 | **CSS Variables + Design Tokens**，主题零重渲染 |
| 国际化 | 后期补丁式添加 | **架构预留**，从第一个组件就支持 i18n + RTL |
| 开发方式 | 纯人工编码 | **AI 辅助**，规范约束 AI 输出质量 |

---

## 🚀 快速开始

### 安装

```bash
npm install @deda/zenui react react-dom
```

### 使用

```tsx
import React from 'react';
import { ThemeProvider, Button, Input } from '@deda/zenui';
import '@deda/zenui/style.css';

function App() {
  return (
    <ThemeProvider>
      <div style={{ padding: 40, display: 'flex', gap: 16 }}>
        <Button variant="primary">Hello ZenUI</Button>
        <Button variant="outline">Documentation</Button>
      </div>
      <div style={{ padding: 40, width: 300 }}>
        <Input label="用户名" placeholder="请输入用户名" />
      </div>
    </ThemeProvider>
  );
}
```

### 国际化

```tsx
import { LocaleProvider } from '@deda/zenui';

<ThemeProvider>
  <LocaleProvider locale="en-US">
    <App />
  </LocaleProvider>
</ThemeProvider>
```

### 暗色主题

```tsx
import { useTheme } from '@deda/zenui';

function ThemeToggle() {
  const { mode, toggleTheme } = useTheme();
  return (
    <Button onClick={toggleTheme}>
      当前主题: {mode === 'light' ? '☀️ 亮色' : '🌙 暗色'}
    </Button>
  );
}
```

---

## 🧩 组件清单

### 基础组件

| 组件 | 特性 | 状态 |
|---|---|---|
| **Button** | 5 种变体、3 种尺寸、加载/禁用状态、图标集成、i18n、RTL | ✅ |
| **Icon** | 10+ 常用图标、SVG + currentColor、Tree Shaking、自定义尺寸/颜色 | ✅ |
| **Input** | 3 种变体、prefix/suffix、addon、error/disabled/readOnly、i18n、RTL | ✅ |

### 复合组件

| 组件 | 特性 | 状态 |
|---|---|---|
| **Modal** | Portal 渲染、焦点陷阱、滚动锁定、键盘导航、动画过渡、i18n、RTL | ✅ |
| **Form** | 泛型类型推导、声明式校验、受控/非受控双模式、useForm Hook、i18n | ✅ |
| **Table** | 列配置、排序、自定义渲染、加载/空状态、i18n、RTL | ✅ |

### 扩展组件

| 组件 | 特性 | 状态 |
|---|---|---|
| **DatePicker** | 日历面板、月份切换、日期选择、禁用日期、Portal、键盘导航、i18n、RTL | ✅ |

---

## 🏗 架构亮点

### 1. Design Tokens 三层架构

```
原始令牌 (Primitives)  →  语义令牌 (Semantic)  →  CSS Variables  →  组件消费
     具体色值             设计含义赋值           主题差异化       var(--zen-colors-primary)
```

- **原始令牌**：纯设计值（色板、间距、字号等），只定义一次
- **语义令牌**：赋予设计含义（`primary`、`text`、`border`），组件只引用这一层
- **CSS Variables**：浏览器原生变量，主题切换零重渲染

### 2. 五大架构暗坑规避

| 暗坑 | 解决方案 | 实现 |
|---|---|---|
| 样式隔离 | CSS Modules + 哈希类名 | 每个组件独立 `.module.css` |
| 循环依赖 | 严格分层依赖 | Icon → Button → Input → 复合组件 |
| A11y 无障碍 | 内置 ARIA + 键盘导航 | 焦点陷阱、语义化 HTML、jest-axe 检测 |
| 类型安全 | 泛型推导 + Omit 排除 | strict 模式、禁止 `any`、泛型 Form |
| 测试策略 | 分层测试 | 纯函数单元 + 组件交互 + A11y 自动化 |

### 3. 主题系统

- 基于 CSS Variables 的零重渲染主题切换
- `data-theme` 属性控制，支持亮色/暗色一键切换
- Storybook 工具栏直接演示

### 4. i18n + RTL 国际化

- `LocaleProvider` + `useLocale` 架构
- 中/英文语言包，结构统一，扩展方便
- RTL 通过 CSS 逻辑属性 + `dir` 属性自动适配
- 所有组件从设计之初就考虑国际化

### 5. 类型安全的 Form

```typescript
interface LoginValues {
  username: string;
  password: string;
}

<Form<LoginValues>
  onFinish={(values) => {
    // values 自动推导为 LoginValues 类型
    console.log(values.username); // ✅ 类型安全
  }}
>
  <Form.Item name="username" label="用户名" rules={[{ required: true }]}>
    <Input />
  </Form.Item>
</Form>
```

---

## ⚙️ 工程化体系

### 脚本一览

| 命令 | 用途 |
|---|---|
| `pnpm dev` | 启动 Vite 开发服务器 |
| `pnpm build` | 构建 ESM + CJS + 类型声明 + CSS |
| `pnpm test` | 运行 Jest 测试 |
| `pnpm test:coverage` | 生成覆盖率报告 |
| `pnpm lint` | ESLint 检查并自动修复 |
| `pnpm format` | Prettier 格式化代码 |
| `pnpm typecheck` | TypeScript 类型检查 |
| `pnpm check:all` | 一键运行所有检查 |
| `pnpm storybook` | 启动 Storybook 文档站 |
| `pnpm build-storybook` | 构建静态 Storybook |

### CI/CD

每次 push 到 `main` 自动运行：

```
类型检查 → 代码规范 → 格式检查 → 单元测试 → 构建验证
```

### Git 提交规范

基于[约定式提交](https://www.conventionalcommits.org/zh-hans/v1.0.0/)，Husky + Commitlint 强制检查：

```
feat: 新功能
fix: 修复 bug
docs: 文档更新
style: 代码格式
refactor: 重构
test: 测试
chore: 构建/工具
```

---

## 💻 本地开发

```bash
# 克隆项目
git clone https://github.com/lzldemo/zenui.git
cd zenui

# 安装依赖
pnpm install

# 启动开发服务器（实时预览）
pnpm dev

# 启动 Storybook（组件文档）
pnpm storybook

# 运行所有检查
pnpm check:all

# 构建
pnpm build
```

### 目录结构

```
src/
├── components/          # 组件源码（每个组件独立目录）
│   ├── Button/         # index.ts + Button.tsx + .module.css + .test.tsx + .stories.tsx
│   ├── Input/
│   ├── Modal/
│   ├── Form/
│   ├── Table/
│   ├── DatePicker/
│   └── Icon/
│       ├── Icon.tsx    # 基础组件
│       └── icons/      # 独立图标文件（Tree Shaking）
├── styles/tokens/       # Design Tokens（primitives → semantic → css-variables）
├── locales/            # 国际化语言包（zh-CN / en-US）
├── hooks/              # 通用 Hook（useFocusTrap / useLockScroll / useForm）
├── types/              # 全局 TypeScript 类型
├── Theme.tsx           # 主题 Provider
├── LocaleProvider.tsx   # 国际化 Provider
└── index.ts            # 组件库总入口
```

---

## 📊 项目统计

| 指标 | 数值 |
|---|---|
| 组件数量 | 7（基础 ×3 + 复合 ×3 + 扩展 ×1） |
| 图标数量 | 10（支持 Tree Shaking） |
| 自定义 Hooks | 4（useForm / useFocusTrap / useLockScroll / useDatePicker） |
| TypeScript | strict 模式，零 `any` |
| 测试覆盖率 | ≥ 80% |
| A11y | WAI-ARIA 合规，jest-axe 自动化检测 |
| 构建产物 | ESM + CJS + CSS + 类型声明 |
| 支持语言 | 中文 / English（可扩展） |
| RTL 布局 | CSS 逻辑属性全覆盖 |

---

## 📚 规范文档

完整的架构规范、API 设计标准、开发流程文档请参阅：

**[📋 ZenUI 规范纲领](./SPECIFICATION.md)**

涵盖：设计原则、API 规范、样式规范、A11y 规范、i18n 规范、测试规范、质量门禁、AI 辅助开发流程。

---

## 🔮 路线图

### 即将推出

- [ ] **Select** — 下拉选择器（单选/多选/搜索）
- [ ] **Tooltip** — 文字提示
- [ ] **Toast** — 全局消息通知

### 规划中

- [ ] **Dropdown** — 下拉菜单
- [ ] **Tag** — 标签
- [ ] **Switch** — 开关
- [ ] 视觉回归测试（Chromatic）
- [ ] 更多语言支持（日语、阿拉伯语 RTL）
- [ ] 主题定制 API

---

## 🤝 贡献

本项目是个人系统设计能力展示项目。如需交流或提出建议：

- 📧 Email: fr0g0@outlook.com
- 🐛 Issues: [GitHub Issues](https://github.com/lzldemo/zenui/issues)

---

## 📄 许可证

MIT © ZenUI

---

<p align="center">
  <sub>Built with ❤️ and TypeScript</sub>
</p>