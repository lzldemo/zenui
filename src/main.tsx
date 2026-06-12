import React, { useState, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { Button } from './components/Button';
import { Input } from './components/Input';
import { Modal } from './components/Modal';
import { Form, FormInstance } from './components/Form';
import { DatePicker } from './components/DatePicker';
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
} from './components/Icon';
import ThemeProvider from './Theme';
import { useTheme } from './Theme';
import './styles/global.css';

const IconDemo: React.FC = () => {
  return (
    <div style={{ marginTop: '30px' }}>
      <h2>Icon 组件演示</h2>
      <div
        style={{
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
          fontSize: '24px',
          color: 'var(--zen-colors-text)',
        }}
      >
        <SearchIcon aria-label="搜索" />
        <CloseIcon aria-label="关闭" />
        <ArrowDownIcon aria-label="下拉" />
        <CheckIcon aria-label="勾选" />
        <InfoIcon aria-label="信息" />
        <WarningIcon aria-label="警告" />
        <CalendarIcon aria-label="日历" />
        <EditIcon aria-label="编辑" />
        <DeleteIcon aria-label="删除" />
        <EyeIcon aria-label="查看" />
      </div>

      {/* 验证颜色继承 */}
      <div
        style={{
          display: 'flex',
          gap: '16px',
          marginTop: '12px',
          fontSize: '24px',
        }}
      >
        <div style={{ color: 'var(--zen-colors-primary)' }}>
          <InfoIcon aria-label="蓝色信息" />
        </div>
        <div style={{ color: 'var(--zen-colors-danger)' }}>
          <WarningIcon aria-label="红色警告" />
        </div>
        <div style={{ color: 'var(--zen-colors-success)' }}>
          <CheckIcon aria-label="绿色勾选" />
        </div>
      </div>

      {/* 验证不同尺寸 */}
      <div
        style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'center',
          marginTop: '12px',
        }}
      >
        <SearchIcon size={16} aria-label="小搜索" />
        <SearchIcon size={24} aria-label="中搜索" />
        <SearchIcon size={32} aria-label="大搜索" />
        <SearchIcon size="2rem" aria-label="超大搜索" />
      </div>
    </div>
  );
};

const InputDemo: React.FC = () => {
  return (
    <div
      style={{
        marginTop: '30px',
        padding: '20px',
        backgroundColor: 'var(--zen-colors-background)',
        color: 'var(--zen-colors-text)',
      }}
    >
      <h2>Input 组件演示</h2>

      {/* 三种变体 */}
      <h3>视觉变体</h3>
      <div
        style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        <Input label="Outline (默认)" placeholder="请输入内容" />
        <Input label="Filled" variant="filled" placeholder="请输入内容" />
        <Input label="Borderless" variant="borderless" placeholder="无边框输入" />
      </div>

      {/* 三种尺寸 */}
      <h3>尺寸</h3>
      <div
        style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        <Input label="Small" size="sm" placeholder="小尺寸" />
        <Input label="Medium" size="md" placeholder="中尺寸" />
        <Input label="Large" size="lg" placeholder="大尺寸" />
      </div>

      {/* 带图标 */}
      <h3>前缀/后缀图标</h3>
      <div
        style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        <Input
          label="搜索框"
          placeholder="请输入关键词"
          prefix={<SearchIcon aria-hidden="true" size={16} />}
          suffix={<CloseIcon aria-label="清空" size={16} style={{ cursor: 'pointer' }} />}
        />
        <Input
          label="密码"
          type="password"
          placeholder="请输入密码"
          suffix={<EyeIcon aria-label="显示密码" size={16} style={{ cursor: 'pointer' }} />}
        />
      </div>

      {/* Addon */}
      <h3>附加标签</h3>
      <div
        style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        <Input label="网址" addonBefore="https://" addonAfter=".com" placeholder="your-site" />
        <Input label="金额" addonBefore="¥" placeholder="0.00" />
      </div>

      {/* 错误状态 */}
      <h3>错误状态</h3>
      <div
        style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        <Input
          label="邮箱"
          type="email"
          defaultValue="invalid-email"
          error
          errorMessage="请输入有效的邮箱地址"
        />
        <Input
          label="用户名"
          defaultValue=""
          errorMessage="用户名不能为空"
          placeholder="请输入用户名"
        />
      </div>

      {/* 禁用和只读 */}
      <h3>状态</h3>
      <div
        style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        <Input label="禁用" disabled defaultValue="不可编辑" />
        <Input label="只读" readOnly defaultValue="只读内容" />
        <Input label="正常" placeholder="可编辑" helperText="这是辅助说明文字" />
      </div>

      {/* Block */}
      <h3>撑满宽度</h3>
      <div style={{ maxWidth: '600px', marginBottom: '20px' }}>
        <Input label="块级输入框" block placeholder="这个输入框会撑满父容器宽度" />
      </div>
    </div>
  );
};

