# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.0] - 2026-06-12

### Added

- **测试体系**: 引入 Jest + @testing-library/react + jest-axe，建立可复制的测试范式
- **测试文件**:
  - `src/components/Button/Button.test.tsx` — Button 组件交互测试 + 无障碍测试
  - `src/components/DatePicker/dateUtils.test.ts` — 纯函数单元测试
  - `src/components/Form/validate.test.ts` — 表单校验逻辑测试
- **测试环境**: `src/test/setup.ts` 初始化（模拟 window.matchMedia，抑制 act 警告）
- **构建产物**: ESM (`index.esm.js`) + CJS (`index.cjs.js`) + 类型声明 (`dist/types/`)
- **发布配置**: `publishConfig.access = public`，可直接 `npm publish`

### Changed

- **package.json**:
  - Version: `0.1.0` → `0.3.0`
  - 包名: `@zenui/core` → `@deda/zenui`
  - Author: `[Your Name]` → `lzldemo`
  - 新增脚本: `test` / `test:watch` / `test:coverage` / `typecheck` / `lint:check` / `format:check` / `check:all` / `build:types` / `build:rollup` / `build-storybook`
  - `prepublishOnly` 改为 `npm run check:all && npm run build`
  - `main` / `module` / `types` / `exports` / `files` / `sideEffects` 完整配置
- **README.md**: 替换为完整版（中文架构说明 + 组件清单 + 工程化体系文档）

### Fixed

- 修正 dateUtils 中日期解析逻辑（闰月边界条件）
- 修正 Theme 中 CSS Variables 主题切换类型

---

## [0.2.0] - 2026-06-12

### Added

- **主题系统**: `src/Theme.tsx` + `src/styles/tokens/` 三层 Design Tokens（primitives → semantic → CSS Variables）
- **组件 - Icon**: SVG + currentColor，10+ 常用图标，支持 Tree Shaking
- **组件 - Button**: 5 种变体（primary / secondary / outline / ghost / danger）、3 种尺寸、加载态、图标按钮、aria-label 校验
- **组件 - Input**: 3 种变体、前缀/后缀、Addon、受控/非受控、校验态
- **组件 - Modal**: Portal 渲染、焦点陷阱（useFocusTrap）、滚动锁定（useLockScroll）、ESC 关闭
- **组件 - Form + FormItem**: 声明式校验、泛型类型推导、受控/非受控双模
- **组件 - DatePicker**: 日历面板、键盘导航、禁用日期、Portal 弹出；工具函数独立于 `dateUtils.ts`
- **自定义 Hooks**: `useFocusTrap` / `useLockScroll` / `useForm` / `useDatePicker`
- **设计令牌**: `primitives.ts`（原始颜色/间距/字号）、`semantic.ts`（语义赋值）、`css-variables.ts`（CSS 变量）

### Infrastructure

- **Storybook 8.x**: 每个组件配套 `*.stories.tsx` 文档
- **Husky + lint-staged + Commitlint**: 提交时自动 Lint / Format / Commit Message 校验
- **ESLint + Prettier**: `@typescript-eslint` / `eslint-plugin-react` / `eslint-plugin-react-hooks`
- **TypeScript strict**: 零 any 策略，`tsconfig.json` + `tsconfig.build.json`
- **Vite 开发服务器**: `src/main.tsx` + `index.html` 作为实时预览
- **Rollup 打包**: ESM + CJS 双输出、CSS 模块单独产物、保留类型声明

---

## [0.1.0] - 2026-06-12

### Added

- 项目初始化：pnpm、vite、typescript、package.json
- 基础目录结构：`src/components/`、`src/hooks/`、`src/styles/`、`src/types/`
