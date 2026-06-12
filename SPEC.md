# ZenUI 规范纲领

> 版本：v0.3.0  
> 最后更新：2026-06-12  
> 维护者：ZenUI Team

---

## 目录

- [一、项目定位](#一项目定位)
- [二、技术栈](#二技术栈)
- [三、设计原则](#三设计原则)
- [四、目录结构](#四目录结构)
- [五、API 设计规范](#五api-设计规范)
- [六、样式规范](#六样式规范)
- [七、A11y 规范](#七a11y-规范)
- [八、i18n 规范](#八i18n-规范)
- [九、测试规范](#九测试规范)
- [十、质量门禁](#十质量门禁)
- [十一、AI 辅助开发流程](#十一ai-辅助开发流程)
- [十二、已实现组件清单](#十二已实现组件清单)
- [十三、待实现能力](#十三待实现能力)

---

## 一、项目定位

### 核心差异化

ZenUI 不是又一个"快速搭建组件库"的教程项目。它的核心目标是建立**一套可复制的、高质量组件库生产流程**。

| 维度 | 传统企业组件库模式 | ZenUI 模式 |
|---|---|---|
| 驱动力 | 业务驱动，被动生长 | **规范驱动**，主动设计 |
| 设计 | 先写代码，后补设计稿 | **Design Tokens 先行**，设计即代码 |
| 文档 | 滞后于代码，接口不稳定 | **文档同步**，Storybook 即文档 |
| 测试 | 覆盖不均，核心路径遗漏 | **分层策略**，核心路径 + A11y 全覆盖 |
| 质量 | 靠 Code Review 约束 | **门禁前置**，pre-commit + CI 自动化 |
| 开发方式 | 纯人工编码 | **AI 辅助**，规范约束 AI 输出质量 |
| 可迁移性 | 人走茶凉，知识散落 | **流程文档化**，新成员可复制 |

### 核心理念

> **"流程即交付物"** —— 代码只是流程的一次实例化。真正有价值的是这套可复制的生产模式。

---

## 二、技术栈

| 技术 | 选型 | 理由 |
|---|---|---|
| 框架 | React 18 | 生态成熟，社区资源丰富，TypeScript 集成最佳 |
| 语言 | TypeScript（strict） | 类型安全是组件库的生命线。strict 模式 + 禁止 `any` |
| 样式方案 | CSS Modules + CSS Variables | 零运行时开销，原生隔离，完美配合 Design Tokens |
| 构建（开发） | Vite | 极速 HMR，开发体验一流 |
| 构建（打包） | Rollup | 产物精细可控，Tree Shaking 支持最佳 |
| 测试框架 | Jest + React Testing Library | 业界标准，行为驱动测试 |
| A11y 测试 | jest-axe | 自动化无障碍违规检测 |
| 文档 | Storybook 8 | 组件展示 + 交互式文档，支持 Controls 面板 |
| 包管理 | pnpm | 严格依赖管理，避免幽灵依赖，支持 monorepo 扩展 |
| 代码规范 | ESLint + Prettier | 统一风格，自动修复 |
| Git 规范 | Husky + lint-staged + Commitlint | 门禁前置，约定式提交 |
| CI/CD | GitHub Actions | 自动化质量检查流水线 |

---

## 三、设计原则

### 3.1 简洁性

**含义**：API 设计追求"一眼就能用"。减少不必要的 Props，合理设置默认值。

**实现方式**：
- 每个组件提供有意义且一致默认值（如 `variant="primary"`，`size="md"`）
- Props 数量控制在 15 个以内，避免配置爆炸
- 复杂功能通过可选的子组件实现（如 `Form.Item`），而非顶层 Props 堆砌

### 3.2 可扩展性

**含义**：组件架构预留扩展空间，不阻碍未来需求。

**实现方式**：
- 使用 `forwardRef` 暴露底层 DOM 节点，用户可直接操作
- 继承原生 HTML 属性（如 `React.ButtonHTMLAttributes`），支持 `className`、`style` 透传
- 关键逻辑抽象为 Hook（如 `useFocusTrap`、`useForm`），可被外部复用
- Design Tokens 三层架构允许任意层级定制

### 3.3 一致性

**含义**：所有组件的 API 形状、行为模式、视觉语言高度统一。

**实现方式**：
- 统一的 `size`（`'sm' | 'md' | 'lg'`）和 `variant` 模式
- 统一的 `onChange` 回调签名
- 统一的错误状态处理（`error` + `errorMessage`）
- 所有文本通过 `useLocale()` 获取，禁止硬编码

### 3.4 可访问性

**含义**：组件必须满足 WCAG 2.1 AA 级标准，支持键盘操作和屏幕阅读器。

**实现方式**：
- 每个组件内置正确的 ARIA 属性
- 焦点管理遵循 WAI-ARIA 设计模式
- 颜色对比度符合 AA 标准（通过 Design Tokens 保证）
- CI 中集成 jest-axe 自动检测

### 3.5 质量优先

**含义**：任何代码进入 `main` 分支前，必须通过完整的质量门禁。

**实现方式**：
- pre-commit：ESLint + Prettier + TypeScript 类型检查
- CI：类型检查 + 代码规范 + 单元测试 + A11y 测试 + 构建验证
- PR 合并：必须通过所有 CI 检查 + 至少一人 Code Review

---

## 四、目录结构

```
zenui/
├── .github/
│   └── workflows/
│       └── ci.yml                  # GitHub Actions CI 配置
├── .husky/
│   ├── commit-msg                  # Commitlint 钩子
│   └── pre-commit                  # lint-staged 钩子
├── .storybook/
│   ├── main.ts                     # Storybook 主配置
│   └── preview.tsx                 # Storybook 预览配置（主题/语言/RTL 工具栏）
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── index.ts            # 统一导出
│   │   │   ├── Button.tsx          # 组件实现
│   │   │   ├── Button.module.css   # CSS Modules 样式
│   │   │   ├── Button.test.tsx     # 单元测试
│   │   │   └── Button.stories.tsx  # Storybook 文档
│   │   ├── Icon/
│   │   │   ├── index.ts
│   │   │   ├── Icon.tsx            # Icon 基础组件
│   │   │   ├── types.ts            # Icon Props 类型
│   │   │   ├── icons/              # 独立图标文件（支持 Tree Shaking）
│   │   │   │   ├── Search.tsx
│   │   │   │   ├── Close.tsx
│   │   │   │   ├── ArrowDown.tsx
│   │   │   │   ├── Check.tsx
│   │   │   │   ├── Info.tsx
│   │   │   │   ├── Warning.tsx
│   │   │   │   ├── Calendar.tsx
│   │   │   │   ├── Edit.tsx
│   │   │   │   ├── Delete.tsx
│   │   │   │   └── Eye.tsx
│   │   │   ├── Icon.test.tsx
│   │   │   └── Icon.stories.tsx
│   │   ├── Input/
│   │   │   ├── index.ts
│   │   │   ├── Input.tsx
│   │   │   ├── Input.module.css
│   │   │   ├── Input.test.tsx
│   │   │   └── Input.stories.tsx
│   │   ├── Modal/
│   │   │   ├── index.ts
│   │   │   ├── Modal.tsx
│   │   │   ├── Modal.module.css
│   │   │   ├── Modal.test.tsx
│   │   │   └── Modal.stories.tsx
│   │   ├── Form/
│   │   │   ├── index.ts
│   │   │   ├── Form.tsx
│   │   │   ├── FormItem.tsx
│   │   │   ├── FormContext.ts
│   │   │   ├── useForm.ts
│   │   │   ├── validate.ts
│   │   │   ├── validate.test.ts
│   │   │   ├── Form.module.css
│   │   │   ├── Form.test.tsx
│   │   │   └── Form.stories.tsx
│   │   ├── Table/
│   │   │   ├── index.ts
│   │   │   ├── Table.tsx
│   │   │   ├── Table.module.css
│   │   │   ├── Table.test.tsx
│   │   │   └── Table.stories.tsx
│   │   ├── DatePicker/
│   │   │   ├── index.ts
│   │   │   ├── DatePicker.tsx
│   │   │   ├── DatePickerPanel.tsx
│   │   │   ├── useDatePicker.ts
│   │   │   ├── dateUtils.ts
│   │   │   ├── dateUtils.test.ts
│   │   │   ├── DatePicker.module.css
│   │   │   ├── DatePicker.test.tsx
│   │   │   └── DatePicker.stories.tsx
│   │   └── Overview/
│   │       └── Overview.stories.tsx  # 全局演示页
│   ├── styles/
│   │   ├── global.css               # 全局样式、CSS Reset
│   │   └── tokens/
│   │       ├── primitives.ts        # 原始令牌（色板、间距、字号等）
│   │       ├── semantic.ts          # 语义令牌（primary、text、border 等）
│   │       └── css-variables.ts     # JS → CSS Variables 转换工具
│   ├── locales/
│   │   ├── index.ts                 # 语言包导出
│   │   ├── types.ts                 # 语言包接口定义
│   │   ├── zh-CN.ts                 # 中文语言包
│   │   └── en-US.ts                 # 英文语言包
│   ├── hooks/
│   │   ├── useFocusTrap.ts          # 焦点陷阱（复用）
│   │   ├── useLockScroll.ts         # 滚动锁定（复用）
│   │   └── useLocale.ts            # 国际化 Hook（已在 LocaleProvider 中）
│   ├── utils/
│   │   └── .gitkeep                 # 通用工具函数（预留）
│   ├── types/
│   │   └── index.ts                 # 全局类型定义
│   ├── Theme.tsx                    # 主题提供者
│   ├── LocaleProvider.tsx           # 国际化提供者
│   ├── index.ts                     # 组件库总入口
│   └── main.tsx                     # 开发预览入口（不打包）
├── .eslintrc.cjs                    # ESLint 配置
├── .prettierrc                      # Prettier 配置
├── commitlint.config.cjs            # Commitlint 配置
├── jest.config.ts                   # Jest 配置
├── tsconfig.json                    # TypeScript 配置（开发）
├── tsconfig.build.json              # TypeScript 配置（构建）
├── rollup.config.mjs                # Rollup 打包配置
├── vite.config.ts                   # Vite 开发配置
├── package.json
├── README.md
├── LICENSE
└── CHANGELOG.md                     # 变更日志（预留）
```

### 目录用途说明

| 目录 | 用途 |
|---|---|
| `src/components/` | 组件源码，每个组件独立目录 |
| `src/styles/tokens/` | Design Tokens 定义（原始 + 语义 + CSS 变量生成器） |
| `src/locales/` | 国际化语言包（按语种独立文件） |
| `src/hooks/` | 可复用的自定义 Hook |
| `src/utils/` | 纯函数工具（日期处理、校验等） |
| `src/types/` | 全局 TypeScript 类型定义 |
| `.storybook/` | Storybook 配置（主题/语言/RTL 工具栏） |
| `.github/workflows/` | CI/CD 自动化配置 |

### 组件目录模板

每个组件目录必须包含以下文件：

```
ComponentName/
├── index.ts              # 统一导出（组件 + 类型）
├── ComponentName.tsx     # 组件实现（forwardRef + useLocale）
├── ComponentName.module.css  # CSS Modules（使用逻辑属性 + CSS Variables）
├── ComponentName.test.tsx    # 测试文件（渲染 + 交互 + A11y）
└── ComponentName.stories.tsx # Storybook 文档（Default + Variants + I18n + RTL）
```

---

## 五、API 设计规范

### 5.1 命名规范

| 类型 | 规范 | 示例 |
|---|---|---|
| 组件名 | PascalCase | `Button`、`DatePicker`、`FormItem` |
| Props 类型名 | 组件名 + `Props` 后缀 | `ButtonProps`、`InputProps` |
| Ref 类型名 | 组件名 + `Instance` 后缀 | `FormInstance` |
| 文件名 | 组件名 + 扩展名 | `Button.tsx`、`Button.module.css` |
| 目录名 | 组件名（PascalCase） | `Button/`、`DatePicker/` |
| 导出名 | 与组件名一致 | `export { Button }` |

### 5.2 Props 命名约定

#### 布尔值 Props
使用 `is` / `has` / 裸形容词：

```typescript
// ✅ 推荐
disabled: boolean;
loading: boolean;
block: boolean;
maskClosable: boolean;

// ❌ 避免
isDisabled: boolean;  // 冗余
canClose: boolean;    // 语义模糊
```

#### 尺寸 Props
统一使用 `size`，类型为 `'sm' | 'md' | 'lg'`：

```typescript
// ✅ 推荐
size?: 'sm' | 'md' | 'lg';
```

#### 变体 Props
统一使用 `variant`，根据组件定义可选值：

```typescript
// Button
variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

// Input
variant?: 'outline' | 'filled' | 'borderless';
```

#### 事件回调 Props
使用 `on` 前缀 + 动词：

```typescript
// ✅ 推荐
onChange?: (value: string) => void;
onClose?: () => void;
onFinish?: (values: T) => void;

// ❌ 避免
handleChange: () => void;   // 不是 Props 命名风格
changeCallback: () => void; // 啰嗦
```

#### 渲染 Props
使用名词或 `render` 前缀：

```typescript
// ✅ 推荐
icon?: React.ReactNode;
prefix?: React.ReactNode;
renderItem?: (item: T) => React.ReactNode;
```

### 5.3 组件导出规范

每个组件的 `index.ts` 必须同时导出组件和类型：

```typescript
// ✅ 标准导出模式
export { default as Button } from './Button';
export type { ButtonProps } from './Button';
```

组件库总入口 `src/index.ts` 统一导出所有公开 API：

```typescript
// 组件
export { Button } from './components/Button';
export type { ButtonProps } from './components/Button';

// 图标（支持按需引入）
export { SearchIcon, CloseIcon } from './components/Icon';
```

### 5.4 原生属性继承

所有基础组件继承对应的原生 HTML 属性，使用 `Omit` 排除冲突属性：

```typescript
// ✅ Button 继承 button 属性
interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  // 重新定义 type（限制可选值）
  type?: 'button' | 'submit' | 'reset';
}

// ✅ Input 继承 input 属性，排除冲突的 size 和 type
interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: ComponentSize;
  type?: 'text' | 'password' | 'email' | 'number';
}
```

---

## 六、样式规范

### 6.1 Design Tokens 体系

#### 三层架构

```
原始令牌 (Primitives)  →  语义令牌 (Semantic)  →  CSS Variables  →  组件消费
```

| 层级 | 定义 | 示例 | 谁可以引用 |
|---|---|---|---|
| 原始令牌 | 最原子的设计值 | `blue.500: '#3B82F6'` | 仅语义令牌 |
| 语义令牌 | 赋予设计含义 | `color-primary: blue.500` | 组件样式 |
| CSS Variables | 浏览器可用的变量 | `--zen-colors-primary: #3B82F6` | CSS 文件 |

#### 原始令牌分类

| 分类 | 示例 |
|---|---|
| 色板 (palette) | `neutral.0-1000`、`blue.50-900`、`red.50-900`、`green.50-900`、`yellow.50-900` |
| 间距 (spacing) | 基于 4px 基准：`0`、`4px`、`8px`、`12px`、`16px`、`20px`、`24px`、`32px`、`40px`、`48px`、`64px` |
| 字号 (fontSize) | `xs(12px)`、`sm(14px)`、`base(16px)`、`lg(18px)`、`xl(20px)`、`2xl(24px)`、`3xl(30px)` |
| 字重 (fontWeight) | `normal(400)`、`medium(500)`、`semibold(600)`、`bold(700)` |
| 行高 (lineHeight) | `tight(1.25)`、`normal(1.5)`、`relaxed(1.75)` |
| 圆角 (borderRadius) | `none(0)`、`sm(2px)`、`base(4px)`、`md(6px)`、`lg(8px)`、`xl(12px)`、`full(9999px)` |
| 阴影 (shadow) | `sm`、`base`、`md`、`lg` |

#### 在 CSS 中使用 Token

```css
/* ✅ 正确：使用语义令牌 */
.zenButton--primary {
  background-color: var(--zen-colors-primary);
  color: #FFFFFF;
  border-radius: var(--zen-borderRadius-md);
}

/* ❌ 错误：直接使用原始值 */
.zenButton--primary {
  background-color: #3B82F6; /* 不要硬编码颜色！ */
}
```

### 6.2 暗色主题

#### 实现方式
通过 CSS Variables + `data-theme` 属性实现，零重渲染：

```css
/* 亮色主题（默认） */
:root {
  --zen-colors-background: #FFFFFF;
  --zen-colors-text: #111827;
}

/* 暗色主题 */
[data-theme="dark"] {
  --zen-colors-background: #111827;
  --zen-colors-text: #F9FAFB;
}
```

#### 主题切换流程
1. `ThemeProvider` 提供 `toggleTheme()` 方法
2. 切换时动态更新 `<style>` 标签中的 CSS Variables
3. 同时更新 `<html>` 的 `data-theme` 属性
4. 所有使用 `var(--zen-*)` 的元素自动更新，无需重渲染

### 6.3 RTL 支持

#### 核心原则

**所有组件的 CSS 必须使用逻辑属性，禁止使用物理方向属性。**

#### CSS 逻辑属性对照表

| 物理属性（LTR 专用） | 逻辑属性（LTR + RTL 通用） | 说明 |
|---|---|---|
| `left` | `inset-inline-start` | 左对齐 → 行内起始 |
| `right` | `inset-inline-end` | 右对齐 → 行内末尾 |
| `margin-left` | `margin-inline-start` | 左边距 → 行内起始边距 |
| `margin-right` | `margin-inline-end` | 右边距 → 行内末尾边距 |
| `padding-left` | `padding-inline-start` | 左内边距 → 行内起始内边距 |
| `padding-right` | `padding-inline-end` | 右内边距 → 行内末尾内边距 |
| `border-left` | `border-inline-start` | 左边框 → 行内起始边框 |
| `border-right` | `border-inline-end` | 右边框 → 行内末尾边框 |
| `border-top-left-radius` | `border-start-start-radius` | 左上圆角 |
| `border-top-right-radius` | `border-start-end-radius` | 右上圆角 |
| `border-bottom-left-radius` | `border-end-start-radius` | 左下圆角 |
| `border-bottom-right-radius` | `border-end-end-radius` | 右下圆角 |
| `text-align: left` | `text-align: start` | 左对齐 → 行内起始 |
| `text-align: right` | `text-align: end` | 右对齐 → 行内末尾 |

#### 不需要修改的属性

以下块方向（上下）属性不受 RTL 影响：

```css
/* 这些保持不变 */
margin-top / margin-bottom
padding-top / padding-bottom
top / bottom
border-top / border-bottom
```

#### RTL 自动适配

```typescript
// LocaleProvider 自动设置 document.dir
useEffect(() => {
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  document.documentElement.lang = localeCode;
}, [isRTL, localeCode]);
```

### 6.4 CSS Modules 规范

- 所有组件样式使用 `.module.css` 文件
- 类名使用 camelCase 命名
- 使用 BEM 风格的修饰符命名：

```css
/* Block */
.zenButton { }

/* Block--modifier */
.zenButton--primary { }
.zenButton--disabled { }
.zenButton--sm { }

/* Block__element */
.zenButton__icon { }
.zenButton__loadingIcon { }
```

- 通过 `data-*` 属性选择器作为替代方案：

```css
.zenButton[aria-disabled="true"] {
  opacity: 0.5;
  cursor: not-allowed;
}
```

---

## 七、A11y 规范

### 7.1 键盘导航

| 组件 | 键盘交互 |
|---|---|
| Button | `Enter` / `Space` 触发点击。禁用/加载状态不响应。 |
| Input | 原生键盘行为。`Tab` 进入，`Tab` 离开。 |
| Modal | 打开时焦点移入第一个可聚焦元素。`Tab` / `Shift+Tab` 在内部循环。`Escape` 关闭。关闭后焦点回到触发元素。 |
| DatePicker | 面板打开时焦点进入。方向键在日期间移动。`Enter` 选中。`Escape` 关闭。 |

### 7.2 焦点管理

#### 焦点陷阱规则

1. Modal/Drawer 打开时，焦点必须锁定在容器内
2. Tab 键到达最后一个可聚焦元素后，回到第一个（循环）
3. Shift+Tab 到达第一个可聚焦元素后，跳到最后一个
4. 关闭后，焦点必须恢复到触发元素

#### 可聚焦元素选择器

```typescript
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');
```

### 7.3 ARIA 标签要求

| 要求 | 示例 |
|---|---|
| 图标按钮必须有 `aria-label` | `<Button icon={<SearchIcon />} aria-label="搜索" />` |
| Modal 必须有 `role="dialog"` + `aria-modal="true"` | `<div role="dialog" aria-modal="true" aria-labelledby="title-id">` |
| 错误 Input 必须有 `aria-invalid="true"` | `<input aria-invalid="true" aria-describedby="error-id" />` |
| 加载状态必须有 `aria-busy="true"` | `<button aria-busy="true">` |
| 排序按钮必须有 `aria-label` 说明排序方向 | `<button aria-label="按姓名升序排列">` |
| 日期格必须有 `aria-label` 说明完整日期 | `<button aria-label="2025年6月15日，今天">` |

### 7.4 语义化 HTML

- 使用原生 `<button>` 而非 `<div onclick>`
- 表单使用 `<form>` + `<label htmlFor>`
- 图标使用 `<svg role="img" aria-label="...">`
- 表格使用 `<table>` + `<thead>` + `<tbody>`

### 7.5 A11y 测试

每个组件必须通过 `jest-axe` 自动化检查：

```typescript
import { axe, toHaveNoViolations } from 'jest-axe';
expect.extend(toHaveNoViolations);

it('应该无无障碍违规', async () => {
  const { container } = render(<Button>按钮</Button>);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
```

---

## 八、i18n 规范

### 8.1 架构设计

```
LocaleProvider (Context)
  ├── 提供当前语言包
  ├── 自动设置 document.dir (LTR/RTL)
  └── 自动设置 document.lang

useLocale() Hook
  ├── 获取 locale 对象（翻译文本）
  ├── 获取 isRTL 标志
  └── 获取 direction 值
```

### 8.2 语言包结构

```typescript
interface ZenUILocale {
  code: 'zh-CN' | 'en-US';
  common: { confirm: string; cancel: string; /* ... */ };
  Button: { loadingText: string };
  Input: { clear: string; /* ... */ };
  Modal: { closeButtonAriaLabel: string };
  Form: { required: string; /* ... */ };
  Table: { emptyText: string; /* ... */ };
  DatePicker: { placeholder: string; monthNames: string[]; /* ... */ };
}
```

### 8.3 使用方式

```typescript
// 1. 包裹 Provider
<ThemeProvider>
  <LocaleProvider locale="en-US">
    <App />
  </LocaleProvider>
</ThemeProvider>

// 2. 组件内部使用
const { locale } = useLocale();
<button aria-label={locale.Modal.closeButtonAriaLabel}>
```

### 8.4 RTL 自动适配

```typescript
const RTL_LOCALES: LocaleCode[] = ['ar-SA', 'he-IL']; // 预留
const isRTL = RTL_LOCALES.includes(localeCode);
document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
```

CSS 逻辑属性自动响应 `dir` 变化，无需额外代码。

---

## 九、测试规范

### 9.1 覆盖率要求

| 指标 | 最低要求 |
|---|---|
| Statements | ≥ 80% |
| Branches | ≥ 80% |
| Functions | ≥ 80% |
| Lines | ≥ 80% |

### 9.2 测试类型

| 类型 | 工具 | 覆盖范围 |
|---|---|---|
| 单元测试 | Jest | 纯函数（dateUtils、validate、tokensToCssVariables） |
| 组件交互测试 | React Testing Library | 渲染、点击、输入、禁用/加载状态切换 |
| A11y 测试 | jest-axe | 每个组件的无障碍违规检测 |
| 快照测试 | Jest Snapshot | 可选，用于防止意外 UI 变更 |

### 9.3 测试文件结构

```typescript
describe('ComponentName', () => {
  // 1. 渲染测试
  describe('渲染', () => {
    it('应该正确渲染默认状态');
    it('应该渲染所有变体');
    it('应该渲染所有尺寸');
    it('应该在加载时显示加载状态');
  });

  // 2. 交互测试
  describe('交互', () => {
    it('应该在点击时触发回调');
    it('应该在禁用时不触发回调');
    it('应该在加载时不触发回调');
  });

  // 3. 无障碍测试
  describe('无障碍 (a11y)', () => {
    it('默认状态应无无障碍违规');
    it('图标按钮必须有 aria-label');
  });

  // 4. Props 透传测试
  describe('Props 透传', () => {
    it('应该支持 className 自定义');
    it('应该支持 data-testid');
    it('应该透传原生属性');
  });
});
```

---

## 十、质量门禁

### 10.1 pre-commit 检查（Husky + lint-staged）

```json
{
  "lint-staged": {
    "*.{ts,tsx,css,json}": [
      "eslint --fix",
      "prettier --write"
    ]
  }
}
```

### 10.2 CI 检查项（GitHub Actions）

```yaml
- TypeScript 类型检查 (tsc --noEmit)
- ESLint 规范检查 (eslint src --ext .ts,.tsx)
- Prettier 格式检查 (prettier --check)
- 单元测试 (jest --ci --coverage)
- 构建验证 (pnpm build)
```

### 10.3 合并条件

- [ ] 所有 CI 检查通过
- [ ] 测试覆盖率 ≥ 80%
- [ ] 新增组件包含 Storybook 文档
- [ ] 新增组件包含 jest-axe A11y 测试
- [ ] 至少一人 Code Review 通过
- [ ] Commit 遵循约定式提交规范

---

## 十一、AI 辅助开发流程

### 11.1 核心理念

> **"规范约束 AI，AI 产出代码"** —— 人负责制定规范和架构决策，AI 负责在规范框架内高效生成代码。

### 11.2 开发流程

```
1. 需求分析
   ↓
2. 架构设计（人：设计 API、确定技术方案）
   ↓
3. 生成提示词（人：将设计转化为结构化提示词）
   ↓
4. AI 生成代码（AI：在规范约束下生成组件代码）
   ↓
5. 代码审查（人：验证逻辑、检查边界条件）
   ↓
6. 测试验证（AI + 人：生成测试用例 + 验证覆盖率）
   ↓
7. 文档生成（AI：生成 Storybook Story + README 更新）
```

### 11.3 提示词模板结构

```markdown
## 任务：实现 ZenUI [组件名] 组件

### 1. 创建 [组件名] 组件文件
[文件路径和完整代码要求]

### 2. 创建样式文件
[CSS 文件要求，强调逻辑属性和 Design Tokens]

### 3. 创建组件入口文件
[导出规范]

### 4. 更新组件库统一入口
[在 src/index.ts 中添加导出]

### 5. 更新开发预览入口
[在 src/main.tsx 中添加演示]

### 6. 验证清单
[具体的验证步骤]

### 7. 归档
[提交信息格式]
```

---

## 十二、已实现组件清单

### 基础组件

| 组件 | 特性 |
|---|---|
| **Button** | 5 种变体（primary/secondary/outline/ghost/danger）、3 种尺寸（sm/md/lg）、加载/禁用状态、图标集成、forwardRef、i18n、RTL |
| **Icon** | 10 个常用图标、SVG + currentColor 颜色继承、独立导出（Tree Shaking）、支持 size/color 自定义 |
| **Input** | 3 种变体（outline/filled/borderless）、prefix/suffix 图标、addonBefore/addonAfter、error/disabled/readOnly 状态、label 自动关联、i18n、RTL |

### 复合组件

| 组件 | 特性 |
|---|---|
| **Modal** | Portal 渲染、焦点陷阱（useFocusTrap）、滚动锁定（useLockScroll）、Esc 关闭、遮罩关闭、动画过渡、i18n、RTL |
| **Form** | 泛型类型推导、声明式校验（required/min/max/pattern/validator）、受控/非受控双模式、useForm Hook、FormInstance ref API、i18n、RTL |
| **Table** | 列配置、排序（升序/降序）、自定义渲染、加载/空状态、i18n、RTL |

### 扩展组件

| 组件 | 特性 |
|---|---|
| **DatePicker** | 日历面板、月份切换、日期选择、禁用日期、Portal 弹出、键盘导航、受控/非受控、i18n（月份/星期名称）、RTL |

### 基础设施

| 模块 | 特性 |
|---|---|
| **Design Tokens** | 三层架构（原始/语义/CSS Variables）、暗色主题切换 |
| **LocaleProvider** | 中英文语言包、useLocale Hook、自动 RTL 检测 |
| **Hooks** | useFocusTrap、useLockScroll、useForm、useDatePicker |
| **Storybook** | 全组件文档、Controls 面板、主题/语言/RTL 工具栏 |

---

## 十三、待实现能力

### P0（高优先级）

| 能力 | 说明 |
|---|---|
| **Select 组件** | 下拉选择器，支持单选/多选、搜索过滤 |
| **Tooltip 组件** | 文字提示，支持位置控制 |
| **Toast/Message** | 全局消息通知 |
| **按需加载文档** | 补充 babel-plugin-import 使用指南 |

### P1（中优先级）

| 能力 | 说明 |
|---|---|
| **Dropdown 组件** | 下拉菜单，支持嵌套 |
| **Tag 组件** | 标签，支持可关闭 |
| **Switch 组件** | 开关切换 |
| **Tree Shaking 验证文档** | 使用 BundlePhobia 验证实际效果 |
| **视觉回归测试** | 集成 Chromatic 或 Percy |

### P2（低优先级）

| 能力 | 说明 |
|---|---|
| **更多语言** | 日语、韩语、阿拉伯语（含 RTL） |
| **主题定制 API** | 允许外部覆盖 Design Tokens |
| **SSR 兼容** | 确保在 Next.js/Remix 中可用 |
| **Monorepo 拆分** | 将 Icon 独立为 @zenui/icons 包 |

---