const ModalDemo: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [destroyableOpen, setDestroyableOpen] = useState(false);

  return (
    <div
      style={{
        marginTop: '30px',
        padding: '20px',
        backgroundColor: 'var(--zen-colors-background)',
        color: 'var(--zen-colors-text)',
      }}
    >
      <h2>Modal 组件演示</h2>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
        <Button onClick={() => setIsOpen(true)}>打开基本 Modal</Button>
        <Button variant="outline" onClick={() => setDestroyableOpen(true)}>
          打开 DestroyOnClose Modal
        </Button>
      </div>

      {/* 基本 Modal */}
      <Modal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="确认操作"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              取消
            </Button>
            <Button
              onClick={() => {
                alert('已确认');
                setIsOpen(false);
              }}
            >
              确认
            </Button>
          </>
        }
      >
        <p>这是一个基本的 Modal 对话框。</p>
        <p>按 Tab 键可以在按钮之间切换，焦点不会逃逸到背后的页面。</p>
        <p>按 Escape 键或点击遮罩可以关闭。</p>
        <div style={{ marginTop: '16px' }}>
          <input
            type="text"
            placeholder="测试焦点陷阱的输入框"
            style={{ padding: '8px', width: '100%' }}
          />
        </div>
        <div style={{ marginTop: '16px' }}>
          <Button variant="ghost" data-autofocus>
            这个按钮会在 Modal 打开时自动聚焦
          </Button>
        </div>
      </Modal>

      {/* 带 destroyOnClose 的 Modal */}
      <Modal
        open={destroyableOpen}
        onClose={() => setDestroyableOpen(false)}
        title="DestroyOnClose 演示"
        destroyOnClose
        footer={<Button onClick={() => setDestroyableOpen(false)}>关闭</Button>}
      >
        <p>这个 Modal 在关闭后会销毁内部 DOM。</p>
        <p>适合包含大量数据的表单场景，每次打开都是全新状态。</p>
      </Modal>
    </div>
  );
};

const ButtonDemo: React.FC = () => {
  const { toggleTheme } = useTheme();

  return (
    <div
      style={{
        padding: '20px',
        backgroundColor: 'var(--zen-colors-background)',
        color: 'var(--zen-colors-text)',
      }}
    >
      <h2>Button 组件演示</h2>

      {/* 所有变体 */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
      </div>

      {/* 所有尺寸 */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>

      {/* 带图标 */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        <Button icon={<SearchIcon aria-hidden="true" />}>搜索</Button>
        <Button variant="outline" icon={<SearchIcon aria-hidden="true" />} aria-label="搜索" />
      </div>

      {/* 加载状态 */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        <Button loading>加载中</Button>
        <Button loading variant="outline">
          保存中
        </Button>
      </div>

      {/* 禁用状态 */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        <Button disabled>禁用</Button>
        <Button disabled variant="danger">
          禁用
        </Button>
      </div>

      <Button onClick={toggleTheme} style={{ marginTop: '20px' }}>
        切换主题
      </Button>

      <IconDemo />
      <InputDemo />
      <ModalDemo />
      <FormDemo />
      <DatePickerDemo />
    </div>
  );
};

interface LoginFormValues {
  username: string;
  password: string;
  email: string;
  age: number;
  website: string;
}

const FormDemo: React.FC = () => {
  const formRef = useRef<FormInstance<LoginFormValues>>(null);

  const handleFinish = (values: LoginFormValues) => {
    console.log('表单提交成功:', values);
    alert(`提交成功！\n${JSON.stringify(values, null, 2)}`);
  };

  const handleFinishFailed = (errors: Record<string, string | undefined>) => {
    console.log('表单校验失败:', errors);
  };

  return (
    <div
      style={{
        marginTop: '30px',
        padding: '20px',
        backgroundColor: 'var(--zen-colors-background)',
        color: 'var(--zen-colors-text)',
      }}
    >
      <h2>Form 组件演示</h2>

      <div style={{ maxWidth: '480px' }}>
        <Form<LoginFormValues>
          ref={formRef}
          initialValues={{
            username: '',
            password: '',
            email: '',
            age: undefined as any,
            website: '',
          }}
          onFinish={handleFinish}
          onFinishFailed={handleFinishFailed}
        >
          <Form.Item
            name="username"
            label="用户名"
            rules={[
              { required: true, message: '请输入用户名' },
              { min: 3, message: '用户名至少3个字符' },
              { max: 20, message: '用户名最多20个字符' },
            ]}
          >
            <Input placeholder="请输入用户名" />
          </Form.Item>

          <Form.Item
            name="password"
            label="密码"
            rules={[
              { required: true, message: '请输入密码' },
              { min: 6, message: '密码至少6个字符' },
            ]}
          >
            <Input type="password" placeholder="请输入密码" />
          </Form.Item>

          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '请输入邮箱' },
              { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '请输入有效的邮箱地址' },
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>

          <Form.Item
            name="age"
            label="年龄"
            rules={[
              { min: 1, message: '年龄必须大于0' },
              { max: 150, message: '请输入有效的年龄' },
              {
                validator: (value) => {
                  if (value && !Number.isInteger(Number(value))) {
                    return '年龄必须是整数';
                  }
                  return true;
                },
              },
            ]}
          >
            <Input type="number" placeholder="请输入年龄" />
          </Form.Item>

          <Form.Item
            name="website"
            label="个人网站"
            rules={[
              {
                pattern: /^https?:\/\/.+/,
                message: '请输入有效的网址（以 http:// 或 https:// 开头）',
              },
            ]}
          >
            <Input placeholder="请输入个人网站（选填）" addonBefore="https://" />
          </Form.Item>

          <Form.Item name="actions">
            <div style={{ display: 'flex', gap: '12px' }}>
              <Button type="submit">提交</Button>
              <Button
                variant="outline"
                type="button"
                onClick={() => formRef.current?.resetFields()}
              >
                重置
              </Button>
            </div>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

const DatePickerDemo: React.FC = () => {
  const [date, setDate] = useState('');
  const [controlledDate, setControlledDate] = useState('2025-01-15');

  return (
    <div
      style={{
        marginTop: '30px',
        padding: '20px',
        backgroundColor: 'var(--zen-colors-background)',
        color: 'var(--zen-colors-text)',
      }}
    >
      <h2>DatePicker 组件演示</h2>

      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div>
          <h4>基本使用</h4>
          <DatePicker
            onChange={(val) => {
              setDate(val);
              console.log('选中日期:', val);
            }}
          />
          <p
            style={{ marginTop: '8px', fontSize: '14px', color: 'var(--zen-colors-textSecondary)' }}
          >
            当前选中: {date || '未选择'}
          </p>
        </div>

        <div>
          <h4>受控模式</h4>
          <DatePicker value={controlledDate} onChange={(val) => setControlledDate(val)} />
          <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
            <Button size="sm" onClick={() => setControlledDate('2025-06-15')}>
              设为 2025-06-15
            </Button>
            <Button size="sm" variant="outline" onClick={() => setControlledDate('')}>
              清空
            </Button>
          </div>
        </div>

        <div>
          <h4>禁用周末</h4>
          <DatePicker
            disabledDate={(d) => d.getDay() === 0 || d.getDay() === 6}
            placeholder="选择工作日"
          />
        </div>

        <div>
          <h4>禁用状态</h4>
          <DatePicker disabled value="2025-03-20" />
        </div>
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <ButtonDemo />
    </ThemeProvider>
  </React.StrictMode>
);
